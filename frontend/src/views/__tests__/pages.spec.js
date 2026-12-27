import { mount } from "@vue/test-utils";
import { it, expect } from "vitest";
import { createRouter, createMemoryHistory } from "vue-router";
import { routes } from "@/router";
import App from "@/App.vue";

async function openPage(path) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push(path);
  const app = mount(App, { global: { plugins: [router] } });
  return { app, router };
}
it("пересчитывает товары, показывает адрес и возвращает пустую корзину", async () => {
  const { app } = await openPage("/cart");
  expect(app.findAll(".cart-list__item")).toHaveLength(2);
  expect(app.findAll(".additional-list__item")).toHaveLength(3);
  expect(app.find(".cart-form__address").exists()).toBe(false);
  await app.get("select").setValue("2");
  expect(app.get('[name="street"]').element.readOnly).toBe(false);
  await app.get("select").setValue("3");
  expect(app.get('[name="street"]').element.readOnly).toBe(true);
  expect(app.get('[name="street"]').element.value).toBe("Невский пр.");
  await app.get(".cart-list__counter .counter__button--plus").trigger("click");
  expect(app.get(".footer__price").text()).toContain("3412");
  expect(app.get(".header__cart").text()).toContain("3412");
  expect(app.get(".header__cart a").attributes("aria-label")).toBe(
    "Корзина, 3412 ₽",
  );
  for (let i = 0; i < 4; i++)
    await app
      .get(".cart-list__counter .counter__button--minus")
      .trigger("click");
  for (const button of app.findAll(
    ".additional-list__counter .counter__button--minus",
  )) {
    await button.trigger("click");
    await button.trigger("click");
  }
  expect(app.get(".cart__empty").text()).toContain("нет ни одного товара");
  expect(app.get(".header__cart").text()).toContain("0 ₽");
  expect(app.get(".header__cart a").attributes("aria-label")).toBe(
    "Корзина, 0 ₽",
  );
  app.unmount();
});

it("показывает поля входа, профиль и историю с активной ссылкой", async () => {
  const { app, router } = await openPage("/login");
  expect(app.get('[name="email"]').attributes("type")).toBe("email");
  expect(app.get('[name="pass"]').attributes("type")).toBe("password");
  await router.push("/profile");
  expect(app.get(".layout__link--active").text()).toBe("Мои данные");

  expect(app.get(".user__name").text()).toContain("Василий");
  expect(app.get(".header__profile").attributes("aria-label")).toBe(
    "Василий Ложкин",
  );
  expect(app.get(".header__profile img").attributes("alt")).toBe("");

  expect(app.get(".user__phone a").attributes("href")).toBe("tel:+79999999999");
  await router.push("/user/orders");
  expect(app.get(".layout__link--active").text()).toBe("История заказов");
  expect(app.findAll(".order")).toHaveLength(2);
  expect(app.findAll(".order__sum").map((item) => item.text())).toEqual([
    "Сумма заказа: 2602 ₽",
    "Сумма заказа: 1820 ₽",
  ]);
  app.unmount();
});
