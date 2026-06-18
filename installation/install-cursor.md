# Install in Cursor

[![Add to Cursor](https://img.shields.io/badge/Add%20to-Cursor-000?style=for-the-badge&logo=cursor)](cursor://anysphere.cursor-deeplink/mcp/install?name=whoami&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsIndob2FtaS1tY3AiLCJ3aG9hbWktc3RkaW8iXSwiZW52Ijp7IlBST0ZJTEVfUEFUSCI6Ii9hYnMvcGF0aC90by9wcm9maWxlLmpzb24ifX0=)

> The button opens Cursor and pre-fills the server config. Edit `PROFILE_PATH` after install (see [step 3](#3-point-it-at-your-profile)).

## Manual setup

### 1. Open the MCP config

`Cursor Settings` → `MCP` → `Add new global MCP server`. This opens `~/.cursor/mcp.json` (or create `.cursor/mcp.json` in a project for project-scoped).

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

`PROFILE_PATH` — absolute path to your profile JSON. Copy the example and edit:

```bash
cp data/profile.example.json data/profile.json
```

Alternatives (precedence top to bottom): `PROFILE_URL` (fetch over HTTP), `PROFILE_PATH` (file), `./profile.json` (cwd default).

### 4. Verify

Reload MCP servers in Cursor. The `whoami` server should show a green dot and expose `get_profile`, `get_experience`, `get_projects`, `get_skills`, `get_education`.

## Optional: chat tool

Set `CHAT_BASE_URL` + `CHAT_MODEL` (+ `CHAT_API_KEY`) in `env` to add the `ask` tool. See the [root README](../README.md#chat-optional).
