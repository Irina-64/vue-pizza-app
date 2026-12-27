import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { captureOrder, historyEntry } from "./pricing";
import { newAddress } from "./order";

export const useProfileStore = defineStore("profile", {
  state: () => ({ draft: null, user: null, addresses: [], orders: [] }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user),
    history: (state) => state.orders.map(historyEntry),
  },
  actions: {
    startDemo(user, addresses, orders) {
      this.$reset();
      this.user = { ...user };
      this.addresses = addresses.map((address) => ({ ...address }));
      const data = useDataStore();
      this.orders = orders.map((order) =>
        captureOrder({ ...order, userId: user.id }, data),
      );
    },
    editAddress(address) {
      this.draft = address ? { ...address } : newAddress();
    },
    saveAddress() {
      const draft = this.draft;
      if (
        !this.user ||
        !draft?.name.trim() ||
        !draft.street.trim() ||
        !draft.building.trim()
      )
        return;
      if (draft.id) {
        const current = this.addresses.find((item) => item.id === draft.id);
        if (current) Object.assign(current, draft);
      } else {
        this.addresses.push({
          ...draft,
          userId: this.user.id,
          id: Math.max(0, ...this.addresses.map((item) => item.id)) + 1,
        });
      }
      this.draft = null;
    },
    removeAddress(id) {
      this.addresses = this.addresses.filter((item) => item.id !== id);
      this.draft = null;
    },
    recordOrder(order) {
      if (!this.user) return;
      const id = Math.max(0, ...this.orders.map((item) => item.id)) + 1;
      this.orders.unshift(
        captureOrder({ ...order, id, userId: this.user.id }, useDataStore()),
      );
    },
    removeOrder(id) {
      this.orders = this.orders.filter((order) => order.id !== id);
    },
  },
});
