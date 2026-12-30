import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { captureOrder, historyEntry } from "./pricing";
import { newAddress } from "./order";
import { fromServer } from "./catalog";
import { addressService, orderService } from "@/services/resources";
import { imageUrl } from "@/services/images";

export const useProfileStore = defineStore("profile", {
  state: () => ({
    draft: null,
    user: null,
    addresses: [],
    orders: [],
    loading: false,
    loaded: false,
    saving: false,
    error: "",
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.user),
    avatar: (state) => imageUrl(state.user?.avatar),
    history: (state) => state.orders.map(historyEntry),
    busy: (state) => state.saving || state.loading,
  },
  actions: {
    async load() {
      const user = this.user;
      if (!user || this.busy || this.loaded) return;
      this.loading = true;
      this.error = "";
      try {
        const [addresses, orders] = await Promise.all([
          addressService.query(),
          orderService.query(),
        ]);
        if (this.user !== user) return;
        const own = (item) => item.userId === user.id;
        const data = useDataStore();
        this.addresses = addresses.filter(own);
        this.orders = orders
          .filter(own)
          .sort((a, b) => b.id - a.id)
          .map((order) => captureOrder(fromServer(order, data.aliases), data));
        this.loaded = true;
      } catch {
        if (this.user === user)
          this.error = "Не удалось загрузить данные профиля.";
      } finally {
        if (this.user === user) this.loading = false;
      }
    },
    editAddress(address) {
      this.draft = address ? { ...address } : newAddress();
    },
    async saveAddress() {
      const draft = this.draft;
      if (!draft?.name.trim() || !draft.street.trim() || !draft.building.trim())
        return false;
      return this.change(async (user) => {
        const data = { ...draft, userId: user.id };
        if (data.id) {
          await addressService.update(data.id, data);
          if (this.user === user)
            this.addresses = this.addresses.map((item) =>
              item.id === data.id ? data : item,
            );
        } else {
          const created = await addressService.create(data);
          if (this.user === user) this.addresses.push(created);
        }
        if (this.user === user) this.draft = null;
      });
    },
    async removeAddress(id) {
      return this.change(async (user) => {
        await addressService.delete(id);
        if (this.user !== user) return;
        this.addresses = this.addresses.filter((item) => item.id !== id);
        this.draft = null;
      });
    },
    recordOrder(order) {
      if (!this.user || order.userId !== this.user.id) return;
      this.orders.unshift(captureOrder(order, useDataStore()));
    },
    async removeOrder(id) {
      return this.change(async (user) => {
        await orderService.delete(id);
        if (this.user === user)
          this.orders = this.orders.filter((order) => order.id !== id);
      });
    },
    async change(operation) {
      const user = this.user;
      if (!user || this.busy) return false;
      this.saving = true;
      this.error = "";
      try {
        await operation(user);
        return this.user === user;
      } catch {
        if (this.user === user)
          this.error = "Изменения не сохранены. Повторите попытку.";
        return false;
      } finally {
        if (this.user === user) this.saving = false;
      }
    },
  },
});
