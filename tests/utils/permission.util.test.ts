import { describe, expect, it } from "vitest";
import { PermissionId } from "../../src/constants/permissions";
import { UserRoleId } from "../../src/constants/userRoles";
import { PermissionUtil } from "../../src/utils/permission.util";

describe("PermissionUtil", () => {
  it("recognizes role rank and the super administrator override", () => {
    expect(PermissionUtil.checkPermissionRoleRank(UserRoleId.Admin, UserRoleId.User)).toBe(true);
    expect(PermissionUtil.checkPermissionRoleRank(UserRoleId.User, UserRoleId.Admin)).toBe(false);
    expect(
      PermissionUtil.checkPermissionRoleRank(UserRoleId.SuperAdmin, UserRoleId.SuperAdmin, false),
    ).toBe(true);
  });

  it("filters permissions by the role allowed to hold them", () => {
    expect(PermissionUtil.filterPermissionId(UserRoleId.User, [PermissionId.UserEdit])).toEqual([]);
    expect(
      PermissionUtil.filterPermissionId(UserRoleId.SuperAdmin, [PermissionId.UserEdit]),
    ).toEqual([PermissionId.UserEdit]);
  });
});
