import { createPinia } from "pinia";
import { expect, it } from "vitest";
import { usePizzaStore } from "../pizza";
import { useCartStore } from "../cart";
import { useProfileStore } from "../profile";

function setup() {
  const pinia = createPinia();
  return {
    cart: useCartStore(pinia),
    pizza: usePizzaStore(pinia),
    profile: useProfileStore(pinia),
  };
}

it("ограничивает порции и исключает неизвестные ингредиенты", () => {
  const { pizza } = setup();
  pizza.changeIngredient(999, 1);
  pizza.changeIngredient(1, -1);
  expect(pizza.ingredients).toEqual([]);
  for (let i = 0; i < 4; i++) pizza.changeIngredient(1, 1);
  expect(pizza.ingredients).toEqual([{ ingredientId: 1, quantity: 3 }]);
  pizza.changeIngredient(1, -3);
  expect(pizza.ingredients).toEqual([]);
});

it("редактирует копию рецепта, сохраняя количество и вторую позицию", () => {
  const { pizza, cart } = setup();
  expect(cart.savePizza()).toBe(false);
  pizza.name = "Первая";
  pizza.changeIngredient(1, 1);
  cart.savePizza();
  cart.setPizzaQuantity(1, 2);
  pizza.name = "Вторая";
  cart.savePizza();
  pizza.edit(cart.pizzas[0]);
  pizza.changeIngredient(1, 1);
  expect(cart.pizzas[0].ingredients[0].quantity).toBe(1);
  cart.savePizza();
  expect(cart.pizzas).toHaveLength(2);
  expect(cart.pizzas[0]).toMatchObject({
    name: "Первая",
    quantity: 2,
    ingredients: [{ ingredientId: 1, quantity: 2 }],
  });
  expect(cart.pizzas[1].name).toBe("Вторая");
  expect(pizza.name).toBe("");
  cart.setPizzaQuantity(1, -1);
  cart.setPizzaQuantity(2, 0);
  cart.setMiscQuantity(1, 1);
  expect(cart.total).toBe(1720);
  cart.setMiscQuantity(1, 0);
  cart.setMiscQuantity(999, 1);
  cart.setPizzaQuantity(1, 0);
  expect(cart.total).toBe(0);
  expect(cart.misc).toEqual([]);
});

it("хранит отдельную копию заказа только в профиле и позволяет повторить его", () => {
  const { pizza, cart, profile } = setup();
  pizza.name = "Тест";
  cart.savePizza();
  cart.setMiscQuantity(1, 2);
  cart.selectDelivery("new");
  cart.address.street = "Тестовая";
  profile.recordOrder(cart.snapshot(cart.address));
  expect(profile.orders).toHaveLength(0);
  profile.startDemo({ id: "demo" }, [], []);
  profile.recordOrder(cart.snapshot(cart.address));
  cart.$reset();
  cart.repeat(profile.orders[0]);
  cart.setMiscQuantity(1, 1);
  cart.address.street = "Другая";
  expect(profile.history[0].total).toBe(812);
  expect(profile.orders[0].address.street).toBe("Тестовая");
  expect(cart.total).toBe(756);
  profile.removeOrder(1);
  expect(profile.orders).toEqual([]);
});

it("изменяет адрес после сохранения и позволяет удалить его", () => {
  const { profile } = setup();
  profile.startDemo({ id: "demo" }, [], []);
  profile.editAddress();
  profile.saveAddress();
  expect(profile.addresses).toHaveLength(0);
  Object.assign(profile.draft, { name: "Дом", street: "Улица", building: "1" });
  profile.saveAddress();
  profile.editAddress(profile.addresses[0]);
  profile.draft.building = "2";
  expect(profile.addresses[0].building).toBe("1");
  profile.saveAddress();
  expect(profile.addresses[0].building).toBe("2");
  profile.removeAddress(1);
  expect(profile.addresses).toEqual([]);
});
