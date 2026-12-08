import { describe, expect, it, vi } from "vitest";
import { MathLibrary } from "../../src/library/variable/math";
import { NumberLibrary } from "../../src/library/variable/number";

describe("numeric libraries", () => {
  it("distinguishes finite integers and floats and calculates percentages", () => {
    expect(NumberLibrary.isInt(3)).toBe(true);
    expect(NumberLibrary.isFloat(3.5)).toBe(true);
    expect(NumberLibrary.isInt(Number.NaN)).toBe(false);
    expect(NumberLibrary.getPercent(15, 10, 20)).toBe(50);
    expect(NumberLibrary.getPercent(10, 1, 1)).toBe(0);
  });

  it("supports inclusive ranges and bounded random values", () => {
    expect(MathLibrary.range(1, 1, 2)).toBe(false);
    expect(MathLibrary.range(1, 1, 2, true)).toBe(true);
    vi.spyOn(Math, "random").mockReturnValue(0.99);
    expect(MathLibrary.randomCustom(1, 3)).toBe(3);
  });
});
