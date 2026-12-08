import { describe, expect, it } from "vitest";
import { StringLibrary } from "../../src/library/variable/string";

describe("StringLibrary", () => {
  it("creates normalized slugs and encoded keys", () => {
    expect(StringLibrary.convertSEOUrl("  Hello (Test)! ")).toBe("hello-test");
    expect(StringLibrary.convertKey("Hello World")).toBe("hello-world");
  });

  it("strips markup and script blocks", () => {
    expect(StringLibrary.stripTags("<b>hello</b>")).toBe("hello");
    expect(StringLibrary.removeScriptTags("safe<script>alert(1)</script>text")).toBe("safetext");
  });

  it("handles malformed URI data and JSON values safely", () => {
    expect(StringLibrary.decode("%E0%A4%A")).toBe("%E0%A4%A");
    expect(StringLibrary.isJson('{"ok":true}')).toBe(true);
    expect(StringLibrary.isJson("null")).toBe(false);
  });
});
