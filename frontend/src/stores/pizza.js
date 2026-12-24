import { defineStore } from "pinia";

export const usePizzaStore = defineStore("pizza", {
  state: () => ({
    editingId: null,
    name: "",
    doughId: 1,
    sizeId: 2,
    sauceId: 1,
    ingredients: [],
  }),
});
