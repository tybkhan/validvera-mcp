# ValidVera MCP — Installation (for AI agents / Cline)

ValidVera is a hosted remote MCP server. There is nothing to build or run locally.

## Steps

1. Add a remote (streamable HTTP) MCP server named `validvera` with URL:
   `https://validvera.com/mcp`
2. Authenticate, one of:
   - **OAuth:** if the client supports OAuth, just connect and log in to ValidVera when
     prompted. No API key needed.
   - **API key:** sign up free at https://validvera.com (25 free credits, no card), create
     an API key in the dashboard, and send it as a header:
     `Authorization: Bearer vv_live_YOUR_KEY`
3. Test the connection by calling the `credits_balance` tool — it is free and should return
   the remaining credit balance.

## Tools

- `verify_email` — verify one email; 1 credit only if confirmed valid.
- `find_email` — find a work email from full name + company domain; 1 credit only if found
  and confirmed valid.
- `credits_balance` — remaining credits; free.

## Rules for agents

- Check `credits_balance` before large batches.
- Only treat an email as sendable when the verdict is valid and `safe_to_send` is true.
- Never guess that catch-all or unknown results are safe.
- Work emails only. Support: support@validvera.com · Guide: https://validvera.com/mcp-server
