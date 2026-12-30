import { addressService, orderService } from "@/services/resources";
import { vi, afterEach } from "vitest";
import { captureOrder } from "../pricing";
afterEach(() => vi.restoreAllMocks());
import { withCatalog } from "@/stores/__tests__/fixture";
import { useDataStore } from "../data";

import { expect, it } from "vitest";
import { usePizzaStore } from "../pizza";
import { useCartStore } from "../cart";
import { useProfileStore } from "../profile";

function setup() {
  const pinia = withCatalog();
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

it("хранит отдельную копию заказа только в профиле и позволяет повторить его", async () => {
  const { pizza, cart, profile } = setup();
  pizza.name = "Тест";
  cart.savePizza();
  cart.setMiscQuantity(1, 2);
  cart.selectDelivery("new");
  cart.address.street = "Тестовая";
  profile.recordOrder({
    ...cart.snapshot(cart.address),
    id: 1,
    userId: "demo",
  });
  expect(profile.orders).toHaveLength(0);
  profile.user = { id: "demo" };
  profile.recordOrder({
    ...cart.snapshot(cart.address),
    id: 1,
    userId: "demo",
  });
  cart.$reset();
  cart.repeat(profile.orders[0]);
  cart.setMiscQuantity(1, 1);
  cart.address.street = "Другая";
  expect(profile.history[0].total).toBe(812);
  expect(profile.orders[0].address.street).toBe("Тестовая");
  expect(cart.total).toBe(756);
  vi.spyOn(orderService, "delete").mockResolvedValue();
  await profile.removeOrder(1);
  expect(orderService.delete).toHaveBeenCalledWith(1);
  expect(profile.orders).toEqual([]);
});

it("изменяет адрес после сохранения и позволяет удалить его", async () => {
  vi.spyOn(addressService, "create").mockImplementation(async (data) => ({
    ...data,
    id: 1,
  }));
  vi.spyOn(addressService, "update").mockResolvedValue();
  vi.spyOn(addressService, "delete").mockResolvedValue();
  const { profile } = setup();
  profile.user = { id: "demo" };
  profile.editAddress();
  await profile.saveAddress();
  expect(profile.addresses).toHaveLength(0);
  Object.assign(profile.draft, { name: "Дом", street: "Улица", building: "1" });
  await profile.saveAddress();
  profile.editAddress(profile.addresses[0]);
  profile.draft.building = "2";
  expect(profile.addresses[0].building).toBe("1");
  await profile.saveAddress();
  expect(profile.addresses[0].building).toBe("2");
  await profile.removeAddress(1);
  expect(addressService.update).toHaveBeenCalledWith(
    1,
    expect.objectContaining({ building: "2" }),
  );
  expect(addressService.delete).toHaveBeenCalledWith(1);
  expect(profile.addresses).toEqual([]);
});
function savedOrder() {
  const { pizza, cart, profile } = setup();
  const addr = {
    id: 1,
    userId: "demo",
    name: "Дом",
    street: "Садовая",
    building: "3",
    flat: "4",
    comment: "Вход со двора",
  };
  profile.user = { id: "demo" };
  profile.addresses = [addr];
  pizza.name = "Пицца";
  cart.savePizza();
  cart.selectDelivery(1);
  profile.recordOrder({
    ...cart.snapshot(profile.addresses[0]),
    id: 1,
    userId: "demo",
  });
  cart.$reset();
  return { cart, profile, order: profile.orders[0] };
}
it("повторяет заказ по сохранённому адресу и пересчитывает только корзину", () => {
  const { cart, profile, order } = savedOrder();
  useDataStore().doughs[0].price += 10;
  cart.repeat(order);
  expect(cart.addressId).toBe(1);
  expect(cart.address).toBeNull();
  expect(cart.total).toBe(720);
  expect(profile.history[0].total).toBe(700);
});
it.each(["изменён", "удалён"])(
  "восстанавливает редактируемую копию, если адрес %s",
  (state) => {
    const { cart, profile, order } = savedOrder();
    if (state === "удалён") profile.addresses = [];
    else profile.addresses[0].building = "5";
    cart.repeat(order);
    expect(cart.addressId).toBeNull();
    expect(cart.address).toEqual({
      name: "Дом",
      street: "Садовая",
      building: "3",
      flat: "4",
      comment: "Вход со двора",
    });
    cart.address.street = "Другая";
    expect(order.address.street).toBe("Садовая");
  },
);
it("восстанавливает самовывоз вместо ранее выбранной доставки", () => {
  const { cart, order } = savedOrder();
  cart.selectDelivery("new");
  cart.repeat({ ...order, address: null, addressId: null });
  expect(cart.addressId).toBeNull();
  expect(cart.address).toBeNull();
});
it("сохраняет цены при загрузке истории и повторяет заказ по новым ценам", () => {
  const { profile, cart, order } = savedOrder();
  const price = profile.history[0].total;
  useDataStore().sauces[0].price += 15;
  profile.orders = [captureOrder(order, useDataStore())];
  cart.repeat(profile.history[0]);
  expect(profile.history[0].total).toBe(price);
  expect(cart.total).toBe(price + 30);
});
it("сохраняет разные ключи двух одинаковых пицц после изменения порядка", () => {
  const { cart, profile, order } = savedOrder();
  cart.repeat(order);
  cart.repeat(order);
  profile.recordOrder({ ...cart.snapshot(null), id: 2, userId: "demo" });
  const ids = profile.history[0].pizzas.map((item) => item.id);
  expect(new Set(ids).size).toBe(2);
  profile.orders[0].pizzas.reverse();
  expect(profile.history[0].pizzas.map((item) => item.id)).toEqual(
    ids.reverse(),
  );
});
