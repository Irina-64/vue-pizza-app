import { defineStore } from "pinia";

export const useCartStore = defineStore("cart", {
  state: () => ({
    pizzas: [],
    misc: [],
    nextId: 1,
    phone: "",
    addressId: null,
    address: null,
  }),
});
