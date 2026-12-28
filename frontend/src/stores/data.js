import { defineStore } from "pinia";
import { catalog } from "./catalog";
import {
  doughService,
  sizeService,
  sauceService,
  ingredientService,
  miscService,
} from "@/services/resources";

export const useDataStore = defineStore("data", {
  state: () => ({
    doughs: [],
    sizes: [],
    sauces: [],
    ingredients: [],
    misc: [],
    aliases: {},
    ready: false,
    loading: false,
    error: "",
  }),
  actions: {
    async load() {
      if (this.loading || this.ready) return;
      this.loading = true;
      this.error = "";
      try {
        const lists = await Promise.all([
          doughService.query(),
          sizeService.query(),
          sauceService.query(),
          ingredientService.query(),
          miscService.query(),
        ]);
        this.$patch({ ...catalog(...lists), ready: true });
      } catch {
        this.error = "Не удалось загрузить каталог. Проверьте подключение.";
      } finally {
        this.loading = false;
      }
    },
  },
});
