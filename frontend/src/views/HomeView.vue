<template>
  <main class="content">
    <form
      action="#"
      method="post"
    >
      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите тесто</h2>

            <div class="sheet__content dough">
              <label
                v-for="dough in doughItems"
                :key="dough.id"
                class="dough__input"
                :class="`dough__input--${dough.value}`"
              >
                <input
                  type="radio"
                  name="dough"
                  :value="dough.value"
                  class="visually-hidden"
                  :checked="dough.value === 'light'"
                />
                <b>{{ dough.name }}</b>
                <span>{{ dough.description }}</span>
              </label>
            </div>
          </div>
        </div>

        <div class="content__diameter">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите размер</h2>

            <div class="sheet__content diameter">
              <label
                v-for="size in sizeItems"
                :key="size.id"
                class="diameter__input"
                :class="`diameter__input--${size.value}`"
              >
                <input
                  type="radio"
                  name="diameter"
                  :value="size.value"
                  class="visually-hidden"
                  :checked="size.value === 'normal'"
                />
                <span>{{ size.name }}</span>
              </label>
            </div>
          </div>
        </div>

        <div class="content__ingredients">
          <div class="sheet">
            <h2 class="title title--small sheet__title">
              Выберите ингредиенты
            </h2>

            <div class="sheet__content ingredients">
              <div class="ingredients__sauce">
                <p>Основной соус:</p>

                <label
                  v-for="sauce in sauceItems"
                  :key="sauce.id"
                  class="radio ingredients__input"
                >
                  <input
                    type="radio"
                    name="sauce"
                    :value="sauce.value"
                    :checked="sauce.value === 'tomato'"
                  />
                  <span>{{ sauce.name }}</span>
                </label>
              </div>

              <div class="ingredients__filling">
                <p>Начинка:</p>

                <ul class="ingredients__list">
                  <li
                    v-for="ingredient in ingredientItems"
                    :key="ingredient.id"
                    class="ingredients__item"
                  >
                    <span
                      class="filling"
                      :class="`filling--${ingredient.value}`"
                    >
                      {{ ingredient.name }}
                    </span>
                    <div class="counter counter--orange ingredients__counter">
                      <button
                        type="button"
                        class="counter__button counter__button--minus"
                        :aria-label="decreaseLabel(ingredient)"
                        disabled
                      >
                        <span class="visually-hidden">Меньше</span>
                      </button>
                      <input
                        type="text"
                        name="counter"
                        class="counter__input"
                        :aria-label="quantityLabel(ingredient)"
                        value="0"
                      />
                      <button
                        type="button"
                        class="counter__button counter__button--plus"
                        :aria-label="increaseLabel(ingredient)"
                      >
                        <span class="visually-hidden">Больше</span>
                      </button>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="content__pizza">
          <label class="input">
            <span class="visually-hidden">Название пиццы</span>
            <input
              type="text"
              name="pizza_name"
              placeholder="Введите название пиццы"
            />
          </label>

          <div class="content__constructor">
            <div class="pizza pizza--foundation--big-tomato">
              <div class="pizza__wrapper">
                <div class="pizza__filling pizza__filling--ananas"></div>
                <div class="pizza__filling pizza__filling--bacon"></div>
                <div class="pizza__filling pizza__filling--cheddar"></div>
              </div>
            </div>
          </div>

          <div class="content__result">
            <p>Итого: 0 ₽</p>
            <button
              type="button"
              class="button"
              disabled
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

function quantityLabel(ingredient) {
  return "Количество порций: " + ingredient.name;
}
function decreaseLabel(ingredient) {
  return "Уменьшить количество порций: " + ingredient.name;
}
function increaseLabel(ingredient) {
  return "Увеличить количество порций: " + ingredient.name;
}
</script>
