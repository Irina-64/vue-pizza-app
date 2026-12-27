<template>
  <div class="counter">
    <button
      type="button"
      class="counter__button counter__button--minus"
      :aria-label="decreaseLabel"
      :disabled="modelValue <= min"
      @click="change(-1)"
    >
      <span class="visually-hidden">Меньше</span>
    </button>
    <input
      type="text"
      class="counter__input"
      :aria-label="quantityLabel"
      :value="modelValue"
      readonly
    />
    <button
      type="button"
      class="counter__button counter__button--plus"
      :class="{ 'counter__button--orange': orange }"
      :aria-label="increaseLabel"
      :disabled="modelValue >= max"
      @click="change(1)"
    >
      <span class="visually-hidden">Больше</span>
    </button>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  modelValue: { type: Number, required: true },
  label: { type: String, required: true },
  min: { type: Number, default: 0 },
  max: { type: Number, default: Infinity },
  orange: Boolean,
});
const emit = defineEmits(["update:modelValue"]);

const decreaseLabel = computed(() => "Уменьшить количество " + props.label);
const quantityLabel = computed(() => "Количество " + props.label);
const increaseLabel = computed(() => "Увеличить количество " + props.label);

function change(delta) {
  const next = props.modelValue + delta;
  if (next >= props.min && next <= props.max) emit("update:modelValue", next);
}
</script>
<style scoped lang="scss">
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";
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

  &--orange {
    background-color: ds.$orange-200;

    &:hover:not(:active):not(:disabled) {
      background-color: ds.$orange-100;
    }

    &:active:not(:disabled) {
      background-color: ds.$orange-300;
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
</style>
