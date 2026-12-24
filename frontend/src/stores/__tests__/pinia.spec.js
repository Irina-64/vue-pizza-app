import { createPinia } from "pinia";
import { expect, it } from "vitest";
import { useDataStore } from "../data";
import { usePizzaStore } from "../pizza";
import { useCartStore } from "../cart";
import { useProfileStore } from "../profile";

it("разделяет хранилища и возвращает один экземпляр каждого внутри приложения", () => {
  const pinia = createPinia();
  const stores = [useDataStore, usePizzaStore, useCartStore, useProfileStore];
  const ids = stores.map((useStore) => useStore(pinia).$id);
  expect(new Set(ids).size).toBe(stores.length);
  for (const useStore of stores) expect(useStore(pinia)).toBe(useStore(pinia));
});
