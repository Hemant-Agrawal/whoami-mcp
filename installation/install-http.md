# Deploy as a remote server (Streamable HTTP)

A long-running, stateless HTTP server — host it anywhere that runs a container, then connect any MCP client over the network instead of spawning a local process.

## Run it

### Docker

```bash
docker compose up --build      # serves MCP at http://localhost:8080/mcp
```

### Without Docker

```bash
npm install && npm run build
PROFILE_PATH=data/profile.json npm run start:http
```

Health check: `GET /health` → `{"status":"ok"}`.

## Profile

Same precedence as the local server (top to bottom):

- `PROFILE_URL` — fetch the JSON over HTTP (gist, hosted API, any endpoint)
- `PROFILE_PATH` — read this file
- `./profile.json` — default file in the working directory

## Connect a client

Generic MCP client config:

```json
{ "mcpServers": { "whoami": { "url": "http://localhost:8080/mcp" } } }
```

Claude Code:

```bash
claude mcp add --transport http whoami https://your-host.example.com/mcp
```

## Optional: chat tool

Set `CHAT_BASE_URL` + `CHAT_MODEL` (+ `CHAT_API_KEY`) in the server environment to enable the `ask` tool:

```bash
CHAT_BASE_URL=https://api.openai.com/v1 CHAT_API_KEY=sk-... CHAT_MODEL=gpt-4o-mini \
  PROFILE_PATH=data/profile.json npm run start:http
```

See the [root README](../README.md#chat-optional) for the full provider table.
