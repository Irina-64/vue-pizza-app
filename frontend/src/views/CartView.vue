<template>
  <form
    class="layout-form"
    @submit.prevent
  >
    <main class="content cart">
      <div class="container">
        <div class="cart__title">
          <h1 class="title title--big">Корзина</h1>
        </div>

        <div
          v-if="!total"
          class="sheet cart__empty"
        >
          <p>В корзине нет ни одного товара</p>
        </div>
        <template v-else>
          <ul
            v-if="pizzas.length"
            class="cart-list sheet"
          >
            <li
              v-for="pizza in pizzas"
              :key="pizza.id"
              class="cart-list__item"
            >
              <div class="product cart-list__product">
                <img
                  src="@/assets/img/product.svg"
                  class="product__img"
                  width="56"
                  height="56"
                  :alt="pizza.name"
                />
                <div class="product__text">
                  <h2>{{ pizza.name }}</h2>
                  <ul>
                    <li>30 см, на тонком тесте</li>
                    <li>Соус: томатный</li>
                    <li>Начинка: {{ pizza.filling }}</li>
                  </ul>
                </div>
              </div>
              <AppCounter
                class="cart-list__counter"
                :label="pizza.name"
                :model-value="pizza.quantity"
                orange
                @update:model-value="updatePizza(pizza, $event)"
              />
              <div class="cart-list__price">
                <b>{{ pizza.price * pizza.quantity }} ₽</b>
              </div>
              <div class="cart-list__button">
                <button
                  type="button"
                  class="cart-list__edit"
                >
                  Изменить
                </button>
              </div>
            </li>
          </ul>
          <div class="cart__additional">
            <ul class="additional-list">
              <li
                v-for="extra in extras"
                :key="extra.id"
                class="additional-list__item sheet"
              >
                <p class="additional-list__description">
                  <img
                    :src="images[extra.image]"
                    width="39"
                    height="60"
                    :alt="extra.name"
                  />
                  <span>{{ extra.name }}</span>
                </p>
                <div class="additional-list__wrapper">
                  <AppCounter
                    v-model="extra.quantity"
                    class="additional-list__counter"
                    :label="extra.name"
                    orange
                  />
                  <div class="additional-list__price">
                    <b>× {{ extra.price }} ₽</b>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div class="cart__form">
            <div class="cart-form">
              <label class="cart-form__select">
                <span class="cart-form__label">Получение заказа:</span>

                <select
                  v-model="delivery"
                  name="delivery"
                  class="select"
                >
                  <option value="1">Заберу сам</option>
                  <option value="2">Новый адрес</option>
                  <option value="3">Дом</option>
                </select>
              </label>

              <label class="input input--big-label">
                <span>Контактный телефон:</span>
                <input
                  type="tel"
                  name="tel"
                  required
                  placeholder="+7 999-999-99-99"
                />
              </label>

              <div
                v-if="delivery !== '1'"
                class="cart-form__address"
              >
                <span class="cart-form__label">{{ deliveryName }}:</span>

                <div class="cart-form__input">
                  <label class="input">
                    <span>Улица*</span>
                    <input
                      type="text"
                      name="street"
                      :value="displayAddress.street"
                      :readonly="isSavedAddress"
                      required
                    />
                  </label>
                </div>

                <div class="cart-form__input cart-form__input--small">
                  <label class="input">
                    <span>Дом*</span>
                    <input
                      type="text"
                      name="house"
                      :value="displayAddress.house"
                      :readonly="isSavedAddress"
                      required
                    />
                  </label>
                </div>

                <div class="cart-form__input cart-form__input--small">
                  <label class="input">
                    <span>Квартира</span>
                    <input
                      type="text"
                      name="apartment"
                      :value="displayAddress.apartment"
                      :readonly="isSavedAddress"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <section class="footer">
      <div class="footer__more">
        <RouterLink
          to="/"
          class="button button--border button--arrow"
          >Хочу еще одну</RouterLink
        >
      </div>
      <p class="footer__text">
        Перейти к конструктору<br />чтоб собрать ещё одну пиццу
      </p>
      <div class="footer__price">
        <b>Итого: {{ total }} ₽</b>
      </div>

      <div
        v-if="total"
        class="footer__submit"
      >
        <button
          type="submit"
          class="button"
        >
          Оформить заказ
        </button>
      </div>
    </section>
  </form>
</template>
<script setup>
import { computed, ref } from "vue";
import AppCounter from "@/common/components/AppCounter.vue";
import { pizzas, extras, total, updatePizza } from "@/mocks/cart";
import cola from "@/assets/img/cola.svg";
import potato from "@/assets/img/potato.svg";
import sauce from "@/assets/img/sauce.svg";

const images = { cola, potato, sauce };
const delivery = ref("1");
const address = { street: "Невский пр.", house: "22", apartment: "46" };

