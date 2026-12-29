export const DEFAULT_ENDPOINT = 'https://app.ideagrasp.io/mcp';
export const CHATGPT_ENDPOINT = 'https://app.ideagrasp.io/mcp/chatgpt';
export const CONNECT_URL = 'https://ideagrasp.io/connect';
export const VERSION = '1.0.0';

/**
 * Parse CLI arguments + environment variables into bridge configuration.
 */
export function parseConfig(argv = [], env = process.env) {
  let endpoint = (env.IDEAGRASP_MCP_URL || DEFAULT_ENDPOINT).trim();
  let apiKey = (env.IDEAGRASP_API_KEY || '').trim();
  let timeoutMs = Number(env.IDEAGRASP_TIMEOUT_MS || 120_000);
  let mode = 'bridge';

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      mode = 'help';
    } else if (arg === '-v' || arg === '--version') {
      mode = 'version';
    } else if (arg === '--check') {
      mode = 'check';
    } else if (arg === '--chatgpt') {
      endpoint = CHATGPT_ENDPOINT;
    } else if ((arg === '--endpoint' || arg === '--url') && argv[i + 1]) {
      endpoint = String(argv[++i]).trim();
    } else if (arg.startsWith('--endpoint=')) {
      endpoint = arg.slice('--endpoint='.length).trim();
    } else if ((arg === '--api-key' || arg === '--key') && argv[i + 1]) {
      apiKey = String(argv[++i]).trim();
    } else if (arg.startsWith('--api-key=')) {
      apiKey = arg.slice('--api-key='.length).trim();
    } else if (arg === '--timeout' && argv[i + 1]) {
      timeoutMs = Number(argv[++i]);
    }
  }

  if (!/^https?:\/\//i.test(endpoint)) {
    throw new Error(`Invalid MCP endpoint URL: "${endpoint}". Must start with https:// or http://.`);
  }
  if (!Number.isFinite(timeoutMs) || timeoutMs < 1000) {
    timeoutMs = 120_000;
  }

  return { endpoint, apiKey, timeoutMs, mode };
}

/**
 * Extract JSON-RPC message objects from either application/json or text/event-stream (SSE).
 */
export function extractRpcResponses(contentType, bodyText) {
  const trimmed = String(bodyText || '').trim();
  if (!trimmed) return [];

  if (String(contentType || '').toLowerCase().includes('text/event-stream')) {
    const messages = [];
    let dataLines = [];
    const flush = () => {
      if (!dataLines.length) return;
      const joined = dataLines.join('\n').trim();
      dataLines = [];
      if (!joined || joined === '[DONE]') return;
      try {
        messages.push(JSON.parse(joined));
      } catch {
        // Ignore non-JSON SSE control frames
      }
    };
    for (const rawLine of trimmed.split(/\r?\n/)) {
      if (rawLine === '') {
        flush();
      } else if (rawLine.startsWith('data:')) {
        dataLines.push(rawLine.slice(5).trimStart());
      }
    }
    flush();
    return messages;
  }

  const parsed = JSON.parse(trimmed);
  return Array.isArray(parsed) ? parsed : [parsed];
}

/**
 * Build a spec-compliant JSON-RPC 2.0 error object.
 */
export function makeRpcError(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) err.data = data;
  return { jsonrpc: '2.0', id: id ?? null, error: err };
}

/**
 * Create a stateful Streamable-HTTP forwarder for MCP JSON-RPC messages.
 */
export function createHttpBridge({
  endpoint = DEFAULT_ENDPOINT,
  apiKey = '',
  timeoutMs = 120_000,
  fetchImpl = globalThis.fetch,
} = {}) {
  let sessionId = null;

  async function send(rpcMessage) {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      'User-Agent': `ideagrasp-mcp/${VERSION}`,
    };
    if (apiKey) {
      headers.Authorization = apiKey.startsWith('Bearer ') ? apiKey : `Bearer ${apiKey}`;
    }
    if (sessionId) {
      headers['Mcp-Session-Id'] = sessionId;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let res;
    try {
      res = await fetchImpl(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(rpcMessage),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    const nextSession = res.headers?.get?.('mcp-session-id');
    if (nextSession) sessionId = nextSession;

    // Notifications return 202/204 with empty body
    if (res.status === 202 || res.status === 204) {
      return [];
    }

    const text = await res.text();
    const hasId = rpcMessage && Object.prototype.hasOwnProperty.call(rpcMessage, 'id') && rpcMessage.id !== undefined;

    if (res.status === 401) {
      if (!hasId) return [];
      const hint = apiKey
        ? `Authentication failed (HTTP 401). Your IDEAGRASP_API_KEY may be revoked or invalid — generate a fresh key at ${CONNECT_URL}.`
        : `Authentication required (HTTP 401). Set IDEAGRASP_API_KEY (or pass --api-key) from ${CONNECT_URL} — free accounts start with up to 100 credits.`;
      return [makeRpcError(rpcMessage.id, -32001, hint)];
    }

    if (!res.ok) {
      if (!hasId) return [];
      return [makeRpcError(rpcMessage.id, -32000, `Idea Grasp MCP gateway returned HTTP ${res.status}`, text.slice(0, 300))];
    }

    const contentType = res.headers?.get?.('content-type') || 'application/json';
    try {
      return extractRpcResponses(contentType, text);
    } catch (err) {
      if (!hasId) return [];
      return [makeRpcError(rpcMessage.id, -32700, `Failed to parse gateway response: ${err.message}`)];
    }
  }

  return {
    send,
    getSessionId: () => sessionId,
  };
}
