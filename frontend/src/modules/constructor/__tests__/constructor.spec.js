import AppCounter from "@/common/components/AppCounter.vue";
import { mount, shallowMount } from "@vue/test-utils";
import { expect, it } from "vitest";
import DoughSelector from "../DoughSelector.vue";
import DiameterSelector from "../DiameterSelector.vue";
import SauceSelector from "../SauceSelector.vue";
import IngredientsSelector from "../IngredientsSelector.vue";
import PizzaConstructor from "../PizzaConstructor.vue";

it.each([
  ["тесто", DoughSelector],
  ["диаметр", DiameterSelector],
  ["соус", SauceSelector],
])("выбор параметра %s передаёт числовой id", async (_, component) => {
  const wrapper = mount(component, {
    props: {
      items: [
        { id: 1, name: "А" },
        { id: 2, name: "Б" },
      ],
      modelValue: 1,
    },
  });
  const inputs = wrapper.findAll("input");
  expect(inputs[0].element.checked).toBe(true);
  await inputs[1].setValue();
  expect(wrapper.emitted("update:modelValue")).toEqual([[2]]);
});

const item = { id: 1, value: "mushrooms", name: "Грибы", quantity: 0 };
it("блокирует уменьшение при нуле и добавление при трёх порциях", async () => {
  const wrapper = mount(IngredientsSelector, { props: { items: [item] } });
  const [minus, plus] = wrapper.findAll("button");
  expect(minus.element.disabled).toBe(true);
  await plus.trigger("click");
  expect(wrapper.emitted("add")).toEqual([[1]]);
  await wrapper.setProps({ items: [{ ...item, quantity: 3 }] });
  expect(plus.element.disabled).toBe(true);
  expect(wrapper.get(".filling").attributes("draggable")).toBe("false");
  await minus.trigger("click");
  expect(wrapper.emitted("remove")).toEqual([[1]]);
});
it("переносит ингредиент из списка на основу и обновляет слой", async () => {
  const source = mount(IngredientsSelector, { props: { items: [item] } });
  const pizza = mount(PizzaConstructor, {
    props: { dough: "light", sauce: "tomato", fillings: [] },
  });
  const data = new Map();
  const dataTransfer = {
    setData: data.set.bind(data),
    getData: data.get.bind(data),
  };
  await source.get(".filling").trigger("dragstart", { dataTransfer });
  await pizza.get(".pizza__wrapper").trigger("drop", { dataTransfer });
  expect(pizza.emitted("add")).toEqual([[1]]);
  expect(pizza.classes()).toContain("pizza--foundation--small-tomato");
  await pizza.setProps({
    dough: "large",
    sauce: "creamy",
    fillings: [{ ...item, quantity: 2 }],
  });
  expect(pizza.classes()).toContain("pizza--foundation--big-creamy");
  const layers = pizza.findAll(".pizza__filling--mushrooms");
  expect(layers).toHaveLength(2);
  expect(layers[1].element.style.transform).toBe("rotate(45deg)");
});

it("анимирует только новую порцию и сохраняет первые две при удалении третьей", async () => {
  const pizza = mount(PizzaConstructor, {
    props: {
      dough: "light",
      sauce: "tomato",
      fillings: [{ ...item, quantity: 2 }],
    },
    global: { stubs: { "transition-group": false } },
  });
  const layers = () => pizza.findAll(".pizza__filling");
  const original = layers().map((layer) => layer.element);
  await pizza.setProps({ fillings: [{ ...item, quantity: 3 }] });
  expect(layers()).toHaveLength(3);
  expect(pizza.findAll(".portion-enter-from")).toHaveLength(1);
  expect(layers()[2].classes()).toContain("portion-enter-from");
  expect(layers()[2].element.style.transform).toBe("rotate(-45deg)");
  await pizza.setProps({ fillings: [{ ...item, quantity: 2 }] });
  expect(layers()[0].element).toBe(original[0]);
  expect(layers()[1].element).toBe(original[1]);
  pizza.unmount();
});

it("передаёт ID второй строки и игнорирует повтор текущего количества", () => {
  const selector = shallowMount(IngredientsSelector, {
    props: {
      items: [item, { id: 17, value: "onion", name: "Лук", quantity: 1 }],
    },
  });
  const counter = selector.findAllComponents(AppCounter)[1];
  expect(counter.props()).toMatchObject({ modelValue: 1, max: 3 });
  counter.vm.$emit("update:modelValue", 1);
  expect(selector.emitted("add")).toBeUndefined();
  expect(selector.emitted("remove")).toBeUndefined();

  counter.vm.$emit("update:modelValue", 2);
  expect(selector.emitted("add")).toEqual([[17]]);
  counter.vm.$emit("update:modelValue", 0);
  expect(selector.emitted("remove")).toEqual([[17]]);
  selector.unmount();
});
