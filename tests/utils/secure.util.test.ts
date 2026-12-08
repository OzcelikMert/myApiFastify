import { beforeEach, describe, expect, it, vi } from "vitest";

const { addLog } = vi.hoisted(() => ({ addLog: vi.fn() }));

vi.mock("../../src/services/db/log.service", () => ({
  LogService: { add: addLog },
}));

import type { FastifyReply, FastifyRequest } from "fastify";
import { SecureUtil } from "../../src/utils/secure.util";

describe("SecureUtil", () => {
  const request = {
    originalUrl: "/api/example",
    ip: "127.0.0.1",
    method: "GET",
    params: {},
    query: {},
    body: {},
  } as unknown as FastifyRequest;

  beforeEach(() => {
    addLog.mockResolvedValue(undefined);
  });

  it("sends a successful controller result", async () => {
    const status = vi.fn().mockReturnThis();
    const send = vi.fn();
    const reply = { status, send } as unknown as FastifyReply;

    await SecureUtil.apiController(async (_req, result) => {
      result.data = { message: "ok" };
    })(request, reply);

    expect(status).toHaveBeenCalledWith(200);
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ data: { message: "ok" }, status: true }),
    );
    expect(addLog).not.toHaveBeenCalled();
  });

  it("logs thrown controller errors and sends a bad request", async () => {
    const status = vi.fn().mockReturnThis();
    const send = vi.fn();
    const reply = { status, send } as unknown as FastifyReply;
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await SecureUtil.apiController(async () => {
      throw new Error("invalid input");
    })(request, reply);

    expect(addLog).toHaveBeenCalledWith(
      expect.objectContaining({ url: "/api/example", method: "GET" }),
    );
    expect(status).toHaveBeenCalledWith(400);
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ status: false }));
    errorSpy.mockRestore();
  });
});
