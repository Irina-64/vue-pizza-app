<template>
  <form
    class="layout-form"
    :inert="cart.sending || undefined"
    @submit.prevent="confirmOrder"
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
              <PizzaProduct
                class="cart-list__product"
                :pizza="pizza"
              />
              <AppCounter
                class="cart-list__counter"
                :label="pizza.name"
                :model-value="pizza.quantity"
                orange
                @update:model-value="cart.setPizzaQuantity(pizza.id, $event)"
              />
              <div class="cart-list__price">
                <b>{{ pizza.price * pizza.quantity }} ₽</b>
              </div>
              <div class="cart-list__button">
                <button
                  type="button"
                  class="cart-list__edit"
                  @click="edit(pizza)"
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
                    :src="extra.image"
                    width="39"
                    height="60"
                    alt=""
                  />
                  <span>{{ extra.name }}</span>
                </p>
                <div class="additional-list__wrapper">
                  <AppCounter
                    :model-value="extra.quantity"
                    class="additional-list__counter"
                    :label="extra.name"
                    orange
                    @update:model-value="cart.setMiscQuantity(extra.id, $event)"
                  />
                  <div class="additional-list__price">
                    <b>{{ extraPrice(extra) }}</b>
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
                  <option value="pickup">Заберу сам</option>
                  <option value="new">Новый адрес</option>
                  <option
                    v-for="item in profile.addresses"
                    :key="item.id"
                    :value="item.id"
                  >
                    {{ item.name }}
                  </option>
                </select>
              </label>

              <label class="input input--big-label">
                <span>Контактный телефон:</span>
                <input
                  v-model.trim="cart.phone"
                  type="tel"
                  name="tel"
                  required
                  placeholder="+7 999-999-99-99"
                />
              </label>

              <div
                v-if="address"
                class="cart-form__address"
              >
                <span class="cart-form__label">{{ deliveryName }}:</span>

                <div class="cart-form__input">
                  <label class="input">
                    <span>Улица*</span>
                    <input
                      v-model.trim="address.street"
                      type="text"
                      name="street"
                      :readonly="Boolean(cart.addressId)"
                      required
                    />
                  </label>
                </div>

                <div class="cart-form__input cart-form__input--small">
                  <label class="input">
                    <span>Дом*</span>
                    <input
                      v-model.trim="address.building"
                      type="text"
                      name="house"
                      :readonly="Boolean(cart.addressId)"
                      required
                    />
                  </label>
                </div>

                <div class="cart-form__input cart-form__input--small">
                  <label class="input">
                    <span>Квартира</span>
                    <input
                      v-model.trim="address.flat"
                      type="text"
                      name="apartment"
                      :readonly="Boolean(cart.addressId)"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
    <p
      v-if="cart.error"
      role="alert"
    >
      {{ cart.error }}
    </p>
    <section class="footer">
      <div class="footer__more">
        <RouterLink
          to="/"
          class="button button--border button--arrow"
          @click="draft.$reset()"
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
          :disabled="cart.sending || profile.busy"
          class="button"
        >
          Оформить заказ
        </button>
      </div>
    </section>
  </form>
  <Transition
    name="fade"
    @enter="showConfirmation"
    @after-leave="complete"
  >
    <dialog
      v-show="confirmed"
      ref="confirmation"
      class="popup"
      aria-labelledby="thanks"
      @cancel.prevent="confirmed = false"
      @keydown.esc.prevent="confirmed = false"
    >
      <button
        type="button"
        class="popup__close"
        aria-label="Закрыть"
        @click="confirmed = false"
      >
        ×
      </button>
      <h2
        id="thanks"
        class="title"
      >
        Спасибо за заказ
      </h2>
      <p>Спасибо, что выбрали нашу пиццерию!</p>
      <button
        type="button"
        class="button"
        @click="confirmed = false"
      >
        Отлично, я жду!
      </button>
    </dialog>
  </Transition>
</template>
<script setup>
import { computed, ref } from "vue";
import { storeToRefs } from "pinia";
import { onBeforeRouteLeave, useRouter } from "vue-router";
import AppCounter from "@/common/components/AppCounter.vue";
import PizzaProduct from "@/common/components/PizzaProduct.vue";

import { useCartStore } from "@/stores/cart";
import { usePizzaStore } from "@/stores/pizza";
import { useProfileStore } from "@/stores/profile";

const router = useRouter();
const cart = useCartStore();
const draft = usePizzaStore();
const profile = useProfileStore();
const { total, summary } = storeToRefs(cart);
const pizzas = computed(() => summary.value.pizzas);
const extras = computed(() => summary.value.extras);
const confirmation = ref(null);
const confirmed = ref(false);
onBeforeRouteLeave(() => !cart.sending && !confirmation.value?.open);
const delivery = computed({
  get: () => cart.addressId ?? (cart.address ? "new" : "pickup"),
  set: (choice) => cart.selectDelivery(choice),
});
const address = computed(() =>
  cart.addressId
    ? profile.addresses.find((item) => item.id === cart.addressId)
    : cart.address,
);
const deliveryName = computed(() =>
  cart.addressId ? address.value?.name : "Новый адрес",
);
function extraPrice({ price, quantity }) {
  return quantity ? price * quantity + " ₽" : price + " ₽/шт.";
}
function edit(pizza) {
  draft.edit(pizza);
  router.push("/");
}
async function confirmOrder() {
  if (!cart.total || !cart.phone) return;
  if (address.value && (!address.value.street || !address.value.building))
    return;
  if (await cart.checkout(address.value)) confirmed.value = true;
}
function showConfirmation(dialog) {
  dialog.showModal();
}
function complete() {
  confirmation.value.close();

  cart.$reset();
  draft.$reset();
  router.push(profile.isLoggedIn ? "/orders" : "/");
}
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

@media (prefers-reduced-motion: no-preference) {
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 180ms ease;
    &::backdrop {
      transition: opacity 180ms ease;
    }
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
    &::backdrop {
      opacity: 0;
    }
  }
}
.popup {
  position: fixed;
  width: min(420px, calc(100% - 32px));
  border: 0;
  margin: auto;
  padding: 52px 32px;
  text-align: center;
  box-shadow: ds.$shadow-light;
  background: ds.$white url("@/assets/img/filling/ananas.svg") 12px 12px / 40px
    no-repeat;
  .button {
    margin: 24px auto 0;
    padding: 16px 30px;
  }
  &::backdrop {
    background: rgba(ds.$black, 0.35);
  }
}
.popup__close {
  position: absolute;
  top: 10px;
  right: 14px;
  cursor: pointer;
  background: transparent;
  border: 0;
  font-size: 30px;
}
</style>
