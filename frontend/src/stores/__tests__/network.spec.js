import { afterEach, it, expect, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { http } from "@/services/http";
import { useProfileStore } from "../profile";
import { useDataStore } from "../data";
import { usePizzaStore } from "../pizza";
import { useCartStore } from "../cart";
import { withCatalog } from "./fixture";
import { orderService, addressService } from "@/services/resources";

afterEach(() => vi.restoreAllMocks());

it("загружает меню один раз, устраняет дубли и восстанавливает id заказа", async () => {
  setActivePinia(createPinia());
  const responses = {
    "/dough": [{ id: 7, name: "Тонкое", price: 300 }],
    "/sizes": [
      { id: 2, name: "45 см", multiplier: 3 },
      { id: 3, name: "32 см", multiplier: 2 },
      { id: 5, name: "32 см", multiplier: 2 },
    ],
    "/ingredients": [
      {
        id: 2,
        name: "Грибы",
        price: 33,
        image: "/public/img/filling/mushrooms.svg",
      },
      {
        id: 16,
        name: "Грибы",
        price: 33,
        image: "/public/img/filling/mushrooms.svg",
      },
    ],
    "/sauces": [{ id: 4, name: "Томатный", price: 50 }],
    "/misc": [
      { id: 11, name: "Напиток", price: 56, image: "/public/img/cola.svg" },
    ],
  };
  const request = vi
    .spyOn(http, "request")
    .mockImplementation(async (method, url) => responses[url]);
  const data = useDataStore();
  await Promise.all([data.load(), data.load()]);
  await data.load();
  expect(request).toHaveBeenCalledTimes(5);
  expect(data.ingredients).toHaveLength(1);
  expect(data.ingredients[0].image).toBe(
    "/api/public/img/filling/mushrooms.svg",
  );
  const pizza = usePizzaStore();
  expect(pizza.sizeId).toBe(3);
  expect(pizza.price).toBe(700);
  const profile = useProfileStore();
  profile.user = { id: "me" };
  vi.spyOn(addressService, "query").mockResolvedValue([
    { id: 1, userId: "other" },
  ]);
  vi.spyOn(orderService, "query").mockResolvedValue([
    { id: 4, userId: "other" },
    {
      id: 7,
      userId: "me",
      orderPizzas: [
        {
          id: 8,
          name: "Домашняя",
          sizeId: 5,
          doughId: 7,
          sauceId: 4,
          quantity: 1,
          ingredients: [{ ingredientId: 16, quantity: 2 }],
        },
      ],
      orderMisc: [{ miscId: 11, quantity: 1 }],
    },
  ]);
  await profile.load();
  expect(profile.addresses).toEqual([]);
  expect(profile.history).toHaveLength(1);
  expect(profile.history[0].total).toBe(888);
  const cart = useCartStore();
  cart.repeat(profile.history[0]);
  expect(cart.total).toBe(888);
  expect(cart.pizzas[0].ingredients[0].ingredientId).toBe(2);
});
it("не показывает частично загруженный каталог", async () => {
  setActivePinia(createPinia());
  const data = useDataStore();
  vi.spyOn(http, "request").mockRejectedValue(new Error());
  await data.load();
  expect(data.error).toBeTruthy();
  expect(data.ready).toBe(false);
  expect(data.loading).toBe(false);
});
it("сохраняет корзину при ошибке и блокирует повторную отправку", async () => {
  setActivePinia(withCatalog());
  const cart = useCartStore();
  useProfileStore().user = { id: "me" };
  cart.setMiscQuantity(1, 1);
  cart.phone = "123";
  const send = vi
    .spyOn(orderService, "create")
    .mockRejectedValueOnce(new Error())
    .mockResolvedValue({ id: 9 });
  expect(await Promise.all([cart.checkout(null), cart.checkout(null)])).toEqual(
    [false, false],
  );
  expect(send).toHaveBeenCalledOnce();
  expect(cart.total).toBe(56);
  expect(cart.error).toBeTruthy();
  expect(await cart.checkout(null)).toBe(true);
  expect(useProfileStore().orders).toHaveLength(1);
  expect(send).toHaveBeenCalledWith(
    expect.objectContaining({ userId: "me", address: null }),
  );
});
it("при отказе API оставляет адрес и черновик на месте", async () => {
  setActivePinia(withCatalog());
  const profile = useProfileStore();
  profile.user = { id: "me" };
  profile.addresses = [{ id: 1, street: "Улица", building: "1", name: "Дом" }];
  profile.editAddress(profile.addresses[0]);
  profile.draft.building = "2";
  vi.spyOn(addressService, "update").mockRejectedValue(new Error());
  expect(await profile.saveAddress()).toBe(false);
  expect(profile.draft.building).toBe("2");
  expect(profile.addresses[0].building).toBe("1");
  expect(profile.error).toBeTruthy();
});
it("отбрасывает запоздалый ответ после выхода", async () => {
  setActivePinia(withCatalog());
  const profile = useProfileStore();
  profile.user = { id: "me" };
  vi.spyOn(addressService, "query").mockResolvedValue([
    { id: 1, userId: "me" },
  ]);
  vi.spyOn(orderService, "query").mockResolvedValue([]);
  const reading = profile.load();
  profile.$reset();
  await reading;
  expect(profile.addresses).toEqual([]);
  expect(profile.loaded).toBe(false);
});
