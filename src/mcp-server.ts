#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { reviewRepository } from "./core.js";
import type { ReviewRequest } from "./types.js";

const server = new McpServer({ name: "repository-inspector", version: "2.0.0" });

export function normalizeReviewRepositoryInput(input: Record<string, unknown>): ReviewRequest {
  const repositoryPath = typeof input.repo_path === "string"
    ? input.repo_path
    : typeof input.repoPath === "string"
      ? input.repoPath
      : undefined;

  if (!repositoryPath) {
    throw new Error("A repository path is required");
  }

  const normalized: ReviewRequest = {
    repositoryPath,
  };

  if (typeof input.baseRef === "string") {
    normalized.baseRef = input.baseRef;
  }

  if (Array.isArray(input.validationCommands)) {
    const commands = input.validationCommands.filter((command): command is string => typeof command === "string");
    if (commands.length > 0) {
      normalized.validationCommands = commands;
    }
  }

  return normalized;
}

server.tool(
  "review_repository",
  "Inspects a Git repository and returns a review report.",
  {
    repo_path: z.string().optional().describe("Repository path to inspect."),
    repoPath: z.string().optional().describe("Repository path to inspect (camelCase alias)."),
    baseRef: z.string().optional(),
    validationCommands: z.array(z.string()).optional(),
  },
  async (input: any) => {
    const request = normalizeReviewRepositoryInput(input);
    const report = await reviewRepository(request);
    return { content: [{ type: "text", text: report }] };
  },
);

await server.connect(new StdioServerTransport());