import { describe, expect, it } from "vitest";
import { PathUtil } from "../../src/utils/path.util";

describe("PathUtil", () => {
  it("joins URL path segments and ignores empty values", () => {
    expect(PathUtil.createPath("api", "/users", undefined, 3)).toBe("/api/users/3");
  });

  it("provides stable upload directory names", () => {
    const paths = PathUtil.getUploadPaths();
    expect(paths.Images).toContain("uploads");
    expect(paths.Flags).toContain("flags");
    expect(paths.Static).toContain("static");
  });
});
