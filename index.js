#!/usr/bin/env node
// ValidVera MCP server (stdio). Thin client for the hosted ValidVera API.
// Get a free API key (25 credits, no card) at https://validvera.com
// Set VALIDVERA_API_KEY in your MCP client config.
import readline from 'node:readline';

const API = 'https://validvera.com';
const KEY = process.env.VALIDVERA_API_KEY || '';

const TOOLS = [
  {
    name: 'verify_email',
    title: 'Verify email',
    description: 'Verify an email address. Returns status (valid/invalid/catch_all/disposable/unknown), score and safe_to_send. Only a valid result consumes 1 credit; repeat checks within 30 days are free.',
    inputSchema: { type: 'object', properties: { email: { type: 'string', description: 'Email address to verify' } }, required: ['email'] },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  },
  {
    name: 'find_email',
    title: 'Find work email',
    description: 'Find a person\'s work email from their name and company domain. Only a confirmed valid find consumes 1 credit; misses and catch-all domains are free.',
    inputSchema: { type: 'object', properties: { first_name: { type: 'string' }, last_name: { type: 'string' }, full_name: { type: 'string', description: 'Alternative to first/last name' }, domain: { type: 'string', description: 'Company domain, e.g. acme.com' } }, required: ['domain'] },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  },
  {
    name: 'credits_balance',
    title: 'Check credit balance',
    description: 'Check remaining ValidVera credits. Credits never expire.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  },
];

async function callApi(path, method, body) {
  if (!KEY) return { error: 'VALIDVERA_API_KEY is not set. Get a free key (25 credits, no card) at https://validvera.com and add it to your MCP config env.' };
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  try { return JSON.parse(text); } catch { return { status: res.status, body: text }; }
}

async function callTool(name, args = {}) {
  if (name === 'verify_email') return callApi('/v1/verify', 'POST', { email: args.email });
  if (name === 'find_email') return callApi('/v1/find', 'POST', args);
  if (name === 'credits_balance') return callApi('/v1/balance', 'GET');
  return { error: `Unknown tool: ${name}` };
}

function send(obj) { process.stdout.write(JSON.stringify(obj) + '\n'); }

const rl = readline.createInterface({ input: process.stdin });
rl.on('line', async (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return; }
  const { id, method, params } = msg;
  if (id === undefined || id === null) return; // notification
  try {
    if (method === 'initialize') {
      send({ jsonrpc: '2.0', id, result: {
        protocolVersion: params?.protocolVersion || '2025-03-26',
        capabilities: { tools: {} },
        serverInfo: { name: 'validvera', version: '1.0.0' },
      }});
    } else if (method === 'ping') {
      send({ jsonrpc: '2.0', id, result: {} });
    } else if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
    } else if (method === 'tools/call') {
      const out = await callTool(params?.name, params?.arguments || {});
      send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(out) }], isError: !!out.error } });
    } else if (method === 'resources/list') {
      send({ jsonrpc: '2.0', id, result: { resources: [] } });
    } else if (method === 'prompts/list') {
      send({ jsonrpc: '2.0', id, result: { prompts: [] } });
    } else {
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (e) {
    send({ jsonrpc: '2.0', id, error: { code: -32603, message: String(e?.message || e) } });
  }
});
