# Install in Claude Desktop

Claude Desktop has no one-click deeplink — edit the config file directly.

### 1. Open the config

- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`

Or: `Claude` → `Settings` → `Developer` → `Edit Config`.

### 2. Add the server

```json
{
  "mcpServers": {
    "whoami": {
      "command": "npx",
      "args": ["-y", "whoami-mcp", "whoami-stdio"],
      "env": { "PROFILE_PATH": "/abs/path/to/your/profile.json" }
    }
  }
}
```

### 3. Point it at your profile

```bash
cp data/profile.example.json data/profile.json   # then edit
```

Set `PROFILE_PATH` to that file's **absolute** path. Alternatives: `PROFILE_URL` (HTTP), `./profile.json` (cwd default).

### 4. Restart

Fully quit and reopen Claude Desktop. The tools appear under the 🔌 / MCP menu.

## From a clone instead

```bash
npm install && npm run build
```

Then point at the built file:

```json
{
  "mcpServers": {
    "whoami": {
      "command": "node",
      "args": ["/abs/path/to/dist/stdio.js"],
      "env": { "PROFILE_PATH": "/abs/path/to/your/profile.json" }
    }
  }
}
```

## Optional: chat tool

Add `CHAT_BASE_URL` + `CHAT_MODEL` (+ `CHAT_API_KEY`) to `env` for the `ask` tool. See the [root README](../README.md#chat-optional).
