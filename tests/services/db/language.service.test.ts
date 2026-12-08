import { beforeEach, describe, expect, it, vi } from "vitest";

const { create, findOne, find } = vi.hoisted(() => ({
  create: vi.fn(),
  findOne: vi.fn(),
  find: vi.fn(),
}));

vi.mock("../../../src/models/language.model", () => ({
  languageModel: { create, findOne, find },
}));

import { LanguageService } from "../../../src/services/db/language.service";

describe("LanguageService", () => {
  beforeEach(() => {
    create.mockReset();
    findOne.mockReset();
    find.mockReset();
  });

  it("normalizes locale fields and returns the created document", async () => {
    const language = { _id: "language-id", locale: "en-us", shortKey: "en" };
    create.mockResolvedValue({ toObject: () => language });

    const result = await LanguageService.add({
      locale: "EN-US",
      shortKey: "EN",
    } as never);

    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ locale: "en-us", shortKey: "en" }),
    );
    expect(result).toBe(language);
  });

  it("queries one language with populated author data and stable sorting", async () => {
    const result = { _id: "language-id" };
    const exec = vi.fn().mockResolvedValue(result);
    const query = {
      populate: vi.fn(),
      sort: vi.fn(),
      lean: vi.fn().mockReturnValue({ exec }),
    };
    query.populate.mockReturnValue(query);
    query.sort.mockReturnValue(query);
    findOne.mockReturnValue(query);

    await expect(LanguageService.get({ shortKey: "en" } as never)).resolves.toBe(result);
    expect(findOne).toHaveBeenCalledWith({}, {});
    expect(query.populate).toHaveBeenCalledWith(
      expect.objectContaining({ path: "author lastAuthor" }),
    );
    expect(query.sort).toHaveBeenCalledWith({ rank: "asc", _id: "desc" });
  });
});
