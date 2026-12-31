import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import AppCounter from "../AppCounter.vue";

it("учитывает границы, не изменяя исходное значение", async () => {
  const counter = mount(AppCounter, {
    props: { label: "пицц", modelValue: 1, min: 1, max: 2 },
  });
  const [minus, plus] = counter.findAll("button");
  expect(minus.element.disabled).toBe(true);
  await plus.trigger("click");
  expect(counter.get("input").element.value).toBe("1");
  await counter.setProps({ modelValue: 2 });
  expect(plus.element.disabled).toBe(true);
  await minus.trigger("click");
  expect(counter.emitted("update:modelValue")).toEqual([[2], [1]]);
});

it("без заданного максимума позволяет добавить четвёртую пиццу", async () => {
  const counter = mount(AppCounter, {
    props: { label: "пицц", modelValue: 3, orange: true },
  });
  await counter.get(".counter__button--orange").trigger("click");
  expect(counter.emitted("update:modelValue")).toEqual([[4]]);
});

it("обновляет доступные имена при изменении подписи счётчика", async () => {
  const counter = mount(AppCounter, {
    props: { label: "пицц", modelValue: 1 },
  });
  expect(counter.get("input").attributes("aria-label")).toBe("Количество пицц");
  await counter.setProps({ label: "соусов" });
  expect(counter.get("input").attributes("aria-label")).toBe(
    "Количество соусов",
  );
  expect(
    counter.findAll("button").map((button) => button.attributes("aria-label")),
  ).toEqual(["Уменьшить количество соусов", "Увеличить количество соусов"]);
});

it.each([
  [0, "minus"],
  [3, "plus"],
])(
  "при значении %i блокирует кнопку %s и не отправляет событие",
  async (modelValue, action) => {
    const counter = mount(AppCounter, {
      props: { label: "порций", modelValue, max: 3 },
    });
    const button = counter.get(".counter__button--" + action);
    expect(button.element.disabled).toBe(true);
    await button.trigger("click");
    expect(counter.emitted("update:modelValue")).toBeUndefined();
    counter.unmount();
  },
);

it("сообщает родителю о снятии последней порции числом 0", async () => {
  const counter = mount(AppCounter, {
    props: { label: "порций", modelValue: 1 },
  });
  await counter.get(".counter__button--minus").trigger("click");
  expect(counter.emitted("update:modelValue")).toEqual([[0]]);
  counter.unmount();
});
