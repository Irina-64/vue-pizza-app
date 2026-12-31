import { addressService, orderService } from "@/services/resources";
import { flushPromises } from "@vue/test-utils";
import { withCatalog } from "@/stores/__tests__/fixture";
import { authService } from "@/services/auth";
import { afterEach, vi } from "vitest";
import { setActivePinia } from "pinia";
import { useCartStore } from "@/stores/cart";
import { useProfileStore } from "@/stores/profile";
import { mount } from "@vue/test-utils";
import { it, expect } from "vitest";
import { createRouter, createMemoryHistory } from "vue-router";
import { routes } from "@/router";
import App from "@/App.vue";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});
async function openPage(path) {
  vi.spyOn(addressService, "query").mockResolvedValue([]);
  vi.spyOn(orderService, "query").mockResolvedValue([]);
  vi.spyOn(addressService, "create").mockImplementation(async (data) => ({
    ...data,
    id: 1,
  }));
  vi.spyOn(orderService, "create").mockResolvedValue({ id: 82 });
  vi.spyOn(orderService, "delete").mockResolvedValue();
  const pinia = setActivePinia(withCatalog());
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push(path);
  const app = mount(App, {
    global: { plugins: [pinia, router], stubs: { transition: false } },
  });
  async function navigate(trigger) {
    const done = new Promise((resolve) => {
      const stop = router.afterEach(() => {
        stop();
        resolve();
      });
    });
    await trigger();
    await done;
    await app.vm.$nextTick();
  }
  return {
    app,
    router,
    navigate,
    cart: useCartStore(pinia),
    profile: useProfileStore(pinia),
  };
}

function mockDialog(app) {
  const dialog = app.get("dialog").element;
  dialog.showModal = () => dialog.setAttribute("open", "");
  dialog.close = () => dialog.removeAttribute("open");
  return dialog;
}
async function cook(app, navigate) {
  await app.get('[name="pizza_name"]').setValue("Грибная");
  const add = app.get(".ingredients__item .counter__button--plus");
  await add.trigger("click");
  await add.trigger("click");
  await navigate(() => app.get(".content form").trigger("submit"));
}
it("переносит пиццу в корзину, редактирует её и синхронизирует шапку", async () => {
  const { app, router, navigate } = await openPage("/");
  await cook(app, navigate);
  expect(app.get(".product__text").text()).toContain("грибы × 2");
  expect(app.findAll(".additional-list__item")).toHaveLength(3);
  await app.get(".cart-list__counter .counter__button--plus").trigger("click");
  await app
    .get(".additional-list__counter .counter__button--plus")
    .trigger("click");
  expect(app.get(".header__cart").text()).toContain("1720 ₽");
  expect(app.get(".header__cart a").attributes("aria-label")).toBe(
    "Корзина, 1720 ₽",
  );
  expect(app.get(".footer__price").text()).toContain("1720 ₽");
  await navigate(() => app.get(".cart-list__edit").trigger("click"));
  expect(app.get('[name="pizza_name"]').element.value).toBe("Грибная");
  await app.get(".ingredients__item .counter__button--minus").trigger("click");
  await navigate(() => app.get(".content form").trigger("submit"));
  expect(app.get(".header__cart").text()).toContain("1588 ₽");
  await app.get("select").setValue("new");
  await app.get('[name="street"]').setValue("Лесная");
  await router.push("/");
  await router.push("/cart");
  expect(app.get('[name="street"]').element.value).toBe("Лесная");
  for (let i = 0; i < 2; i++)
    await app
      .get(".cart-list__counter .counter__button--minus")
      .trigger("click");
  expect(app.get(".header__cart").text()).toContain("56 ₽");
  await app
    .get(".additional-list__counter .counter__button--minus")
    .trigger("click");
  expect(app.get(".cart__empty").text()).toContain("нет ни одного товара");
  expect(app.get(".header__cart").text()).toContain("0 ₽");
  expect(app.get(".header__cart a").attributes("aria-label")).toBe(
    "Корзина, 0 ₽",
  );
  app.unmount();
});

