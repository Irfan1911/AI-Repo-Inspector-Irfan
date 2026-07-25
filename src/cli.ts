#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import { reviewRepository } from "./core.js";

type Args = {
  command: string;
  repositoryPath?: string;
  baseRef?: string;
  format?: "markdown" | "json";
  validations: string[];
};

export function parseArgs(argv: string[]): Args {
  const args: Args = { command: argv[0] ?? "", validations: [] };
  for (let index = 1; index < argv.length; index++) {
    const token = argv[index];
    const [flag, rawValue] = token.split(/=(.*)/s);

    if (flag === "--repo") {
      args.repositoryPath = rawValue ?? argv[index + 1];
      if (!rawValue) {
        index += 1;
      }
    } else if (flag === "--base-ref") {
      args.baseRef = rawValue ?? argv[index + 1];
      if (!rawValue) {
        index += 1;
      }
    } else if (flag === "--format") {
      args.format = (rawValue ?? argv[index + 1]) as Args["format"];
      if (!rawValue) {
        index += 1;
      }
    } else if (flag === "--validate") {
      const value = rawValue ?? argv[index + 1];
      if (value) {
        args.validations.push(value);
      }
      if (!rawValue) {
        index += 1;
      }
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.command !== "review" || !args.repositoryPath) {
    console.error("Usage: inspector review --repo <path> [--base-ref <ref>] [--validate <command>]");
    process.exitCode = 1;
    return;
  }

  const report = await reviewRepository({
    repositoryPath: args.repositoryPath,
    baseRef: args.baseRef,
    validationCommands: args.validations,
    format: args.format,
  });
  writeFileSync("review-report.md", report, "utf8");
  console.log("Review report written to review-report.md");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exitCode = 1;
});