import { describe, expect, it } from "vitest";
import { DateLibrary, DateMask } from "../../src/library/variable/date";

describe("DateLibrary", () => {
  it("formats dates with masks and UTC prefix", () => {
    const date = new Date("2024-02-03T04:05:06.007Z");
    expect(DateLibrary.getStringWithMask(date, DateMask.ALL, true)).toBe("2024-02-03 04:05:06");
    expect(DateLibrary.getStringWithMask(date, "UTC:yyyy-mm-dd", false)).toBe("2024-02-03");
  });

  it("rejects invalid dates and converts common time units", () => {
    expect(() => DateLibrary.getStringWithMask("invalid")).toThrow(SyntaxError);
    expect(DateLibrary.convertHoursToMS(2)).toBe(7_200_000);
    expect(DateLibrary.convertDaysToSeconds(3)).toBe(259_200);
    expect(DateLibrary.diffDays(new Date("2024-01-01"), new Date("2024-01-03"))).toBe(2);
  });
});
