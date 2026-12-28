<template>
  <AppDrop
    class="pizza"
    :style="baseStyle"
    :class="'pizza--foundation--' + foundation"
    @drop="emit('add', $event)"
  >
    <div class="pizza__wrapper">
      <div
        v-for="ingredient in fillings"
        :key="ingredient.id"
        class="pizza__filling"
        :style="fillingStyle(ingredient)"
        :class="[
          'pizza__filling--' + ingredient.value,
          {
            'pizza__filling--second': ingredient.quantity === 2,
            'pizza__filling--third': ingredient.quantity === 3,
          },
        ]"
      />
    </div>
  </AppDrop>
</template>

<script setup>
import { computed } from "vue";
import AppDrop from "@/common/components/AppDrop.vue";

const props = defineProps({
  dough: { type: String, required: true },
  sauce: { type: String, required: true },
  fillings: { type: Array, required: true },
});
const emit = defineEmits(["add"]);
const foundation = computed(() => {
  const thickness = props.dough === "light" ? "small" : "big";
  return thickness + "-" + props.sauce;
});
const baseStyle = computed(() => ({
  backgroundImage:
    "url(/api/public/img/foundation/" + foundation.value + ".svg)",
}));
function fillingStyle(item) {
  return {
    backgroundImage: "url(/api/public/img/filling-big/" + item.value + ".svg)",
  };
}
</script>

<style lang="scss" scoped>
.pizza {
  position: relative;

  display: block;

  box-sizing: border-box;
  width: 100%;

  background-repeat: no-repeat;
  background-position: center;
  background-size: 100%;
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

@media (prefers-reduced-motion: no-preference) {
  .pizza__filling,
  .pizza__filling::before,
  .pizza__filling::after {
    animation: place-filling 180ms ease-out;
  }
}
@keyframes place-filling {
  from {
    opacity: 0;
    scale: 1.12;
  }
  to {
    opacity: 1;
    scale: 1;
  }
}
</style>
