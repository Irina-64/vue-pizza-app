<template>
  <main class="content">
    <form @submit.prevent="submitPizza">
      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите тесто</h2>

            <DoughSelector
              v-model="pizza.doughId"
              :items="data.doughs"
            />
          </div>
        </div>

        <div class="content__diameter">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите размер</h2>

            <DiameterSelector
              v-model="pizza.sizeId"
              :items="data.sizes"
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
                :items="data.sauces"
              />
              <IngredientsSelector
                :items="pizza.ingredientItems"
                @add="pizza.changeIngredient($event, 1)"
                @remove="pizza.changeIngredient($event, -1)"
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
            :dough="pizza.details.dough.value"
            :sauce="pizza.details.sauce.value"
            :fillings="pizza.details.fillings"
            @add="pizza.changeIngredient($event, 1)"
          />
          <div class="content__result">
            <p aria-live="polite">Итого: {{ pizza.price }} ₽</p>
            <button
              type="submit"
              class="button"
              :disabled="!pizza.canSubmit"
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
import { useRouter } from "vue-router";
import { usePizzaStore } from "@/stores/pizza";
import { useCartStore } from "@/stores/cart";
import { useDataStore } from "@/stores/data";
import DoughSelector from "@/modules/constructor/DoughSelector.vue";
import DiameterSelector from "@/modules/constructor/DiameterSelector.vue";
import SauceSelector from "@/modules/constructor/SauceSelector.vue";
import IngredientsSelector from "@/modules/constructor/IngredientsSelector.vue";
import PizzaConstructor from "@/modules/constructor/PizzaConstructor.vue";
const router = useRouter();
const pizza = usePizzaStore();
const cart = useCartStore();
const data = useDataStore();

function submitPizza() {
  if (cart.savePizza()) router.push("/cart");
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";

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
