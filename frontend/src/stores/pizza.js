import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { describePizza } from "./pricing";
import { MAX_PORTIONS } from "@/modules/constructor/constants";
import { pizzaRecipe, changeQuantity } from "./order";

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
  actions: {
    changeIngredient(id, delta) {
      if (!useDataStore().ingredients.some((item) => item.id === id)) return;
      const current =
        this.ingredients.find((item) => item.ingredientId === id)?.quantity ??
        0;
      const next = current + delta;
      if (next > MAX_PORTIONS) return;
      changeQuantity(this.ingredients, "ingredientId", id, next);
    },
    edit(line) {
      this.$patch({ ...pizzaRecipe(line), editingId: line.id });
    },
  },
});
