import { defineStore } from "pinia";

export const useProfileStore = defineStore("profile", {
  state: () => ({ user: null, addresses: [], orders: [] }),
});
