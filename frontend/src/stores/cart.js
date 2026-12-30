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
