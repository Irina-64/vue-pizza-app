<template>
  <main class="content">
    <form @submit.prevent>
      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите тесто</h2>

            <DoughSelector
              v-model="pizza.doughId"
              :items="doughItems"
            />
          </div>
        </div>

        <div class="content__diameter">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите размер</h2>

            <DiameterSelector
              v-model="pizza.sizeId"
              :items="sizeItems"
            />
          </div>
        </div>

        <div class="content__ingredients">
          <div class="sheet">
            <h2 class="title title--small sheet__title">
              Выберите ингредиенты
            </h2>

            <div class="sheet__content ingredients">
              <SauceSelector
                v-model="pizza.sauceId"
                :items="sauceItems"
              />
              <IngredientsSelector
                :items="pizza.ingredients"
                @add="addIngredient"
                @remove="removeIngredient"
              />
            </div>
          </div>
        </div>

        <div class="content__pizza">
          <label class="input">
            <span class="visually-hidden">Название пиццы</span>
            <input
              v-model="pizza.name"
              type="text"
              name="pizza_name"
              placeholder="Введите название пиццы"
            />
          </label>

          <PizzaConstructor
            class="content__constructor"
            :dough="dough.value"
            :sauce="sauce.value"
            :fillings="fillings"
            @add="addIngredient"
          />
          <div class="content__result">
            <p aria-live="polite">Итого: {{ price }} ₽</p>
            <button
              type="button"
              class="button"
              :disabled="!canSubmit"
            >
              Готовьте!
            </button>
          </div>
        </div>
      </div>
    </form>
  </main>
</template>

<script setup>
import { computed, reactive } from "vue";
import DoughSelector from "@/modules/constructor/DoughSelector.vue";
import DiameterSelector from "@/modules/constructor/DiameterSelector.vue";
import SauceSelector from "@/modules/constructor/SauceSelector.vue";
import IngredientsSelector from "@/modules/constructor/IngredientsSelector.vue";
import PizzaConstructor from "@/modules/constructor/PizzaConstructor.vue";
import { MAX_PORTIONS } from "@/modules/constructor/constants";
import doughJSON from "@/mocks/dough.json";
import sizesJSON from "@/mocks/sizes.json";
import saucesJSON from "@/mocks/sauces.json";
import ingredientsJSON from "@/mocks/ingredients.json";
import doughValues from "@/common/data/doughSizes";
import sizeValues from "@/common/data/sizes";
import sauceValues from "@/common/data/sauces";
import ingredientValues from "@/common/data/ingredients";

function normalizeOptions(items, values) {
  return items.map((item) => ({
    ...item,
    value: values[item.id],
  }));
}

const doughItems = normalizeOptions(doughJSON, doughValues);
const sizeItems = normalizeOptions(sizesJSON, sizeValues);
const sauceItems = normalizeOptions(saucesJSON, sauceValues);
const ingredientItems = normalizeOptions(ingredientsJSON, ingredientValues);

const pizza = reactive({
  name: "",
  doughId: doughItems[0].id,
  sizeId: sizeItems.find((item) => item.value === "normal").id,
  sauceId: sauceItems[0].id,
  ingredients: ingredientItems.map((item) => ({ ...item, quantity: 0 })),
});

const dough = computed(() =>
  doughItems.find((item) => item.id === pizza.doughId),
);
const size = computed(() => sizeItems.find((item) => item.id === pizza.sizeId));
const sauce = computed(() =>
  sauceItems.find((item) => item.id === pizza.sauceId),
);
const fillings = computed(() =>
  pizza.ingredients.filter((item) => item.quantity > 0),
);
const price = computed(() => {
  const extras = fillings.value.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return (
    (dough.value.price + sauce.value.price + extras) * size.value.multiplier
  );
});
const canSubmit = computed(
  () => pizza.name.trim().length > 0 && price.value > 0,
);

function addIngredient(id) {
  const item = pizza.ingredients.find((item) => item.id === id);
  if (item && item.quantity < MAX_PORTIONS) item.quantity++;
}

