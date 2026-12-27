<template>
  <div class="ingredients__filling">
    <p>Начинка:</p>

    <ul class="ingredients__list">
      <li
        v-for="ingredient in items"
        :key="ingredient.id"
        class="ingredients__item"
      >
        <AppDrag
          class="filling"
          :class="'filling--' + ingredient.value"
          :payload="ingredient.id"
          :disabled="ingredient.quantity >= MAX_PORTIONS"
        >
          {{ ingredient.name }}
        </AppDrag>
        <div class="counter counter--orange ingredients__counter">
          <button
            type="button"
            class="counter__button counter__button--minus"
            :aria-label="decreaseLabel(ingredient)"
            :disabled="ingredient.quantity === 0"
            @click="emit('remove', ingredient.id)"
          >
            <span class="visually-hidden">Меньше</span>
          </button>
          <input
            type="text"
            name="counter"
            class="counter__input"
            :aria-label="quantityLabel(ingredient)"
            :value="ingredient.quantity"
            readonly
          />
          <button
            type="button"
            class="counter__button counter__button--plus"
            :disabled="ingredient.quantity >= MAX_PORTIONS"
            :aria-label="increaseLabel(ingredient)"
            @click="emit('add', ingredient.id)"
          >
            <span class="visually-hidden">Больше</span>
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import AppDrag from "@/common/components/AppDrag.vue";
import { MAX_PORTIONS } from "./constants";

defineProps({ items: { type: Array, required: true } });
const emit = defineEmits(["add", "remove"]);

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
@use "./fillings";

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

@each $name in fillings.$fillings {
  .filling--#{$name}::before {
    background-image: url("@/assets/img/filling/#{$name}.svg");
  }
}

@media (max-width: 960px) {
  .ingredients__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  }

  .ingredients__item {
    margin: 0 0 25px;
  }
}
</style>
