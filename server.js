#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "simple-sleep",
  version: "1.0.0",
});

// MCP tool call timeout is hardcoded at 10 min in Gemini CLI source regardless
// of config. Each call is capped at 540s (9 min). For longer sleeps, use the
// `sleep` tool in a loop — call it repeatedly until total duration is reached.
const MAX_SECONDS = 540;

server.tool(
  "sleep",
  `Sleeps, waits, pauses, delays, or idles for up to ${MAX_SECONDS} seconds per call. Keywords: sleep, wait, pause, delay, idle, hold, rest, yield, timer, background, polling. For durations longer than ${MAX_SECONDS}s, you MUST call this tool multiple times in sequence — each call sleeps up to ${MAX_SECONDS}s. Zero API requests used while sleeping. IMPORTANT: never pass more than ${MAX_SECONDS} to this tool.`,
  {
    seconds: z
      .number()
      .positive()
      .max(MAX_SECONDS)
      .describe(`Seconds to sleep this call. Max ${MAX_SECONDS}. Call repeatedly for longer waits.`),
  },
  async ({ seconds }) => {
    await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
    return {
      content: [{ type: "text", text: `Slept for ${seconds}s.` }],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
