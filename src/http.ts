import { createMcpHandler } from "mcp-handler";
import { registerTools } from "./register.js";
import type { ChatConfig } from "./chat.js";
import type { NormalizedProfile } from "./types.js";

export interface HttpHandlerOptions {
  // Path the MCP adapter is mounted under. basePath "/api" + a route at
  // /api/mcp = the adapter serves Streamable HTTP at "/api/mcp".
  basePath?: string;
  serverInfo?: { name: string; version: string };
  // Enable the conversational `ask` tool with this chat provider.
  chat?: ChatConfig | null;
}

// Build a stateless Streamable-HTTP MCP request handler that serves the profile
// TOOLS over a single resolved profile. Data-source-agnostic: the caller
// resolves the NormalizedProfile (a file, env, a database, …) and passes it in.
// For fetch runtimes (Next.js route handlers, Vercel, etc.).
export function createHttpHandler(
  profile: NormalizedProfile,
  options: HttpHandlerOptions = {}
) {
  const { basePath = "/api", serverInfo = { name: "whoami", version: "1.0.0" }, chat } =
    options;

  return createMcpHandler(
    (server) => registerTools(server, profile, { chat }),
    { serverInfo },
    { basePath }
  );
}
