import { createPinia } from "pinia";
import { expect, it } from "vitest";
import { useDataStore } from "../data";
import { usePizzaStore } from "../pizza";
import { useCartStore } from "../cart";
import { useProfileStore } from "../profile";

it("начинает с пустой корзины, гостя и пиццы среднего размера", () => {
  const pinia = createPinia();
  const data = useDataStore(pinia);
  const pizza = usePizzaStore(pinia);
  expect(data.sizes.find((item) => item.id === pizza.sizeId).value).toBe(
    "normal",
  );
  expect(data.doughs.find((item) => item.id === pizza.doughId).value).toBe(
    "light",
  );
  expect(data.sauces.find((item) => item.id === pizza.sauceId).value).toBe(
    "tomato",
  );
  expect(pizza.ingredients).toEqual([]);
  expect(useProfileStore(pinia).$state).toMatchObject({
    user: null,
    addresses: [],
    orders: [],
  });
  expect(useCartStore(pinia).$state).toMatchObject({
    pizzas: [],
    misc: [],
    address: null,
    phone: "",
  });
});
it("не разделяет вложенные данные между приложениями и восстанавливает каталог", () => {
  const first = useDataStore(createPinia());
  const other = useDataStore(createPinia());
  first.ingredients[0].price = 0;
  expect(other.ingredients[0].price).toBeGreaterThan(0);
  first.$reset();
  expect(first.ingredients).toEqual(other.ingredients);
});
