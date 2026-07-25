import { describe, expect, it } from "vitest";
import { normalizeReviewRepositoryInput } from "../src/mcp-server.js";

describe("normalizeReviewRepositoryInput", () => {
  it("supports snake_case repo_path and camelCase repoPath", () => {
    expect(
      normalizeReviewRepositoryInput({ repo_path: "/tmp/repo", validationCommands: ["npm test"] }),
    ).toEqual({
      repositoryPath: "/tmp/repo",
      validationCommands: ["npm test"],
    });

    expect(normalizeReviewRepositoryInput({ repoPath: "/tmp/repo", baseRef: "origin/main" })).toEqual({
      repositoryPath: "/tmp/repo",
      baseRef: "origin/main",
    });
  });

  it("throws when a repository path is missing", () => {
    expect(() => normalizeReviewRepositoryInput({})).toThrow("A repository path is required");
  });
});
