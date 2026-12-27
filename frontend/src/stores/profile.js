import { defineStore } from "pinia";

import { historyEntry } from "./pricing";

export const useProfileStore = defineStore("profile", {
  state: () => ({ user: null, addresses: [], orders: [] }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user),
    history: (state) => state.orders.map(historyEntry),
  },
});
