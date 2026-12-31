import { expect, it } from "vitest";
import { describePizza } from "../pricing";

const catalog = {
  doughs: [
    { id: 1, price: 300 },
    { id: 2, price: 340 },
  ],
  sauces: [
    { id: 1, price: 50 },
    { id: 2, price: 60 },
  ],
  sizes: [
    { id: 1, multiplier: 1 },
    { id: 2, multiplier: 2 },
    { id: 3, multiplier: 3 },
  ],
  ingredients: [
    { id: 1, price: 33 },
    { id: 3, price: 42 },
  ],
};

const recipe = {
  doughId: 1,
  sauceId: 1,
  ingredients: [
    { ingredientId: 3, quantity: 2 },
    { ingredientId: 1, quantity: 1 },
  ],
};

it.each([
  [1, 467],
  [2, 934],
  [3, 1401],
])("учитывает каждую порцию до умножения на размер %i", (sizeId, expected) => {
  const { price } = describePizza({ ...recipe, sizeId }, catalog);
  expect(price).toBe(expected);
});

it("выбирает тесто и соус по ID даже без начинки", () => {
  const pizza = { doughId: 2, sauceId: 2, sizeId: 2, ingredients: [] };
  expect(describePizza(pizza, catalog).price).toBe(800);
});
