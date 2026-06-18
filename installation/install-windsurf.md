# Install in Windsurf

### 1. Open the MCP config

`Windsurf Settings` → `Cascade` → `MCP Servers` → `Manage` → `View raw config`. This opens `~/.codeium/windsurf/mcp_config.json`.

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

`PROFILE_PATH` — absolute path. Alternatives: `PROFILE_URL` (HTTP), `./profile.json` (cwd default).

### 4. Refresh

Hit the refresh icon in the MCP Servers panel. `whoami` and its tools should appear in Cascade.

## Optional: chat tool

Add `CHAT_BASE_URL` + `CHAT_MODEL` (+ `CHAT_API_KEY`) to `env` for the `ask` tool. See the [root README](../README.md#chat-optional).
