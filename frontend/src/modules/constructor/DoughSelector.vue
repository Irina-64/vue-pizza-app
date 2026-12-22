<template>
  <div class="sheet__content dough">
    <label
      v-for="dough in items"
      :key="dough.id"
      class="dough__input"
      :class="`dough__input--${dough.value}`"
    >
      <input
        type="radio"
        name="dough"
        :value="dough.id"
        class="visually-hidden"
        :checked="modelValue === dough.id"
        @change="emit('update:modelValue', dough.id)"
      />
      <b>{{ dough.name }}</b>
      <span>{{ dough.description }}</span>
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

.dough__input input:focus-visible + b::before {
  outline: 2px solid ds.$purple-800;
  outline-offset: 3px;
}
</style>
