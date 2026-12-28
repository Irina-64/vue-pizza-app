import { withCatalog } from "@/stores/__tests__/fixture";
import { setActivePinia } from "pinia";
import { useProfileStore } from "@/stores/profile";
import { mount } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import { it, expect } from "vitest";
import App from "@/App.vue";
import { routes } from "../index";

it("меняет макет при переходе между главной, корзиной, входом и кабинетом", async () => {
  const pinia = setActivePinia(withCatalog());
  const profile = useProfileStore(pinia);
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push("/");

  const root = document.createElement("div");
  root.id = "app";
  document.body.append(root);
  const app = mount(App, {
    attachTo: root,
    global: { plugins: [pinia, router] },
  });
  expect(app.get("h1").text()).toBe("Конструктор пиццы");
  expect(app.get(".header__cart a").attributes("href")).toBe("/cart");
  expect(app.get(".header__login").attributes("href")).toBe("/login");
  expect(app.get(".header__login").text()).toBe("Войти");
  for (const [path, title] of [
    ["/cart", "Корзина"],
    ["/login", "Авторизуйтесь на сайте"],
    ["/user", "Мои данные"],
    ["/orders", "История заказов"],
    ["/profile", "Мои данные"],
    ["/user/orders", "История заказов"],
    ["/user/profile", "Мои данные"],
    ["/missing", "Конструктор пиццы"],
  ]) {
    if (path === "/user")
      profile.$patch({ user: { id: "demo", name: "Тест" }, loaded: true });
    await router.push(path);

    expect(app.get("h1").text()).toBe(title);
    expect(document.activeElement).toBe(app.get("h1").element);

    if (path === "/profile")
      expect(app.find(".user__phone a").exists()).toBe(false);
    expect(app.findAll(".header")).toHaveLength(1);
    expect(app.find(".layout__sidebar").exists()).toBe(
      [
        "/user",
        "/profile",
        "/orders",
        "/user/profile",
        "/user/orders",
      ].includes(path),
    );
  }
  app.unmount();
  root.remove();
});
