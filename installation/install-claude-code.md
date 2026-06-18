# Install in Claude Code

One command — no file editing.

### Local (stdio)

```bash
claude mcp add whoami \
  --env PROFILE_PATH=/abs/path/to/your/profile.json \
  -- npx -y whoami-mcp whoami-stdio
```

Scope flags: add `-s user` for all projects, `-s project` to share via `.mcp.json` (default is local to the current project).

### Profile

```bash
cp data/profile.example.json data/profile.json   # then edit
```

`PROFILE_PATH` — absolute path to the file. Alternatives: `PROFILE_URL` (HTTP), `./profile.json` (cwd default).

### Remote (Streamable HTTP)

If you host the HTTP server (see [install-http.md](./install-http.md)):

```bash
claude mcp add --transport http whoami http://localhost:8080/mcp
```

### Verify

```bash
claude mcp list          # whoami should be listed
claude mcp get whoami    # show its config
```

Inside a session, `/mcp` lists connected servers and their tools.

## Optional: chat tool

Append more `--env` flags — `--env CHAT_BASE_URL=...` `--env CHAT_MODEL=...` `--env CHAT_API_KEY=...` — to enable the `ask` tool. See the [root README](../README.md#chat-optional).
