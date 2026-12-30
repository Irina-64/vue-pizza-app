import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { describeOrder } from "./pricing";

export const useCartStore = defineStore("cart", {
  state: () => ({
    pizzas: [],
    misc: [],
    nextId: 1,
    phone: "",
    addressId: null,
    address: null,
  }),
  getters: {
    summary: (state) => describeOrder(state, useDataStore()),
    total() {
      return this.summary?.total || 0;
    },
  },
});
