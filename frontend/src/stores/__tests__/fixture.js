import { createPinia } from "pinia";
import { useDataStore } from "../data";
import { catalog } from "../catalog";
import dough from "@/mocks/dough.json";
import sizes from "@/mocks/sizes.json";
import sauces from "@/mocks/sauces.json";
import ingredients from "@/mocks/ingredients.json";
import misc from "@/mocks/misc.json";

export function withCatalog() {
  const pinia = createPinia();
  useDataStore(pinia).$patch({
    ...catalog(dough, sizes, sauces, ingredients, misc),
    ready: true,
  });
  return pinia;
}
