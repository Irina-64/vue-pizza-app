<template>
  <div>
    <section
      v-for="order in orders"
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
            class="button button--border"
          >
            Удалить
          </button>
        </div>
        <div class="order__button">
          <button
            type="button"
            class="button"
          >
            Повторить
          </button>
        </div>
      </div>

      <ul class="order__list">
        <li class="order__item">
          <div class="product">
            <img
              src="@/assets/img/product.svg"
              class="product__img"
              width="56"
              height="56"
              alt="Капричоза"
            />
            <div class="product__text">
              <h2>Капричоза</h2>
              <ul>
                <li>30 см, на тонком тесте</li>
                <li>Соус: томатный</li>
                <li>
                  Начинка: грибы, лук, ветчина, пармезан, ананас, бекон, блю чиз
                </li>
              </ul>
            </div>
          </div>

          <p class="order__price">{{ pizzaPrice }} ₽</p>
        </li>
        <li class="order__item">
          <div class="product">
            <img
              src="@/assets/img/product.svg"
              class="product__img"
              width="56"
              height="56"
              alt="Моя любимая"
            />
            <div class="product__text">
              <h2>Моя любимая</h2>
              <ul>
                <li>30 см, на тонком тесте</li>
                <li>Соус: томатный</li>
                <li>Начинка: грибы, лук, ветчина, пармезан, ананас</li>
              </ul>
            </div>
          </div>

          <p class="order__price">{{ order.quantity }} × {{ pizzaPrice }} ₽</p>
        </li>
      </ul>

      <ul class="order__additional">
        <li>
          <img
            src="@/assets/img/cola.svg"
            width="20"
            height="30"
            alt="Coca-Cola 0,5 литра"
          />
          <p>
            <span>Coca-Cola 0,5 литра</span>
            <b>56 ₽</b>
          </p>
        </li>
        <li>
          <img
            src="@/assets/img/sauce.svg"
            width="20"
            height="30"
            alt="Острый соус"
          />
          <span>Острый соус <br />30 ₽</span>
        </li>
        <li>
          <img
            src="@/assets/img/potato.svg"
            width="20"
            height="30"
            alt="Картошка из печи"
          />
          <p>
            <span>Картошка из печи</span>
            <b>170 ₽</b>
          </p>
        </li>
      </ul>

      <p class="order__address">Адрес доставки: Невский пр., д. 22, кв. 46</p>
    </section>
  </div>
</template>
<script setup>
const pizzaPrice = 782;
const extrasPrice = 56 + 30 + 170;
const orders = [
  { id: 11199929, quantity: 2 },
  { id: 11199928, quantity: 1 },
].map((order) => ({
  ...order,
  total: pizzaPrice * (1 + order.quantity) + extrasPrice,
}));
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
