import { describe, expect, it } from "vitest";
import { runValidation, runValidations } from "../src/validation.js";

describe("validation execution", () => {
  it("returns a failed result instead of rejecting when a command exits non-zero", async () => {
    const result = await runValidation(
      `${JSON.stringify(process.execPath)} -e "process.stderr.write('boom'); process.exit(1)"`,
      process.cwd(),
    );

    expect(result.status).toBe("failed");
    expect(result.output).toContain("boom");
  });

  it("continues running later validations after one fails", async () => {
    const results = await runValidations(
      [
        `${JSON.stringify(process.execPath)} -e "process.stdout.write('ok')"`,
        `${JSON.stringify(process.execPath)} -e "process.exit(1)"`,
      ],
      process.cwd(),
    );

    expect(results).toHaveLength(2);
    expect(results[0]?.status).toBe("passed");
    expect(results[1]?.status).toBe("failed");
  });
});
