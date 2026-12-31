import { withCatalog } from "@/stores/__tests__/fixture";
import { captureOrder } from "../pricing";

import { expect, it } from "vitest";
import { useDataStore } from "../data";
import { usePizzaStore } from "../pizza";
import { useCartStore } from "../cart";
import { useProfileStore } from "../profile";

it("пересчитывает всю основу с начинками при смене размера", () => {
  const pinia = withCatalog();
  const pizza = usePizzaStore(pinia);
  expect(pizza.price).toBe(700);
  pizza.name = "  ";
  expect(pizza.canSubmit).toBe(false);
  pizza.name = "Грибная";
  pizza.ingredients.push({ ingredientId: 1, quantity: 2 });
  expect(pizza.price).toBe(832);
  expect(pizza.canSubmit).toBe(true);
  expect(pizza.ingredientItems[0].quantity).toBe(2);
  expect(pizza.details.fillings).toHaveLength(1);
  pizza.sizeId = 1;
  expect(pizza.price).toBe(416);
  useDataStore(pinia).ingredients[0].price += 1;
  expect(pizza.price).toBe(418);
});
it("одинаково считает пиццы и товары в корзине и истории", () => {
  const pinia = withCatalog();
  const cart = useCartStore(pinia);
  const profile = useProfileStore(pinia);
  expect(cart.total).toBe(0);
  const order = {
    pizzas: [
      {
        name: "Грибная",
        doughId: 1,
        sizeId: 2,
        sauceId: 1,
        quantity: 2,
        ingredients: [{ ingredientId: 1, quantity: 2 }],
      },
    ],
    misc: [{ miscId: 1, quantity: 1 }],
  };
  cart.$patch(order);
  profile.orders.push(captureOrder(order, useDataStore(pinia)));
  expect(cart.total).toBe(1720);
  expect(profile.history[0].total).toBe(cart.total);
  expect(cart.summary.extras[1].quantity).toBe(0);

  expect(cart.misc).toHaveLength(1);
  expect(profile.history[0].extras).toHaveLength(1);
  const data = useDataStore(pinia);
  data.doughs[0].price += 10;
  data.misc[0].price += 5;
  expect(cart.total).toBe(1765);
  expect(profile.history[0].total).toBe(1720);
  expect(profile.history[0].pizzas[0].price).toBe(832);
  expect(profile.history[0].extras[0].price).toBe(56);
});

it("сопоставляет порции со всем каталогом по ID и обнуляет только удалённую начинку", () => {
  const pinia = withCatalog();
  const pizza = usePizzaStore(pinia);
  const data = useDataStore(pinia);
  pizza.ingredients = [
    { ingredientId: 3, quantity: 2 },
    { ingredientId: 1, quantity: 1 },
  ];

  const quantities = () =>
    Object.fromEntries(
      pizza.ingredientItems.map(({ id, quantity }) => [id, quantity]),
    );
  const empty = Object.fromEntries(data.ingredients.map(({ id }) => [id, 0]));
  expect(quantities()).toEqual({ ...empty, 1: 1, 3: 2 });

  pizza.changeIngredient(1, -1);
  expect(quantities()).toEqual({ ...empty, 3: 2 });
  pizza.$reset();
  expect(quantities()).toEqual(empty);
});
