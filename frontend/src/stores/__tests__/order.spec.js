import { expect, it } from "vitest";
import { changeQuantity } from "../order";

it("не создаёт нулевую позицию и не удаляет соседние товары", () => {
  const items = [{ miscId: 1, quantity: 2 }];
  changeQuantity(items, "miscId", 2, 0);
  expect(items).toEqual([{ miscId: 1, quantity: 2 }]);
  changeQuantity(items, "miscId", 2, 1);
  changeQuantity(items, "miscId", 2, 3);
  expect(items[1]).toEqual({ miscId: 2, quantity: 3 });
  changeQuantity(items, "miscId", 2, 0);
  changeQuantity(items, "miscId", 2, 0);
  expect(items).toEqual([{ miscId: 1, quantity: 2 }]);
});
