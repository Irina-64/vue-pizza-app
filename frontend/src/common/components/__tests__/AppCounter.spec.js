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
