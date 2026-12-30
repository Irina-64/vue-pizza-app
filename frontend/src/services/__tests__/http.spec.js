import { describe, expect, it, vi } from "vitest";
import { HttpService, http } from "../http";
import { CrudService } from "../crud";
import * as resources from "../resources";

describe("HTTP", () => {
  it("returns data without the Axios envelope", async () => {
    const request = vi.fn().mockResolvedValue({ data: [{ id: 2 }] });
    const api = new HttpService({ request });
    expect(await api.request("GET", "/sizes")).toEqual([{ id: 2 }]);
    expect(request).toHaveBeenCalledWith(
      expect.objectContaining({ method: "GET", url: "/sizes" }),
    );
  });
  it.each([401, 500, undefined])(
    "normalizes failure %s without exposing request data",
    async (status) => {
      const request = vi.fn().mockRejectedValue({
        isAxiosError: true,
        response: status ? { status } : undefined,
      });
      await expect(
        new HttpService({ request }).request("GET", "/sizes"),
      ).rejects.toMatchObject({ name: "ApiError", status });
    },
  );
  it("sends CRUD methods and payloads", async () => {
    const request = vi.fn();
    const service = new CrudService("items", { request });
    const data = { name: "Дом" };
    await service.query();
    await service.get(2);
    await service.create(data);
    await service.update(2, data);
    await service.delete(2);
    expect(request.mock.calls).toEqual([
      ["GET", "/items"],
      ["GET", "/items/2"],
      ["POST", "/items", data],
      ["PUT", "/items/2", data],
      ["DELETE", "/items/2"],
    ]);
  });
  it("maps seven resources to backend endpoints", async () => {
    const request = vi.spyOn(http, "request").mockResolvedValue([]);
    try {
      await resources.addressService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/addresses");
      await resources.doughService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/dough");
      await resources.ingredientService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/ingredients");
      await resources.miscService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/misc");
      await resources.orderService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/orders");
      await resources.sauceService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/sauces");
      await resources.sizeService.query();
      expect(request).toHaveBeenLastCalledWith("GET", "/sizes");
    } finally {
      request.mockRestore();
    }
  });
});
