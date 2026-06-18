#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerTools } from "./register.js";
import { chatConfigFromEnv } from "./chat.js";
import { loadProfile } from "./loadProfile.js";

// Local stdio MCP server — for Claude Desktop and other stdio MCP clients.
// Reads a single profile.json and serves the profile tools over stdin/stdout.
async function main() {
  const profile = await loadProfile();
  const chat = chatConfigFromEnv();
  const server = new McpServer({ name: "whoami", version: "1.0.0" });
  registerTools(server, profile, { chat });

  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(
    `whoami MCP server running on stdio${chat ? ` (chat: ${chat.model})` : ""}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
