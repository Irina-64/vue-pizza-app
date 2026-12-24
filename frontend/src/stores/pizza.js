import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { describePizza } from "./pricing";

export const usePizzaStore = defineStore("pizza", {
  state: () => ({
    editingId: null,
    name: "",
    doughId: 1,
    sizeId: 2,
    sauceId: 1,
    ingredients: [],
  }),
  getters: {
    details: (state) => describePizza(state, useDataStore()),
    price() {
      return this.details.price;
    },
    canSubmit() {
      return Boolean(this.name.trim()) && this.price > 0;
    },
    ingredientItems: (state) =>
      useDataStore().ingredients.map((item) => ({
        ...item,
        quantity:
          state.ingredients.find((line) => line.ingredientId === item.id)
            ?.quantity ?? 0,
      })),
  },
});
