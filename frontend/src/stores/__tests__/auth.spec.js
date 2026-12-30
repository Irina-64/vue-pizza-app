import { createPinia, setActivePinia } from "pinia";
import { it, expect, vi, beforeEach, afterEach } from "vitest";
import { useAuthStore } from "../auth";
import { useProfileStore } from "../profile";
import { http } from "@/services/http";
import { tokenService } from "@/services/token";
import { addressService } from "@/services/resources";

beforeEach(() => setActivePinia(createPinia()));
afterEach(() => {
  localStorage.clear();
  vi.restoreAllMocks();
});
it("входит, восстанавливает профиль и выходит даже при сбое сети", async () => {
  const auth = useAuthStore();
  const user = { id: "u", name: "Иван" };
  const send = vi
    .spyOn(http.client, "request")
    .mockResolvedValueOnce({ data: { token: "test" } })
    .mockResolvedValue({ data: user });
  const credentials = { email: "demo@example.test", password: "example" };
  expect(await auth.login(credentials)).toBe(true);
  expect(send).toHaveBeenNthCalledWith(
    1,
    expect.objectContaining({
      method: "POST",
      url: "/login",
      data: credentials,
    }),
  );
  expect(tokenService.read()).toBe("test");
  await addressService.query();
  expect(send).toHaveBeenLastCalledWith(
    expect.objectContaining({ headers: { Authorization: "Bearer test" } }),
  );
  setActivePinia(createPinia());
  const restored = useAuthStore();
  await restored.restore();
  await restored.restore();
  expect(send).toHaveBeenCalledTimes(4);
  expect(send).toHaveBeenLastCalledWith(
    expect.objectContaining({
      url: "/whoAmI",
      headers: { Authorization: "Bearer test" },
    }),
  );
  expect(useProfileStore().user).toEqual(user);
  send.mockRejectedValueOnce(new Error());
  await restored.logout();
  expect(send).toHaveBeenLastCalledWith(
    expect.objectContaining({ url: "/logout", method: "DELETE" }),
  );
  expect(restored.isLoggedIn).toBe(false);
  expect(tokenService.read()).toBeNull();
});
it("показывает отказ при неверных данных и не сохраняет токен", async () => {
  vi.spyOn(http, "request").mockRejectedValue({ status: 400 });
  const auth = useAuthStore();
  expect(await auth.login({})).toBe(false);
  expect(auth.error).toContain("пароль");
  expect(tokenService.read()).toBeNull();
});
it.each([401, 503])(
  "проверяет сохранённый токен при ответе %s",
  async (status) => {
    tokenService.save("test");
    vi.spyOn(http, "request").mockRejectedValue({ status });
    const auth = useAuthStore();
    await auth.restore();
    expect(auth.isLoggedIn).toBe(false);
    expect(tokenService.read()).toBe(status === 401 ? null : "test");
  },
);
