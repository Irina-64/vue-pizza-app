<template>
  <AppDrop
    class="pizza"
    :style="baseStyle"
    :class="'pizza--foundation--' + foundation"
    @drop="emit('add', $event)"
  >
    <TransitionGroup
      tag="div"
      name="portion"
      class="pizza__wrapper"
    >
      <div
        v-for="portion in portions"
        :key="portion.key"
        class="pizza__filling"
        :class="'pizza__filling--' + portion.value"
        :style="portion.style"
      />
    </TransitionGroup>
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
const angles = [0, 45, -45];
const portions = computed(() =>
  props.fillings.flatMap(({ id, value, quantity }) =>
    angles.slice(0, quantity).map((angle) => ({
      key: id + ":" + angle,
      value,
      style: {
        backgroundImage: "url(/api/public/img/filling-big/" + value + ".svg)",
        transform: "rotate(" + angle + "deg)",
      },
    })),
  ),
);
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
}

@media (prefers-reduced-motion: no-preference) {
  .portion-enter-active {
    transition:
      opacity 180ms ease-out,
      scale 180ms ease-out;
  }
  .portion-enter-from {
    opacity: 0;
    scale: 1.15;
  }
}
</style>