it.each(["крестик", "Escape", "cancel"])(
  "закрывает гостевой заказ без записи в историю (%s)",
  async (method) => {
    const { app, router, navigate, profile, cart } = await openPage("/");
    await cook(app, navigate);
    expect(app.find(".cart-form__address").exists()).toBe(false);
    const dialog = mockDialog(app);
    await app.get('[name="tel"]').setValue("123");
    await app.get(".layout-form").trigger("submit");
    await flushPromises();
    expect(orderService.create).not.toHaveBeenCalled();
    expect(dialog.hasAttribute("open")).toBe(true);
    expect(dialog.classList.contains("fade-enter-active")).toBe(true);
    await navigate(async () => {
      if (method === "cancel") await app.get("dialog").trigger("cancel");
      else if (method === "Escape")
        await app.get(".popup__close").trigger("keydown", { key: "Escape" });
      else await app.get(".popup__close").trigger("click");
      expect(dialog.classList.contains("fade-leave-active")).toBe(true);
      expect(dialog.open).toBe(true);
      expect(cart.total).toBe(832);
      expect(router.currentRoute.value.path).toBe("/cart");
    });
    expect(dialog.open).toBe(false);
    expect(router.currentRoute.value.path).toBe("/");
    expect(profile.orders).toHaveLength(0);
    expect(cart.total).toBe(0);
    app.unmount();
  },
);

it("открывает кабинет после входа, оформляет и повторяет заказ", async () => {
  vi.spyOn(authService, "login").mockResolvedValue("test");
  vi.spyOn(authService, "current").mockResolvedValue({
    id: "test",
    name: "Василий Ложкин",
    phone: "+7 999-999-99-99",
    avatar: "/public/img/user.jpg",
  });
  vi.spyOn(authService, "logout").mockResolvedValue();
  const { app, router, navigate, cart, profile } = await openPage("/orders");
  expect(router.currentRoute.value.path).toBe("/login");
  expect(app.get('[name="email"]').attributes("type")).toBe("email");
  expect(app.get('[name="pass"]').attributes("type")).toBe("password");
  await app.get('[name="email"]').setValue("wrong");
  await app.get("form").trigger("submit");
  expect(app.get("#email-error").text()).toContain("почты");
  expect(app.get("#password-error").text()).toContain("пароль");
  expect(authService.login).not.toHaveBeenCalled();
  await app.get('[name="email"]').setValue("demo@example.test");
  await app.get('[name="pass"]').setValue("demo");
  await navigate(() => app.get("form").trigger("submit"));
  await router.push("/profile");
  expect(app.get(".layout__link--active").text()).toBe("Мои данные");

  expect(app.get(".user__name").text()).toContain("Василий");
  expect(app.get(".header__profile").attributes("aria-label")).toBe(
    "Василий Ложкин",
  );
  expect(app.get(".header__profile img").attributes("alt")).toBe("");

  expect(app.get(".user__phone a").attributes("href")).toBe("tel:+79999999999");
  await app.get(".layout__button button").trigger("click");
  for (const [name, value] of [
    ["name", "Работа"],
    ["street", "Садовая"],
    ["house", "12"],
  ]) {
    await app.get('[name="addr-' + name + '"]').setValue(value);
  }
  await app.get(".address-form--opened").trigger("submit");
  await flushPromises();
  await router.push("/");
  await cook(app, navigate);
  await app.get("select").setValue("1");
  expect(app.get('[name="street"]').element.value).toBe("Садовая");
  expect(app.get('[name="street"]').element.readOnly).toBe(true);
  mockDialog(app);
  await app.get(".layout-form").trigger("submit");
  await flushPromises();
  await navigate(() => app.get(".popup .button").trigger("click"));
  expect(app.get(".layout__link--active").text()).toBe("История заказов");
  expect(app.findAll(".order")).toHaveLength(1);

  expect(orderService.create).toHaveBeenCalledWith(
    expect.objectContaining({
      address: expect.objectContaining({ id: 1 }),
      userId: "test",
    }),
  );
  expect(app.get(".order__sum").text()).toContain("832 ₽");
  expect(app.get(".order").find(".order__additional").exists()).toBe(false);

  await navigate(() =>
    app.findAll(".order__button button")[1].trigger("click"),
  );

  expect(cart.total).toBe(832);
  expect(app.get('[name="street"]').element.value).toBe("Садовая");
  expect(app.get('[name="street"]').element.readOnly).toBe(true);
  expect(app.findAll(".additional-list__item")).toHaveLength(3);
  await router.push("/user/orders");
  await app.get(".order__button button").trigger("click");
  await flushPromises();
  expect(app.findAll(".order")).toHaveLength(0);
  await navigate(() => app.get(".header__logout").trigger("click"));
  expect(profile.user).toBeNull();
  expect(cart.address).toBeNull();
  app.unmount();
});