function removeIngredient(id) {
  const item = pizza.ingredients.find((item) => item.id === id);
  if (item && item.quantity > 0) item.quantity--;
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";

.content {
  padding-top: 20px;
}

.content__wrapper {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;

  max-width: 920px;
  margin: 0 auto;
  padding-right: 2.12%;
  padding-bottom: 30px;
  padding-left: 2.12%;
}

.content__dough {
  width: 527px;
  margin-top: 15px;
  margin-right: auto;
  margin-bottom: 15px;
}

.content__diameter {
  width: 373px;
  margin-top: 15px;
  margin-bottom: 15px;
}

.content__ingredients {
  width: 527px;
  margin-top: 15px;
  margin-right: auto;
  margin-bottom: 15px;
}

.content__pizza {
  width: 373px;
  margin-top: 15px;
  margin-bottom: 15px;
}

.content__constructor {
  max-width: 315px;
  margin-top: 25px;
  margin-right: auto;
  margin-left: auto;
}

.content__result {
  display: flex;
  align-items: center;
  justify-content: center;

  margin-top: 25px;

  p {
    @include ds.b-s24-h28;

    margin: 0;
  }

  button {
    margin-left: 12px;
    padding: 16px 45px;
  }
}

.sheet {
  padding-top: 15px;

  border-radius: 8px;
  background-color: ds.$white;
  box-shadow: ds.$shadow-light;
}

.sheet__title {
  padding-right: 18px;
  padding-left: 18px;
}

.sheet__content {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  margin-top: 8px;
  padding-top: 18px;
  padding-right: 18px;
  padding-left: 18px;

  border-top: 1px solid rgba(ds.$green-500, 0.1);
}

.title {
  box-sizing: border-box;
  width: 100%;
  margin: 0;

  color: ds.$black;

  &--big {
    @include ds.b-s36-h42;
  }

  &--small {
    @include ds.b-s18-h21;
  }
}

.input {
  display: block;

  span {
    @include ds.r-s14-h16;

    display: block;

    margin-bottom: 4px;
  }

  input {
    @include ds.r-s16-h19;

    display: block;

    box-sizing: border-box;
    width: 100%;
    margin: 0;
    padding: 8px 16px;

    transition: 0.3s;

    color: ds.$black;
    border: 1px solid ds.$purple-400;
    border-radius: 8px;
    outline: none;
    background-color: ds.$white;

    font-family: inherit;

    &:focus {
      border-color: ds.$green-500;
    }
  }

  &:hover {
    input {
      border-color: ds.$black;
    }
  }
}

.button {
  @include ds.b-s18-h21;
  font-family: inherit;
  display: block;

  box-sizing: border-box;
  margin: 0;
  padding: 0;

  cursor: pointer;
  transition: 0.3s;
  text-align: center;

  color: ds.$white;
  border: none;
  border-radius: 8px;
  outline: none;
  box-shadow: ds.$shadow-medium;

  background-color: ds.$green-500;

  &:hover:not(:active):not(:disabled) {
    background-color: ds.$green-400;
  }

  &:active:not(:disabled) {
    background-color: ds.$green-600;
  }

  &:focus:not(:disabled) {
    opacity: 0.5;
  }

  &:disabled {
    background-color: ds.$green-300;
    color: rgba(ds.$white, 0.2);
    cursor: default;
  }
}

@media (max-width: 960px) {
  .content__wrapper {
    max-width: 527px;
    padding-inline: 16px;
  }

  .content__dough,
  .content__diameter,
  .content__ingredients,
  .content__pizza {
    width: 100%;
    margin-block: 10px;
  }
}

@media (max-width: 480px) {
  .title--big {
    @include ds.b-s24-h28;
  }

  .content__result {
    flex-wrap: wrap;
    gap: 12px;

    button {
      margin-left: 0;
      padding-inline: 24px;
    }
  }
}
</style>
