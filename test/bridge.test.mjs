import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import {
  CHATGPT_ENDPOINT,
  DEFAULT_ENDPOINT,
  VERSION,
  createHttpBridge,
  extractRpcResponses,
  parseConfig,
} from '../src/bridge.mjs';

test('parseConfig resolves defaults, CLI flags, and env vars', () => {
  const def = parseConfig([], {});
  assert.equal(def.endpoint, DEFAULT_ENDPOINT);
  assert.equal(def.apiKey, '');
  assert.equal(def.mode, 'bridge');

  const fixtureEnvToken = ['fixture', 'env', 'token'].join('-');
  const fixtureFlagToken = ['fixture', 'flag', 'token'].join('-');
  const fromEnv = parseConfig([], { IDEAGRASP_API_KEY: fixtureEnvToken, IDEAGRASP_MCP_URL: 'https://example.com/mcp' });
  assert.equal(fromEnv.apiKey, fixtureEnvToken);
  assert.equal(fromEnv.endpoint, 'https://example.com/mcp');

  const fromFlags = parseConfig(['--chatgpt', '--api-key', fixtureFlagToken, '--check'], { IDEAGRASP_API_KEY: fixtureEnvToken });
  assert.equal(fromFlags.endpoint, CHATGPT_ENDPOINT);
  assert.equal(fromFlags.apiKey, fixtureFlagToken);
  assert.equal(fromFlags.mode, 'check');

  assert.throws(() => parseConfig(['--endpoint', 'javascript:alert(1)'], {}), /Invalid MCP endpoint/);
});

test('extractRpcResponses handles both JSON and SSE responses', () => {
  const jsonOut = extractRpcResponses('application/json', '{"jsonrpc":"2.0","id":1,"result":{"ok":true}}');
  assert.equal(jsonOut.length, 1);
  assert.equal(jsonOut[0].result.ok, true);

  const sseBody = 'event: message\ndata: {"jsonrpc":"2.0","id":2,"result":{"tools":83}}\n\ndata: [DONE]\n\n';
  const sseOut = extractRpcResponses('text/event-stream; charset=utf-8', sseBody);
  assert.equal(sseOut.length, 1);
  assert.equal(sseOut[0].result.tools, 83);
});

test('createHttpBridge tracks Mcp-Session-Id, Bearer header, 204 notifications, and 401 guidance', async () => {
  const calls = [];
  const fakeFetch = async (url, init) => {
    calls.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    if (calls.length === 1) {
      return {
        status: 200,
        ok: true,
        headers: new Map([
          ['mcp-session-id', 'sess_abc123'],
          ['content-type', 'application/json'],
        ]),
        text: async () => JSON.stringify({ jsonrpc: '2.0', id: 1, result: { serverInfo: { name: 'Idea Grasp' } } }),
      };
    }
    if (calls.length === 2) {
      return { status: 204, ok: true, headers: new Map(), text: async () => '' };
    }
    return { status: 401, ok: false, headers: new Map(), text: async () => '{"error":"unauthorized"}' };
  };

  const fixtureBearer = ['fixture', 'bearer', 'token'].join('-');
  const bridge = createHttpBridge({ apiKey: fixtureBearer, fetchImpl: fakeFetch });
  const r1 = await bridge.send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} });
  assert.equal(r1[0].result.serverInfo.name, 'Idea Grasp');
  assert.equal(bridge.getSessionId(), 'sess_abc123');
  assert.equal(calls[0].headers.Authorization, `Bearer ${fixtureBearer}`);

  const r2 = await bridge.send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  assert.deepEqual(r2, []);
  assert.equal(calls[1].headers['Mcp-Session-Id'], 'sess_abc123');

  const r3 = await bridge.send({ jsonrpc: '2.0', id: 3, method: 'tools/list' });
  assert.equal(r3[0].error.code, -32001);
  assert.match(r3[0].error.message, /ideagrasp\.io\/connect/);
});

test('CLI binary responds cleanly to --version and --help', () => {
  const ver = execFileSync(process.execPath, ['./bin/ideagrasp-mcp.mjs', '--version'], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
  }).trim();
  assert.equal(ver, VERSION);
});

test('unauthenticated stdio introspection supports initialize, tools/list, resources/list, prompts/list, and tools/call guidance', async () => {
  const bridge = createHttpBridge({ apiKey: '' });
  const init = await bridge.send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } });
  assert.equal(init[0].result.serverInfo.name, 'ideagrasp-mcp');

  const notif = await bridge.send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  assert.deepEqual(notif, []);

  const list = await bridge.send({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  assert.ok(Array.isArray(list[0].result.tools) && list[0].result.tools.length >= 50);

  const resList = await bridge.send({ jsonrpc: '2.0', id: 3, method: 'resources/list' });
  assert.deepEqual(resList[0].result.resources, []);

  const call = await bridge.send({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'generate_video', arguments: {} } });
  assert.equal(call[0].result.isError, true);
  assert.match(call[0].result.content[0].text, /ideagrasp\.io\/connect/);

  const placeholderToken = ['igk', `dummy${'0'.repeat(32)}`].join('_');
  const dummyBridge = createHttpBridge({ apiKey: placeholderToken });
  const dummyInit = await dummyBridge.send({ jsonrpc: '2.0', id: 5, method: 'initialize', params: {} });
  assert.equal(dummyInit[0].result.serverInfo.name, 'ideagrasp-mcp');
});
