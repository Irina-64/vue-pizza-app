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
                    class="visually-hidden"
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

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";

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

.radio {
  cursor: pointer;

  span {
    @include ds.r-s16-h19;

    position: relative;

    padding-left: 28px;

    &::before {
      @include mixins.p_center-v;

      display: block;

      box-sizing: border-box;
      width: 20px;
      height: 20px;

      content: "";
      transition: 0.3s;

      border: 1px solid ds.$purple-400;
      border-radius: 50%;
      background-color: ds.$white;
    }
  }

  &:hover {
    input:not(:checked):not(:disabled) + span {
      &::before {
        border-color: ds.$purple-800;
      }
    }
  }

  input {
    &:checked + span {
      &::before {
        border: 6px solid ds.$green-500;
      }
    }

    &:disabled {
      & + span {
        &::before {
          border-color: ds.$purple-400;
          background-color: ds.$silver-200;
        }
      }

      &:checked + span {
        &::before {
          border: 6px solid ds.$purple-400;
        }
      }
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

.counter {
  display: flex;

  justify-content: space-between;
  align-items: center;
}

.counter__button {
  $size_icon: 50%;

  position: relative;

  display: block;

  width: 16px;
  height: 16px;
  margin: 0;
  padding: 0;

  cursor: pointer;
  transition: 0.3s;

  border: none;
  border-radius: 50%;
  outline: none;

  &--minus {
    background-color: ds.$purple-100;

    &::before {
      @include mixins.p_center-all;

      width: $size_icon;
      height: 2px;

      content: "";

      border-radius: 2px;
      background-color: ds.$black;
    }

    &:hover:not(:active):not(:disabled) {
      background-color: ds.$purple-200;
    }

    &:active:not(:disabled) {
      background-color: ds.$purple-300;
    }

    &:focus:not(:disabled) {
      box-shadow: ds.$shadow-regular;
    }

    &:disabled {
      cursor: default;

      &::before {
        opacity: 0.1;
      }
    }
  }

  &--plus {
    background-color: ds.$green-500;

    &::before {
      @include mixins.p_center-all;

      width: $size_icon;
      height: 2px;

      content: "";

      border-radius: 2px;
      background-color: ds.$white;
    }

    &::after {
      @include mixins.p_center-all;

      width: $size_icon;
      height: 2px;

      content: "";
      transform: translate(-50%, -50%) rotate(90deg);

      border-radius: 2px;
      background-color: ds.$white;
    }

    &:hover:not(:active):not(:disabled) {
      background-color: ds.$green-400;
    }

    &:active:not(:disabled) {
      background-color: ds.$green-600;
    }

    &:focus:not(:disabled) {
      box-shadow: ds.$shadow-regular;
    }

    &:disabled {
      cursor: default;

      opacity: 0.3;
    }
  }
}

.counter__input {
  @include ds.r-s14-h16;

  box-sizing: border-box;
  width: 22px;
  margin: 0;
  padding: 0 3px;

  text-align: center;

  color: ds.$black;
  border: none;
  border-radius: 10px;
  outline: none;
  background-color: transparent;

  &:focus {
    box-shadow: inset ds.$shadow-regular;
  }
}

.dough__input {
  position: relative;

  margin-right: 8%;
  margin-bottom: 20px;
  padding-left: 50px;

  cursor: pointer;

  b {
    @include ds.r-s16-h19;

    &::before {
      @include mixins.p_center-v;

      width: 36px;
      height: 36px;

      content: "";
      transition: 0.3s;

      border-radius: 50%;
      background-repeat: no-repeat;
      background-position: center;
      background-size: cover;
    }
  }

  span {
    @include ds.l-s11-h13;

    display: block;
  }

  &--light {
    b {
      &::before {
        background-image: url("@/assets/img/dough-light.svg");
      }
    }
  }

  &--large {
    b {
      &::before {
        background-image: url("@/assets/img/dough-large.svg");
      }
    }
  }

  &:hover {
    b::before {
      box-shadow: ds.$shadow-regular;
    }
  }

  input {
    &:checked + b::before {
      box-shadow: ds.$shadow-large;
    }
  }
}

.diameter__input {
  margin-right: 8.7%;
  margin-bottom: 20px;
  padding-top: 7px;
  padding-bottom: 6px;

  cursor: pointer;

  span {
    @include ds.r-s16-h19;

    position: relative;

    padding-left: 46px;

    &::before {
      @include mixins.p_center-v;

      width: 36px;
      height: 36px;

      content: "";
      transition: 0.3s;

      border-radius: 50%;
      background-color: ds.$green-100;
      background-image: url("@/assets/img/diameter.svg");
      background-repeat: no-repeat;
      background-position: center;
    }
  }

  &:nth-child(3n) {
    margin-right: 0;
  }

  &--small {
    span::before {
      background-size: 18px;
    }
  }

  &--normal {
    span::before {
      background-size: 29px;
    }
  }

  &--big {
    span::before {
      background-size: 100%;
    }
  }

  &:hover {
    span::before {
      box-shadow: ds.$shadow-regular;
    }
  }

  input {
    &:checked + span::before {
      box-shadow: ds.$shadow-large;
    }
  }
}

.ingredients__sauce {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  width: 100%;
  margin-bottom: 14px;

  p {
    @include ds.r-s16-h19;

    margin-top: 0;
    margin-right: 16px;
    margin-bottom: 10px;
  }
}

.ingredients__input {
  margin-right: 24px;
  margin-bottom: 10px;
}

.ingredients__filling {
  width: 100%;

  p {
    @include ds.r-s16-h19;

    margin-top: 0;
    margin-bottom: 16px;
  }
}

.ingredients__list {
  @include mixins.clear-list;

  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
}

.ingredients__item {
  width: 100px;
  min-height: 40px;
  margin-right: 17px;
  margin-bottom: 35px;
}

.ingredients__counter {
  width: 54px;
  margin-top: 10px;
  margin-left: 36px;
}

.filling {
  @include ds.r-s14-h16;

  position: relative;

  display: block;

  padding-left: 36px;

  &::before {
    @include mixins.p_center-v;

    display: block;

    width: 32px;
    height: 32px;

    content: "";

    border-radius: 50%;
    background-color: ds.$white;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 80% 80%;
  }
}

.pizza {
  position: relative;

  display: block;

  box-sizing: border-box;
  width: 100%;

  background-repeat: no-repeat;
  background-position: center;
  background-size: 100%;

  &--foundation--big-creamy {
    background-image: url("@/assets/img/foundation/big-creamy.svg");
  }

  &--foundation--big-tomato {
    background-image: url("@/assets/img/foundation/big-tomato.svg");
  }

  &--foundation--small-creamy {
    background-image: url("@/assets/img/foundation/small-creamy.svg");
  }

  &--foundation--small-tomato {
    background-image: url("@/assets/img/foundation/small-tomato.svg");
  }
}

.pizza__wrapper {
  width: 100%;
  padding-bottom: 100%;
}

.pizza__filling {
  position: absolute;
  top: 0;
  left: 0;

  display: block;

  width: 100%;
  height: 100%;

  background-repeat: no-repeat;
  background-position: center;
  background-size: 100%;

  &::before,
  &::after {
    display: none;

    position: absolute;
    top: 0;
    left: 0;

    width: 100%;
    height: 100%;

    content: "";

    background-image: inherit;
  }

  &--second {
    &::before {
      display: block;

      transform: rotate(45deg);
    }
  }

  &--third {
    &::before {
      display: block;

      transform: rotate(45deg);
    }

    &::after {
      display: block;

      transform: rotate(-45deg);
    }
  }
}

$fillings: "mushrooms", "cheddar", "salami", "ham", "ananas", "bacon", "onion",
  "chile", "jalapeno", "olives", "tomatoes", "salmon", "mozzarella", "parmesan",
  "blue_cheese";

@each $name in $fillings {
  .filling--#{$name}::before {
    background-image: url("@/assets/img/filling/#{$name}.svg");
  }

  .pizza__filling--#{$name} {
    background-image: url("@/assets/img/filling-big/#{$name}.svg");
  }
}

.dough__input input:focus-visible + b::before,
.diameter__input input:focus-visible + span::before,
.radio input:focus-visible + span::before {
  outline: 2px solid ds.$purple-800;
  outline-offset: 3px;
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

  .ingredients__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  }

  .ingredients__item {
    margin: 0 0 25px;
  }
}

@media (max-width: 480px) {
  .title--big {
    @include ds.b-s24-h28;
  }

  .diameter__input {
    margin-right: 5%;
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
