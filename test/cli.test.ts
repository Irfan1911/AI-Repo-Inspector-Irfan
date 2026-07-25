import { describe, expect, it } from "vitest";
import { parseArgs } from "../src/cli.js";

describe("parseArgs", () => {
  it("supports equals-style flags and repeated validations", () => {
    const args = parseArgs([
      "review",
      "--repo=.",
      "--base-ref=origin/main",
      "--format=markdown",
      "--validate=npm test",
      "--validate=npm run lint",
    ]);

    expect(args).toEqual({
      command: "review",
      repositoryPath: ".",
      baseRef: "origin/main",
      format: "markdown",
      validations: ["npm test", "npm run lint"],
    });
  });

  it("supports separate-value flags and preserves paths with spaces", () => {
    const args = parseArgs(["review", "--repo", "C:/Program Files/My Repo", "--validate", "npm test"]);

    expect(args.repositoryPath).toBe("C:/Program Files/My Repo");
    expect(args.validations).toEqual(["npm test"]);
  });
});
