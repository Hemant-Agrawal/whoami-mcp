import { z } from "zod";
import { TOOLS } from "./tools.js";
import { askProfile, type ChatConfig } from "./chat.js";
import type { NormalizedProfile } from "./types.js";

// Minimal structural shape of an MCP server's tool registrar. Both the SDK's
// high-level McpServer and the mcp-handler callback server satisfy this via
// their `.tool(name, description, paramsSchema, cb)` method — so this helper
// works across every transport (stdio, standalone Streamable-HTTP, fetch/Next)
// without coupling to a concrete server type.
export interface ToolServer {
  tool(
    name: string,
    description: string,
    paramsSchema: object,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cb: (...args: any[]) => any
  ): unknown;
}

export interface RegisterOptions {
  // Enable the conversational `ask` tool, backed by the given chat provider.
  chat?: ChatConfig | null;
}

// Register the profile TOOLS against `server`. Each data tool returns its slice
// of the resolved profile as JSON text. If a chat provider is configured, also
// register `ask` — a conversational tool that answers in the person's voice.
export function registerTools(
  server: ToolServer,
  profile: NormalizedProfile,
  options: RegisterOptions = {}
): void {
  for (const tool of TOOLS) {
    server.tool(tool.name, tool.description, {}, async () => ({
      content: [
        { type: "text" as const, text: JSON.stringify(tool.select(profile), null, 2) },
      ],
    }));
  }

  if (options.chat) {
    const chat = options.chat;
    const who = profile.basic?.name || "this person";
    server.tool(
      "ask",
      `Ask a free-form question about ${who} and get a conversational answer in their voice, grounded in their profile.`,
      { question: z.string().describe(`A question about ${who}.`) },
      async ({ question }: { question: string }) => {
        try {
          return { content: [{ type: "text" as const, text: await askProfile(question, profile, chat) }] };
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          return { isError: true, content: [{ type: "text" as const, text: `Chat failed: ${msg}` }] };
        }
      }
    );
  }
}
