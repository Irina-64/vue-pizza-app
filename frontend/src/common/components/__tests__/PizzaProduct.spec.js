import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import PizzaProduct from "../PizzaProduct.vue";

it("показывает начинку только при наличии ингредиентов и обновляет её вместе с пиццей", async () => {
  const pizza = {
    name: "Пицца",
    size: { name: "32 см" },
    dough: { value: "light" },
    sauce: { name: "Томатный" },
  };
  const card = mount(PizzaProduct, { props: { pizza } });
  expect(card.text()).not.toContain("Начинка:");
  await card.setProps({
    pizza: { ...pizza, fillings: [{ name: "Грибы", quantity: 2 }] },
  });
  expect(card.text()).toContain("Начинка: грибы × 2");
  await card.setProps({ pizza: { ...pizza, fillings: [] } });
  expect(card.text()).not.toContain("Начинка:");
  await card.setProps({ pizza: { ...pizza, fillings: null } });
  expect(card.text()).not.toContain("Начинка:");
  card.unmount();
});
