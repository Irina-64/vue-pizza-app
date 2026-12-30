import { createPinia } from "pinia";
import { useCartStore } from "../cart";
import { expect, it, vi } from "vitest";
import * as pricing from "../pricing";

it("возвращает ноль, если сводка или сумма ещё не получены", () => {
  const summary = vi.spyOn(pricing, "describeOrder");
  try {
    for (const result of [undefined, {}, { total: NaN }]) {
      summary.mockReturnValueOnce(result);
      expect(useCartStore(createPinia()).total).toBe(0);
    }
  } finally {
    summary.mockRestore();
  }
});
