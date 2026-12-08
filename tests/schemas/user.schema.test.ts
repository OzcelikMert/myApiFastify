import { describe, expect, it } from "vitest";
import { StatusId } from "../../src/constants/status";
import { UserSchema } from "../../src/schemas/user.schema";

describe("UserSchema", () => {
  it("coerces query values and wraps repeated query filters", () => {
    expect(
      UserSchema.getMany.parse({ query: { statusId: String(StatusId.Active), _id: "user-1" } }),
    ).toEqual({
      query: { statusId: StatusId.Active, _id: ["user-1"] },
    });
  });

  it("rejects malformed user profile and identifier input", () => {
    expect(UserSchema.getWithId.safeParse({ params: { _id: "" }, query: {} }).success).toBe(false);
    expect(UserSchema.putProfile.safeParse({ body: { name: "A", email: "bad" } }).success).toBe(
      false,
    );
  });
});
