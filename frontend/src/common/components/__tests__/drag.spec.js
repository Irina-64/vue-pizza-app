import { mount } from "@vue/test-utils";
import { expect, it, vi } from "vitest";
import AppDrag from "../AppDrag.vue";
import AppDrop from "../AppDrop.vue";

it("передаёт идентификатор через dragstart и drop", async () => {
  const source = mount(AppDrag, {
    props: { payload: 5 },
    slots: { default: "Ананас" },
  });
  const target = mount(AppDrop, { slots: { default: "Пицца" } });
  const data = new Map();
  const dataTransfer = {
    setData: data.set.bind(data),
    getData: data.get.bind(data),
  };
  expect(source.text()).toBe("Ананас");
  expect(target.text()).toBe("Пицца");
  await source.trigger("dragstart", { dataTransfer });
  await target.trigger("drop", { dataTransfer });
  expect(target.emitted("drop")).toEqual([[5]]);
});

it("не передаёт данные при запрете переноса", async () => {
  const source = mount(AppDrag, { props: { payload: 1, disabled: true } });
  const dataTransfer = { setData: vi.fn() };
  expect(source.attributes("draggable")).toBe("false");
  await source.trigger("dragstart", { dataTransfer });
  expect(dataTransfer.setData).not.toHaveBeenCalled();
});

it("игнорирует пустые, повреждённые и неподходящие данные", async () => {
  const target = mount(AppDrop);
  for (const data of ["", "{", "null", "{}"]) {
    await target.trigger("drop", { dataTransfer: { getData: () => data } });
  }
  expect(target.emitted("drop")).toBeUndefined();
});
