import { withCatalog } from "@/stores/__tests__/fixture";

import { mount } from "@vue/test-utils";
import { expect, it, vi } from "vitest";
import HomeView from "../HomeView.vue";
import { routerKey } from "vue-router";

function mountHome(push = vi.fn()) {
  return mount(HomeView, {
    global: { plugins: [withCatalog()], provide: { [routerKey]: { push } } },
  });
}

it("пересчитывает стоимость всей пиццы и сохраняет основу при смене размера", async () => {
  const view = mountHome();
  const total = () => view.get(".content__result p").text();
  expect(total()).toBe("Итого: 700 ₽");
  expect(view.find(".pizza__filling").exists()).toBe(false);
  await view.get(".dough__input--large input").setValue();
  await view.get('input[name="sauce"][value="2"]').setValue();
  await view.get(".diameter__input--small input").setValue();
  expect(view.get(".pizza").classes()).toContain(
    "pizza--foundation--big-creamy",
  );
  expect(total()).toBe("Итого: 350 ₽");
  await view.get(".ingredients__item .counter__button--plus").trigger("click");
  await view
    .findAll(".ingredients__item .counter__button--plus")[1]
    .trigger("click");
  expect(total()).toBe("Итого: 425 ₽");
  await view.get(".diameter__input--big input").setValue();
  expect(total()).toBe("Итого: 1275 ₽");
  expect(view.get(".pizza").classes()).toContain(
    "pizza--foundation--big-creamy",
  );
});

it("объединяет перенос и кнопку, соблюдает лимит и убирает слой при нуле", async () => {
  const view = mountHome();
  const item = view.get(".ingredients__item");
  const data = new Map();
  const dataTransfer = {
    setData: data.set.bind(data),
    getData: data.get.bind(data),
  };
  const drop = () => view.get(".pizza").trigger("drop", { dataTransfer });
  const quantity = () => item.get(".counter__input").element.value;
  const layer = () => view.get(".pizza__filling--mushrooms").classes();
  await item.get(".filling").trigger("dragstart", { dataTransfer });
  await drop();
  expect(quantity()).toBe("1");
  await item.get(".counter__button--plus").trigger("click");
  expect(layer()).toContain("pizza__filling--second");
  await drop();
  await drop();
  expect(quantity()).toBe("3");
  expect(layer()).toContain("pizza__filling--third");
  expect(layer()).not.toContain("pizza__filling--second");
  expect(view.get(".content__result p").text()).toBe("Итого: 898 ₽");
  expect(item.get(".filling").attributes("draggable")).toBe("false");
  const minus = item.get(".counter__button--minus");
  await minus.trigger("click");
  expect(layer()).toContain("pizza__filling--second");
  await minus.trigger("click");
  expect(layer()).not.toContain("pizza__filling--second");
  await minus.trigger("click");
  expect(view.find(".pizza__filling").exists()).toBe(false);
  expect(minus.element.disabled).toBe(true);
  await view
    .get(".pizza")
    .trigger("drop", { dataTransfer: { getData: () => "999" } });
  expect(view.get(".content__result p").text()).toBe("Итого: 700 ₽");
});

it("разрешает готовить только после ввода названия", async () => {
  const view = mountHome();
  const field = view.get('[name="pizza_name"]');
  const button = view.get(".content__result button").element;
  expect(button.disabled).toBe(true);
  await field.setValue("Грибная");
  expect(button.disabled).toBe(false);
  await field.setValue("  ");
  expect(button.disabled).toBe(true);
});
it("открывает корзину только после успешного сохранения", async () => {
  const push = vi.fn();
  const view = mountHome(push);
  await view.get("form").trigger("submit");
  expect(push).not.toHaveBeenCalled();
  await view.get('[name="pizza_name"]').setValue("Грибная");
  await view.get("form").trigger("submit");
  expect(push).toHaveBeenCalledOnce();
  expect(push).toHaveBeenCalledWith("/cart");
  view.unmount();
});
