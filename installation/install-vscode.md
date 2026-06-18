# Install in VS Code

Needs GitHub Copilot with MCP / agent mode enabled (VS Code 1.102+).

[![Add to VS Code](https://img.shields.io/badge/Add%20to-VS%20Code-007ACC?style=for-the-badge&logo=visualstudiocode)](https://insiders.vscode.dev/redirect/mcp/install?name=whoami&config=%7B%22command%22%3A%20%22npx%22%2C%22args%22%3A%20%5B%22-y%22%2C%20%22whoami-mcp%22%2C%20%22whoami-stdio%22%5D%2C%22env%22%3A%20%7B%22PROFILE_PATH%22%3A%20%22%24%7Binput%3AprofilePath%7D%22%7D%7D)

The button prompts for your profile path, then writes the server to your user `mcp.json`.

## Manual setup

### 1. Open the MCP config

Command Palette → `MCP: Open User Configuration` (global) or add `.vscode/mcp.json` in a workspace.

### 2. Add the server

```json
{
  "servers": {
    "whoami": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "whoami-mcp", "whoami-stdio"],
      "env": { "PROFILE_PATH": "/abs/path/to/your/profile.json" }
    }
  }
}
```

> Note: VS Code uses `"servers"` (not `"mcpServers"`) and requires `"type"`.

### 3. Point it at your profile

```bash
cp data/profile.example.json data/profile.json   # then edit
```

`PROFILE_PATH` — absolute path. Alternatives: `PROFILE_URL` (HTTP), `./profile.json` (cwd default).

### 4. Start it

Open the Copilot Chat agent view, switch to **Agent** mode, click the tools icon — `whoami` and its tools should be listed and toggleable.

## Optional: chat tool

Add `CHAT_BASE_URL` + `CHAT_MODEL` (+ `CHAT_API_KEY`) to `env` for the `ask` tool. See the [root README](../README.md#chat-optional).
