import { imageUrl } from "@/services/images";

// У учебного API встречаются повторные записи с другими id.
// Показываем позицию один раз и сохраняем соответствия для старых заказов.
function options(rows, key, aliases) {
  const result = new Map();
  for (const item of rows) {
    const value = key(item);
    const image = imageUrl(item.image);
    if (!result.has(value))
      result.set(value, {
        ...item,
        image,
        value,
        icon: image ? 'url("' + image + '")' : "",
      });
    aliases[item.id] = result.get(value).id;
  }
  return [...result.values()];
}

const diameters = { 23: "small", 32: "normal", 45: "big" };
export function catalog(doughs, sizes, sauces, ingredients, misc) {
  const aliases = { dough: {}, size: {}, sauce: {}, ingredient: {}, misc: {} };
  const data = {
    doughs: options(
      doughs,
      (item) => (item.name === "Тонкое" ? "light" : "large"),
      aliases.dough,
    ),
    sizes: options(
      sizes,
      (item) => diameters[Number.parseInt(item.name, 10)],
      aliases.size,
    ).sort((a, b) => a.multiplier - b.multiplier),
    sauces: options(
      sauces,
      (item) => (item.name === "Томатный" ? "tomato" : "creamy"),
      aliases.sauce,
    ),
    ingredients: options(
      ingredients,
      (item) => item.image.split("/").pop().split(".")[0],
      aliases.ingredient,
    ),
    misc: options(misc, (item) => item.name, aliases.misc),
    aliases,
  };
  if (
    !data.doughs.length ||
    !data.sizes.length ||
    !data.sauces.length ||
    !data.ingredients.length
  )
    throw new Error("Каталог неполный");
  return data;
}

export function fromServer(order, aliases) {
  return {
    ...order,
    address: order.orderAddress ?? null,
    phone: order.phone ?? "",
    pizzas: (order.orderPizzas ?? []).map((line) => ({
      id: line.id,
      name: line.name,
      price: line.price,
      quantity: line.quantity,
      doughId: aliases.dough[line.doughId],
      sauceId: aliases.sauce[line.sauceId],
      sizeId: aliases.size[line.sizeId],
      ingredients: (line.ingredients ?? []).map((item) => ({
        ingredientId: aliases.ingredient[item.ingredientId],
        quantity: item.quantity,
      })),
    })),
    misc: (order.orderMisc ?? []).map((item) => ({
      miscId: aliases.misc[item.miscId],
      quantity: item.quantity,
      price: item.price,
    })),
  };
}
