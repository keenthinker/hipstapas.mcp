#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/server";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import * as z from "zod/v4";
import * as hipstapasCore from "hipstapas.core";

function mcpDebug(message) {
    console.error(message);
}

function toToolResult(coreResult) {
  if (!coreResult?.success) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: String(coreResult?.error ?? "Core function failed"),
        },
      ],
    };
  }

  const result = coreResult.result;
  const text = Array.isArray(result) ? result.join("\n") : String(result ?? "");

  return {
    content: [{ type: "text", text }],
  };
}

serveStdio(() => {
  const server = new McpServer({
    name: "hipstapas-mcp",
    version: "0.0.1",
  });

  server.registerTool(
    "generate_password",
    {
      description: "Generate one or more passwords with the requested options.",
      inputSchema: z.object({
        lengthMin: z.number().int().min(1).max(2048).default(16),
        lengthMax: z.number().int().min(1).max(2048).default(32),
        resultsCount: z.number().int().min(1).max(100).default(1),
        alphabetSmall: z.boolean().default(true),
        alphabetCapital: z.boolean().default(true),
        alphabetNumber: z.boolean().default(true),
        alphabetSpecial: z.boolean().default(true)
      }),
    },
    async ({ lengthMin, lengthMax, resultsCount, alphabetSmall, alphabetCapital, alphabetNumber, alphabetSpecial }) => {
      return toToolResult(hipstapasCore.password({
        lengthMin,
        lengthMax,
        resultsCount,
        alphabetSmall,
        alphabetCapital,
        alphabetNumber,
        alphabetSpecial
      }));
    },
  );

  server.registerTool(
    "generate_uuid",
    {
      description: "Generate one or more UUIDs.",
      inputSchema: z.object({
        resultsCount: z.number().int().min(1).max(100).default(1)
      }),
    },
    async ({ resultsCount }) => {
      return toToolResult(hipstapasCore.uuid({
        resultsCount
      }));
    },
  );

  server.registerTool(
    "generate_passphrase",
    {
      description: "Generate one or more passphrases.",
      inputSchema: z.object({
        words: z.number().int().min(1).max(50).default(6),
        resultsCount: z.number().int().min(1).max(100).default(1)
      }),
    },
    async ({ words, resultsCount }) => {
      return toToolResult(
        hipstapasCore.wordlist({
          words,
          resultsCount
        }),
      );
    },
  );

  server.registerTool(
    "generate_random_numbers",
    {
      description: "Generate one or more random integers within an inclusive range.",
      inputSchema: z.object({
        min: z.number().int().min(1).max(1048576).default(1),
        max: z.number().int().min(1).max(1048576).default(100),
        sort: z.boolean().default(false),
        noDuplicates: z.boolean().default(false),
        resultsCount: z.number().int().min(1).max(100).default(1)
      }),
    },
    async ({ min, max, sort, noDuplicates, resultsCount }) => {
      if (min > max) {
        return {
          isError: true,
          content: [{ type: "text", text: "`min` must be less than or equal to `max`." }],
        };
      }

      if (noDuplicates && (resultsCount > (max - min + 1))) {
        const message = `Cannot generate ${resultsCount} unique numbers between ${min} and ${max} (inclusive). This range contains only ${max - min + 1} distinct numbers. Request fewer numbers, widen the range, or allow duplicates.`;
        return {
          isError: true,
          content: [{ type: "text", text: message }],
        };
      }

      return toToolResult(
        hipstapasCore.random({
          min,
          max,
          sort,
          noDuplicates,
          resultsCount
        }),
      );
    },
  );

  return server;
});