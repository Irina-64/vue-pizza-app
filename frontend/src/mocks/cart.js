// Данные для демонстрации личного кабинета до подключения API.
function demoOrders(address) {
  return [2, 1].map((quantity, index) => ({
    id: 11199929 - index,
    phone: "+7 999-999-99-99",
    address: { ...address },
    addressId: address.id,
    pizzas: [
      {
        name: "Капричоза",
        doughId: 1,
        sizeId: 2,
        sauceId: 1,
        quantity,
        ingredients: [
          { ingredientId: 1, quantity: 2 },
          { ingredientId: 4, quantity: 1 },
        ],
      },
    ],
    misc: [
      { miscId: 1, quantity },
      { miscId: 2, quantity: 1 },
    ],
  }));
}
export function demoProfile(email) {
  const user = {
    id: "demo",
    name: "Василий Ложкин",
    email: email,
    phone: "+7 999-999-99-99",
  };
  const address = {
    id: 1,
    userId: user.id,
    name: "Дом",
    street: "Невский пр.",
    building: "22",
    flat: "46",
    comment: "Позвоните, пожалуйста, от проходной",
  };
  return { user, addresses: [address], orders: demoOrders(address) };
}
