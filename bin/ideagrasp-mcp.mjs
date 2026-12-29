#!/usr/bin/env node
import readline from 'node:readline';
import {
  CONNECT_URL,
  DEFAULT_ENDPOINT,
  VERSION,
  createHttpBridge,
  makeRpcError,
  parseConfig,
} from '../src/bridge.mjs';

function printHelp() {
  process.stderr.write(`ideagrasp-mcp v${VERSION} — Stdio MCP bridge for Idea Grasp (83 AI creative tools)

Usage:
  npx -y ideagrasp-mcp [options]

Options:
  --api-key <key>      Idea Grasp API key (or set IDEAGRASP_API_KEY env var)
  --endpoint <url>     Remote MCP URL (default: ${DEFAULT_ENDPOINT})
  --chatgpt            Use ChatGPT-compatible endpoint (/mcp/chatgpt)
  --timeout <ms>       Request timeout in ms (default: 120000)
  --check              Test connectivity & authentication, then exit
  -v, --version        Show version
  -h, --help           Show this help

Get your free API key (up to 100 free starter credits, $0/mo):
  ${CONNECT_URL}
`);
}

async function runCheck(config) {
  const bridge = createHttpBridge({ ...config, allowIntrospection: false });
  const res = await bridge.send({
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2025-03-26',
      capabilities: {},
      clientInfo: { name: 'ideagrasp-mcp-check', version: VERSION },
    },
  });
  const first = res[0];
  if (!first) {
    process.stderr.write('❌ Empty response from Idea Grasp gateway.\n');
    process.exit(1);
  }
  if (first.error) {
    process.stderr.write(`❌ ${first.error.message}\n`);
    process.exit(1);
  }
  const serverInfo = first.result?.serverInfo || {};
  process.stdout.write(`✅ Connected to ${serverInfo.name || 'Idea Grasp MCP'} (${serverInfo.version || 'live'}) at ${config.endpoint}\n`);
  process.exit(0);
}

async function main() {
  let config;
  try {
    config = parseConfig(process.argv.slice(2), process.env);
  } catch (err) {
    process.stderr.write(`Error: ${err.message}\n`);
    process.exit(1);
  }

  if (config.mode === 'help') {
    printHelp();
    process.exit(0);
  }
  if (config.mode === 'version') {
    process.stdout.write(`${VERSION}\n`);
    process.exit(0);
  }
  if (config.mode === 'check') {
    await runCheck(config);
    return;
  }

  const bridge = createHttpBridge(config);
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

  const writeOut = (msg) => {
    process.stdout.write(`${JSON.stringify(msg)}\n`);
  };

  let inFlight = 0;
  let stdinClosed = false;

  const maybeExit = () => {
    if (stdinClosed && inFlight === 0) process.exit(0);
  };

  rl.on('line', (rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      writeOut(makeRpcError(null, -32700, 'Parse error: invalid JSON on stdin'));
      return;
    }

    inFlight += 1;
    bridge
      .send(msg)
      .then((responses) => {
        for (const r of responses) writeOut(r);
      })
      .catch((err) => {
        if (msg && Object.prototype.hasOwnProperty.call(msg, 'id') && msg.id !== undefined) {
          writeOut(makeRpcError(msg.id, -32000, `Network error contacting Idea Grasp MCP: ${err.message}`));
        }
      })
      .finally(() => {
        inFlight -= 1;
        maybeExit();
      });
  });

  rl.on('close', () => {
    stdinClosed = true;
    maybeExit();
  });
}

main().catch((err) => {
  process.stderr.write(`Fatal: ${err.message}\n`);
  process.exit(1);
});
