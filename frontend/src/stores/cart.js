import { orderService } from "@/services/resources";
import { useProfileStore } from "./profile";
import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { describeOrder } from "./pricing";
import { usePizzaStore } from "./pizza";
import {
  changeQuantity,
  pizzaRecipe,
  newAddress,
  restoreDelivery,
} from "./order";

export const useCartStore = defineStore("cart", {
  state: () => ({
    pizzas: [],
    misc: [],
    nextId: 1,
    sending: false,
    error: "",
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
  actions: {
    savePizza() {
      const draft = usePizzaStore();
      if (!draft.canSubmit) return false;
      const recipe = pizzaRecipe(draft);
      if (draft.editingId === null) {
        this.pizzas.push({ ...recipe, id: this.nextId++, quantity: 1 });
      } else {
        const line = this.pizzas.find((item) => item.id === draft.editingId);
        if (!line) return false;
        Object.assign(line, recipe);
      }
      draft.$reset();
      return true;
    },
    setPizzaQuantity(id, quantity) {
      if (!this.pizzas.some((line) => line.id === id)) return;
      changeQuantity(this.pizzas, "id", id, quantity);
      if (quantity === 0 && usePizzaStore().editingId === id)
        usePizzaStore().$reset();
    },
    setMiscQuantity(id, quantity) {
      if (!useDataStore().misc.some((item) => item.id === id)) return;
      changeQuantity(this.misc, "miscId", id, quantity);
    },
    selectDelivery(choice) {
      this.addressId = typeof choice === "number" ? choice : null;
      this.address = choice === "new" ? newAddress() : null;
    },
    snapshot(address) {
      return {
        phone: this.phone.trim(),
        addressId: this.addressId,
        address: address ? { ...address } : null,
        pizzas: this.pizzas.map((line) => ({
          ...pizzaRecipe(line),
          quantity: line.quantity,
        })),
        misc: this.misc.map((line) => ({ ...line })),
      };
    },
    async checkout(address) {
      if (this.sending || !this.total || !this.phone.trim()) return false;
      const profile = useProfileStore();
      if (profile.busy) return false;
      const user = profile.user;
      this.error = "";
      // По ТЗ оформление гостя завершается локально.
      if (!user) return true;
      const order = this.snapshot(address);
      const payload = {
        phone: order.phone,
        pizzas: order.pizzas,
        misc: order.misc,
        address: order.address,
      };
      payload.userId = user.id;
      this.sending = true;
      try {
        const saved = await orderService.create(payload);
        if (user === profile.user) {
          const addressId = saved.addressId ?? order.addressId;
          if (addressId && order.address && !order.addressId) {
            const entry = { ...order.address, id: addressId, userId: user.id };
            entry.name =
              entry.name || [entry.street, entry.building].join(", ");
            profile.addresses.push(entry);
            order.address = entry;
          }
          profile.recordOrder({
            ...order,
            id: saved.id,
            userId: user.id,
            addressId,
          });
        }
        return true;
      } catch {
        this.error =
          "Не удалось подтвердить заказ. Проверьте историю перед повторной отправкой.";
        return false;
      } finally {
        this.sending = false;
      }
    },
    repeat(order) {
      for (const line of order.pizzas) {
        this.pizzas.push({
          ...pizzaRecipe(line),
          id: this.nextId++,
          quantity: line.quantity,
        });
      }
      for (const { miscId, quantity } of order.misc) {
        const current =
          this.misc.find((item) => item.miscId === miscId)?.quantity ?? 0;
        this.setMiscQuantity(miscId, current + quantity);
      }
      this.phone = order.phone;

      const profile = useProfileStore();
      const addresses =
        profile.user && profile.user.id === order.userId
          ? profile.addresses
          : [];
      this.$patch(restoreDelivery(order, addresses));
    },
  },
});
