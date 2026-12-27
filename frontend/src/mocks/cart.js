import { computed, ref } from "vue";
import misc from "./misc.json";

// Демонстрационные данные из cart.html до подключения хранилища.
export const pizzas = ref([
  {
    id: 1,
    name: "Капричоза",
    quantity: 1,
    price: 782,
    filling: "грибы, лук, ветчина, пармезан, ананас",
  },
  {
    id: 2,
    name: "Любимая пицца",
    quantity: 2,
    price: 782,
    filling: "грибы, лук, ветчина, пармезан, ананас, бекон, блю чиз",
  },
]);
export const extras = ref(misc.map((item) => ({ ...item, quantity: 2 })));
export const total = computed(() =>
  [...pizzas.value, ...extras.value].reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  ),
);

export function updatePizza(pizza, quantity) {
  if (quantity === 0) {
    pizzas.value = pizzas.value.filter((item) => item.id !== pizza.id);
  } else {
    pizza.quantity = quantity;
  }
}
