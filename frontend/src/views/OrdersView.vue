<template>
  <div>
    <p v-if="profile.loaded && !profile.history.length">
      История заказов пуста
    </p>
    <section
      v-for="order in profile.history"
      :key="order.id"
      class="sheet order"
    >
      <div class="order__wrapper">
        <div class="order__number">
          <b>Заказ #{{ order.id }}</b>
        </div>
        <div class="order__sum">
          <span>Сумма заказа: {{ order.total }} ₽</span>
        </div>
        <div class="order__button">
          <button
            type="button"
            :disabled="profile.busy"
            class="button button--border"
            @click="profile.removeOrder(order.id)"
          >
            Удалить
          </button>
        </div>
        <div class="order__button">
          <button
            type="button"
            :disabled="profile.busy"
            class="button"
            @click="repeat(order)"
          >
            Повторить
          </button>
        </div>
      </div>
      <ul class="order__list">
        <li
          v-for="pizza in order.pizzas"
          :key="pizza.id"
          class="order__item"
        >
          <PizzaProduct :pizza="pizza" />
          <p class="order__price">{{ pizza.quantity }} × {{ pizza.price }} ₽</p>
        </li>
      </ul>
      <ul
        v-if="order.extras.length"
        class="order__additional"
      >
        <li
          v-for="extra in order.extras"
          :key="extra.id"
        >
          <img
            :src="extra.image"
            width="20"
            height="30"
            alt=""
          />
          <p>
            <span>{{ extra.name }}</span
            ><b>{{ extra.quantity }} × {{ extra.price }} ₽</b>
          </p>
        </li>
      </ul>
      <p
        v-if="order.address"
        class="order__address"
      >
        Адрес доставки: {{ order.address.street }}, д.
        {{ order.address.building
        }}<template v-if="order.address.flat"
          >, кв. {{ order.address.flat }}</template
        >
      </p>
      <p
        v-else
        class="order__address"
      >
        Самовывоз
      </p>
    </section>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";
import PizzaProduct from "@/common/components/PizzaProduct.vue";

import { useProfileStore } from "@/stores/profile";
import { useCartStore } from "@/stores/cart";
const router = useRouter();
const profile = useProfileStore();
const cart = useCartStore();
function repeat(order) {
  cart.repeat(order);
  router.push("/cart");
}
</script>
<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";

.order {
  margin-bottom: 32px;
  padding-top: 0;
}

.order__wrapper {
  display: flex;
  align-items: center;

  padding: 6px 16px;

  border-bottom: 1px solid rgba(ds.$green-500, 0.1);

  b {
    @include ds.b-s14-h16;
  }

  span {
    @include ds.b-s14-h16;
  }

  button {
    padding: 8px 26px;
  }
}

.order__number {
  margin-right: auto;
}

.order__sum {
  margin-right: 16px;
}

.order__button {
  margin-left: 16px;
}

.order__list {
  @include mixins.clear-list;

  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;

  margin-top: 24px;
  padding-right: 10px;
  padding-left: 10px;
}

.order__item {
  display: flex;

  width: 310px;
  margin-right: 33px;
  margin-bottom: 32px;
}

.order__price {
  @include ds.b-s16-h19;

  margin: 0;

  white-space: nowrap;
}

.order__additional {
  @include mixins.clear-list;

  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;

  margin-bottom: 5px;
  padding-left: 80px;

  li {
    @include ds.b-s11-h16;

    width: 130px;
    margin-right: 24px;
    margin-bottom: 10px;
  }

  p {
    margin: 0;
  }

  img {
    float: left;

    margin-right: 7px;
  }

  b {
    display: block;
  }
}

.order__address {
  @include ds.l-s11-h13;

  margin: 0;
  padding: 16px 10px;

  border-top: 1px solid rgba(ds.$green-500, 0.1);
}
.order__item {
  gap: 12px;
  justify-content: space-between;
}
.order__wrapper {
  flex-wrap: wrap;
  row-gap: 12px;
}
@media (max-width: 760px) {
  .order__item {
    width: 100%;
    margin-right: 0;
    flex-wrap: wrap;
  }
  .order__additional {
    padding-left: 12px;
  }
  .order__button {
    margin: 0 10px 0 0;
  }
  .order__wrapper button {
    padding: 8px 12px;
  }
  .order__number,
  .order__sum {
    width: 100%;
  }
}
</style>
