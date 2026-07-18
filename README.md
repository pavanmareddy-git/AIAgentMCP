# AIAgentMCP — Playwright project

Minimal Playwright project scaffold for MCP testing and development.

Setup

```bash
cd AIAgentMCP
npm install
```

Run tests

```bash
npm run test
```

Start Playwright MCP server (via npx)

```bash
npm run mcp
```

Notes

- This project uses `@playwright/test` as a dev dependency.
- The MCP server is invoked with `npx @playwright/mcp@latest` via the `mcp` script.
