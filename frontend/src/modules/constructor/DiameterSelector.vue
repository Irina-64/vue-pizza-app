<template>
  <div class="sheet__content diameter">
    <label
      v-for="size in items"
      :key="size.id"
      class="diameter__input"
      :style="{ '--icon': size.icon }"
      :class="`diameter__input--${size.value}`"
    >
      <input
        type="radio"
        name="diameter"
        :value="size.id"
        class="visually-hidden"
        :checked="modelValue === size.id"
        @change="emit('update:modelValue', size.id)"
      />
      <span>{{ size.name }}</span>
    </label>
  </div>
</template>

<script setup>
defineProps({
  items: { type: Array, required: true },
  modelValue: { type: Number, required: true },
});
const emit = defineEmits(["update:modelValue"]);
</script>

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";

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
      background-image: var(--icon);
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

@media (max-width: 480px) {
  .diameter__input {
    margin-right: 5%;
  }
}
.diameter__input input:focus-visible + span::before {
  outline: 2px solid ds.$purple-800;
  outline-offset: 3px;
}
</style>
