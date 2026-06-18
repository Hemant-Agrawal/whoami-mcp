#!/usr/bin/env node
import { createServer, type IncomingMessage } from "node:http";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { registerTools } from "./register.js";
import { chatConfigFromEnv } from "./chat.js";
import { loadProfile } from "./loadProfile.js";

// Standalone, deployable Streamable-HTTP MCP server (single-tenant). Serves the
// profile tools over one profile. Stateless: a fresh McpServer + transport per
// request (sessionIdGenerator: undefined), so it scales horizontally with no
// session store. Deploy via Docker, or run with `npx whoami-mcp` (whoami-http).
const profile = await loadProfile();
const chat = chatConfigFromEnv();
const PORT = Number(process.env.PORT ?? 8080);
const MCP_PATH = process.env.MCP_PATH ?? "/mcp";

async function readBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  const raw = Buffer.concat(chunks).toString("utf-8");
  return raw ? JSON.parse(raw) : undefined;
}

const httpServer = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if ((req.url ?? "") !== MCP_PATH) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not_found" }));
    return;
  }

  try {
    // Stateless: one server + transport per request, torn down on close.
    const server = new McpServer({ name: "whoami", version: "1.0.0" });
    registerTools(server, profile, { chat });
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on("close", () => {
      void transport.close();
      void server.close();
    });
    await server.connect(transport);
    const body = req.method === "POST" ? await readBody(req) : undefined;
    await transport.handleRequest(req, res, body);
  } catch (err) {
    console.error("[whoami] request error:", err);
    if (!res.headersSent) {
      res.writeHead(500, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "internal_error" }));
    }
  }
});

httpServer.listen(PORT, () => {
  console.error(
    `whoami MCP (Streamable HTTP) listening on :${PORT}${MCP_PATH}` +
      (chat ? ` (chat: ${chat.model})` : "")
  );
});