const isSavedAddress = computed(() => delivery.value === "3");
const deliveryName = computed(() =>
  isSavedAddress.value ? "Дом" : "Новый адрес",
);
const displayAddress = computed(() => (isSavedAddress.value ? address : {}));
</script>

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";
.layout-form {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.container {
  width: 770px;
  margin: 0 auto;
}

.cart__title {
  margin-bottom: 15px;
}

.cart__additional {
  margin-top: 15px;
  margin-bottom: 25px;
}

.cart__empty {
  padding: 20px 30px;
}

.cart-list {
  @include mixins.clear-list;

  padding: 15px 0;
}

.cart-list__item {
  display: flex;
  align-items: flex-start;

  margin-bottom: 15px;
  padding-right: 15px;
  padding-bottom: 15px;
  padding-left: 15px;

  border-bottom: 1px solid rgba(ds.$green-500, 0.1);

  &:last-child {
    margin-bottom: 0;
    padding-bottom: 0;

    border-bottom: none;
  }
}

.cart-list__product {
  flex-grow: 1;

  margin-right: auto;
}

.cart-list__counter {
  width: 54px;
  margin-right: auto;
  margin-left: 20px;
}

.cart-list__price {
  min-width: 100px;
  margin-right: 36px;
  margin-left: 10px;

  text-align: right;

  b {
    @include ds.b-s16-h19;
  }
}

.cart-list__edit {
  @include ds.l-s11-h13;

  cursor: pointer;
  transition: 0.3s;

  border: none;
  outline: none;
  background-color: transparent;

  &:hover {
    color: ds.$green-500;
  }

  &:active {
    color: ds.$green-600;
  }

  &:focus {
    color: ds.$green-400;
  }
}

.cart-form {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.cart-form__select {
  display: flex;
  align-items: center;

  margin-right: auto;

  span {
    margin-right: 16px;
  }
}

.cart-form__label {
  @include ds.b-s16-h19;

  white-space: nowrap;
}

.cart-form__address {
  display: flex;
  align-items: center;

  width: 100%;
  margin-top: 20px;
}

.cart-form__input {
  flex-grow: 1;

  margin-bottom: 20px;
  margin-left: 16px;

  &--small {
    max-width: 120px;
  }
}

.select {
  @include ds.r-s16-h19;

  display: block;

  margin: 0;
  padding: 8px 16px;
  padding-right: 30px;

  cursor: pointer;
  transition: 0.3s;

  color: ds.$black;
  border: 1px solid ds.$purple-400;
  border-radius: 8px;
  outline: none;
  background-color: ds.$silver-100;
  background-image: url("@/assets/img/select.svg");
  background-repeat: no-repeat;
  background-position: right 8px center;

  font-family: inherit;

  appearance: none;

  &:hover {
    border-color: ds.$orange-100;
  }

  &:focus {
    border-color: ds.$green-500;
  }
}

.additional-list {
  @include mixins.clear-list;

  display: flex;
  flex-wrap: wrap;
}

.additional-list__description {
  display: flex;
  align-items: flex-start;

  margin: 0;
  margin-bottom: 8px;
}

.additional-list__item {
  display: flex;
  align-items: flex-start;
  flex-direction: column;

  width: 200px;
  margin-right: 15px;
  margin-bottom: 15px;
  padding-top: 15px;
  padding-bottom: 15px;

  img {
    margin-right: 10px;
    margin-left: 15px;
  }

  span {
    @include ds.b-s14-h16;

    display: inline;

    width: 100px;
    margin-right: 15px;
  }
}

.additional-list__wrapper {
  display: flex;
  align-items: center;

  box-sizing: border-box;
  width: 100%;
  margin-top: auto;
  padding-top: 18px;
  padding-right: 15px;
  padding-left: 15px;

  border-top: 1px solid rgba(ds.$green-500, 0.1);
}

.additional-list__counter {
  width: 54px;
  margin-right: auto;
}

.additional-list__price {
  @include ds.b-s16-h19;
}

.footer {
  display: flex;
  align-items: center;

  margin-top: auto;
  padding: 25px 2.12%;

  background-color: rgba(ds.$green-500, 0.1);
}

.footer__more {
  width: 220px;
  margin-right: 16px;

  a {
    padding-top: 16px;
    padding-bottom: 16px;
  }
}

.footer__text {
  @include ds.l-s11-h13;

  color: rgba(ds.$black, 0.5);
}

.footer__price {
  @include ds.b-s24-h28;

  margin-right: 12px;
  margin-left: auto;
}

.footer__submit {
  button {
    padding: 16px 14px;
  }
}
.container {
  max-width: calc(100% - 32px);
}
.cart-form {
  row-gap: 14px;
}
.cart {
  padding-bottom: 32px;
}
@media (max-width: 820px) {
  .cart-list__item,
  .footer,
  .cart-form__address {
    flex-wrap: wrap;
    gap: 12px;
  }
  .cart-list__product {
    width: 100%;
  }
  .cart-list__price,
  .cart-list__counter,
  .cart-form__input,
  .footer__price {
    margin: 0;
  }
  .cart-form__input {
    min-width: 0;
  }
  .cart-form__address .cart-form__label {
    width: 100%;
  }
  .footer {
    padding: 18px 16px;
    justify-content: space-between;
  }
  .footer__text {
    display: none;
  }
  .footer__more {
    margin: 0;
  }
  .additional-list {
    gap: 12px;
  }
  .additional-list__item {
    flex: 1 1 190px;
    margin: 0;
  }
}
@media (max-width: 540px) {
  .cart-form__select,
  .input--big-label {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    gap: 8px;
  }
  .cart-form__input {
    width: 100%;
  }
  .cart-form__input--small {
    max-width: calc(50% - 6px);
  }
  .footer__submit,
  .footer__submit button,
  .footer__more {
    width: 100%;
  }
  .cart-list__price {
    min-width: 0;
    margin-right: auto;
  }
}
</style>
