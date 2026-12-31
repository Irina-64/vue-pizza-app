import { expect, it } from "vitest";
import { useCartStore } from "../cart";
import { usePizzaStore } from "../pizza";
import { withCatalog } from "./fixture";

it("пересчитывает заказ с двумя видами доптоваров и очищает корзину", () => {
  const pinia = withCatalog();
  const cart = useCartStore(pinia);
  const pizza = usePizzaStore(pinia);
  pizza.name = "Грибы и салями";
  pizza.sizeId = 1;
  pizza.changeIngredient(1, 1);
  pizza.changeIngredient(3, 2);
  cart.savePizza();
  const { id } = cart.pizzas[0];

  cart.setMiscQuantity(1, 1);
  cart.setMiscQuantity(2, 2);
  // Пицца за 467 ₽, напиток за 56 ₽ и два соуса по 30 ₽.
  expect(cart.total).toBe(583);
  cart.setPizzaQuantity(id, 2);
  expect(cart.total).toBe(1050);
  cart.setMiscQuantity(2, 0);
  expect(cart.total).toBe(990);
  cart.$reset();
  expect(cart.total).toBe(0);
  expect(cart.pizzas).toEqual([]);
  expect(cart.misc).toEqual([]);
});

it("отменяет редактирование удалённой пиццы и сохраняет соседнюю позицию", () => {
  const pinia = withCatalog();
  const cart = useCartStore(pinia);
  const pizza = usePizzaStore(pinia);
  pizza.name = "Первая";
  cart.savePizza();
  pizza.name = "Вторая";
  cart.savePizza();
  const [first, second] = cart.pizzas;
  pizza.edit(first);
  pizza.changeIngredient(1, 1);

  cart.setPizzaQuantity(first.id, 0);
  expect(pizza.editingId).toBeNull();
  expect(pizza.ingredients).toEqual([]);
  expect(cart.savePizza()).toBe(false);
  expect(cart.pizzas).toEqual([second]);
  expect(cart.total).toBe(700);
});
