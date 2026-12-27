<p align="center"><img src="logo.png" alt="ValidVera logo" width="96" /></p>

<h1 align="center">ValidVera MCP Server</h1>

<p align="center"><strong>Email finder &amp; verifier — pay only for valid emails.</strong></p>

ValidVera finds and verifies work emails with one fair rule: you only pay for emails that are
actually valid. Invalid, unknown, disposable and unresolved catch-all results are free, credits
never expire, and re-checking the same email within 30 days costs nothing.

Use it in the dashboard, via API, or inside Claude / Cursor / ChatGPT and other AI agents
through this MCP server (OAuth login or API key).

- Website: https://validvera.com
- MCP endpoint: `https://validvera.com/mcp` (streamable HTTP)
- Guide: https://validvera.com/mcp-server
- Glama: Healthy, TDQS A (3.8/5), OAuth verified —
  https://glama.ai/mcp/connectors/com.validvera/valid-vera
- Support: support@validvera.com
- Privacy: https://validvera.com/privacy · Terms: https://validvera.com/terms

## Tools

| Tool | What it does | Cost |
|---|---|---|
| `verify_email` | Verify one email address. Returns verdict (valid / invalid / catch_all / unknown / disposable) and `safe_to_send`. | 1 credit only if confirmed valid |
| `find_email` | Find a person's work email from full name + company domain, verified before charging. | 1 credit only if found and confirmed valid |
| `credits_balance` | Check remaining ValidVera credits. | Free |

## Connect

### OAuth clients (Claude, ChatGPT, Glama, …)

Just add the remote server URL and log in — no API key needed:

```
https://validvera.com/mcp
```

### API key (Cursor, Claude Code, other clients)

Create a key in the dashboard at https://validvera.com (25 free credits, no card), then:

```json
{
  "mcpServers": {
    "validvera": {
      "url": "https://validvera.com/mcp",
      "headers": { "Authorization": "Bearer vv_live_YOUR_KEY" }
    }
  }
}
```

Claude Code:

```bash
claude mcp add --transport http validvera https://validvera.com/mcp --header "Authorization: Bearer vv_live_YOUR_KEY"
```


## Install (local stdio)

```json
{
  "mcpServers": {
    "validvera": {
      "command": "npx",
      "args": ["-y", "github:tybkhan/validvera-mcp"],
      "env": { "VALIDVERA_API_KEY": "your-key-from-validvera.com" }
    }
  }
}
```

Get a free API key (25 credits, no card) at https://validvera.com, then test with the `credits_balance` tool.

## Pricing (honest)

- Free: 25 credits, no card required
- Verify Pack: $14 for 5,000 credits (one-time, never expires)
- Find+Verify: $19 for 500 credits (one-time, never expires)
- Pro: $12/month for 1,000 credits, rollover

Credits are charged only for confirmed-valid results. Invalid, unknown, disposable and
unresolved catch-all results are free. Credits never expire. Re-checking the same email
within 30 days is free.

## About this repository

This repository contains a small open-source stdio client plus documentation and client configuration. The ValidVera service
itself is a hosted SaaS at https://validvera.com; no product code lives here. The docs/config
in this repo are MIT licensed (see LICENSE) — that does not open-source the ValidVera service.
