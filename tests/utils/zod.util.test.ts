import { describe, expect, it } from "vitest";
import { z } from "zod";
import { ZodUtil } from "../../src/utils/zod.util";

describe("ZodUtil", () => {
  it("coerces numeric strings while preserving invalid input for validation", () => {
    const schema = ZodUtil.convertToNumber(z.number());
    expect(schema.parse("12")).toBe(12);
    expect(schema.safeParse("not-a-number").success).toBe(false);
  });

  it("wraps scalar values as arrays and leaves arrays intact", () => {
    const schema = ZodUtil.convertToArray(z.array(z.string()));
    expect(schema.parse("one")).toEqual(["one"]);
    expect(schema.parse(["one", "two"])).toEqual(["one", "two"]);
  });
});
