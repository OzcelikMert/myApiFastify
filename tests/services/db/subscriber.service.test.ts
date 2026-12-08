import { beforeEach, describe, expect, it, vi } from "vitest";
import { Types } from "mongoose";

const { findOne, deleteOne, deleteMany } = vi.hoisted(() => ({
  findOne: vi.fn(),
  deleteOne: vi.fn(),
  deleteMany: vi.fn(),
}));

vi.mock("../../../src/models/subscriber.model", () => ({
  subscriberModel: { findOne, deleteOne, deleteMany },
}));

import { SubscriberService } from "../../../src/services/db/subscriber.service";

describe("SubscriberService", () => {
  beforeEach(() => {
    findOne.mockReset();
    deleteOne.mockReset();
    deleteMany.mockReset();
  });

  it("finds a subscriber by email through the descending query chain", async () => {
    const subscriber = { email: "reader@example.com" };
    const exec = vi.fn().mockResolvedValue(subscriber);
    const query = {
      sort: vi.fn(),
      lean: vi.fn().mockReturnValue({ exec }),
    };
    query.sort.mockReturnValue(query);
    findOne.mockReturnValue(query);

    await expect(SubscriberService.get({ email: "reader@example.com" })).resolves.toBe(subscriber);
    expect(findOne).toHaveBeenCalledWith({ email: "reader@example.com" }, {});
    expect(query.sort).toHaveBeenCalledWith({ _id: "desc" });
  });

  it("returns database deletion counts for one or many subscribers", async () => {
    deleteOne.mockReturnValue({ exec: vi.fn().mockResolvedValue({ deletedCount: 1 }) });
    deleteMany.mockReturnValue({ exec: vi.fn().mockResolvedValue({ deletedCount: 3 }) });

    await expect(SubscriberService.delete({ email: "reader@example.com" })).resolves.toBe(1);
    const subscriberId = new Types.ObjectId();
    await expect(
      SubscriberService.deleteMany({ _id: [subscriberId.toString()] }),
    ).resolves.toBe(3);
    expect(deleteOne).toHaveBeenCalledWith({ email: "reader@example.com" });
    expect(deleteMany).toHaveBeenCalledWith({ _id: { $in: [subscriberId] } });
  });
});
