<template>
  <div class="ingredients__sauce">
    <p>Основной соус:</p>

    <label
      v-for="sauce in items"
      :key="sauce.id"
      class="radio ingredients__input"
    >
      <input
        type="radio"
        name="sauce"
        class="visually-hidden"
        :value="sauce.id"
        :checked="modelValue === sauce.id"
        @change="emit('update:modelValue', sauce.id)"
      />
      <span>{{ sauce.name }}</span>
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

.radio input:focus-visible + span::before {
  outline: 2px solid ds.$purple-800;
  outline-offset: 3px;
}
</style>
