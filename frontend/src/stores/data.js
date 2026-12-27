import { defineStore } from "pinia";
import dough from "@/mocks/dough.json";
import sizes from "@/mocks/sizes.json";
import sauces from "@/mocks/sauces.json";
import ingredients from "@/mocks/ingredients.json";
import misc from "@/mocks/misc.json";
import doughValues from "@/common/data/doughSizes";
import sizeValues from "@/common/data/sizes";
import sauceValues from "@/common/data/sauces";
import ingredientValues from "@/common/data/ingredients";

function options(items, values) {
  return items.map((item) => ({ ...item, value: values[item.id] }));
}

export const useDataStore = defineStore("data", {
  state: () => ({
    doughs: options(dough, doughValues),
    sizes: options(sizes, sizeValues),
    sauces: options(sauces, sauceValues),
    ingredients: options(ingredients, ingredientValues),
    misc: misc.map((item) => ({ ...item })),
  }),
});
