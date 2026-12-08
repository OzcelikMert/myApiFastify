import { describe, expect, it } from "vitest";
import { ArrayLibrary } from "../../src/library/variable/array";

describe("ArrayLibrary", () => {
  const rows = [
    { user: { id: 2 }, name: "B" },
    { user: { id: 1 }, name: "A" },
  ];

  it("looks up values through nested object paths", () => {
    expect(ArrayLibrary.indexOfKey(rows, "user.id", 1)).toBe(1);
    expect(ArrayLibrary.findSingle(rows, "user.id", 2)).toBe(rows[0]);
  });

  it("filters and sorts without mutating the input", () => {
    expect(ArrayLibrary.findMulti(rows, "user.id", [1])).toEqual([rows[1]]);
    expect(ArrayLibrary.orderBy(rows, "name").map(({ name }) => name)).toEqual(["A", "B"]);
    expect(rows[0].name).toBe("B");
  });

  it("serializes named values and removes requested entries", () => {
    expect(ArrayLibrary.serializeObject([{ name: "answer", value: 42 }])).toEqual({ answer: 42 });
    const values = ["a", "b", "c"];
    expect(ArrayLibrary.remove(values, 1)).toEqual(["b"]);
    expect(values).toEqual(["a", "c"]);
  });
});
