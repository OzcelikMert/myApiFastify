import { beforeEach, describe, expect, it, vi } from "vitest";

const { get, setex, del, scanByPattern } = vi.hoisted(() => ({
  get: vi.fn(),
  setex: vi.fn(),
  del: vi.fn(),
  scanByPattern: vi.fn(),
}));

vi.mock("../../../src/configs/redis", () => ({ redis: { get, setex, del } }));
vi.mock("../../../src/library/redis/helpers", () => ({ RedisHelper: { scanByPattern } }));

import { PostCacheService } from "../../../src/services/cache/post.cache.service";

describe("PostCacheService", () => {
  beforeEach(() => {
    get.mockReset();
    setex.mockReset();
    del.mockReset();
    scanByPattern.mockReset();
  });

  it("parses cached JSON and returns null for a miss", async () => {
    get.mockResolvedValueOnce('{"title":"Example"}').mockResolvedValueOnce(null);

    await expect(PostCacheService.get({ typeId: 1, langId: "en" })).resolves.toEqual({
      title: "Example",
    });
    await expect(PostCacheService.get({ typeId: 1, langId: "en" })).resolves.toBeNull();
    expect(get).toHaveBeenNthCalledWith(1, "post:typeId:1:langId:en");
  });

  it("stores JSON with the requested expiry and deletes matching keys", async () => {
    setex.mockResolvedValue("OK");
    scanByPattern.mockResolvedValue(["post:typeId:1:langId:en"]);
    del.mockResolvedValue(1);

    await expect(
      PostCacheService.add({ typeId: 1 }, [{ title: "Example" }] as never, 60),
    ).resolves.toBe("OK");
    expect(setex).toHaveBeenCalledWith("post:typeId:1", 60, '[{"title":"Example"}]');
    await expect(PostCacheService.deleteMany({ typeId: 1 })).resolves.toBe(1);
    expect(scanByPattern).toHaveBeenCalledWith(expect.objectContaining({ del }), "post:typeId:1*");
    expect(del).toHaveBeenCalledWith(["post:typeId:1:langId:en"]);
  });
});
