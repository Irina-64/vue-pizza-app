import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { describeOrder } from "./pricing";

export const useProfileStore = defineStore("profile", {
  state: () => ({ user: null, addresses: [], orders: [] }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user),
    history: (state) =>
      state.orders.map((order) => ({
        ...order,
        ...describeOrder(order, useDataStore()),
      })),
  },
});
