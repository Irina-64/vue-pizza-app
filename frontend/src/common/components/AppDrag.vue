<template>
  <span
    :draggable="!disabled"
    @dragstart="startDrag"
  >
    <slot />
  </span>
</template>

<script setup>
import { DRAG_TYPE } from "./drag";

const props = defineProps({
  payload: { type: [Number, String], required: true },
  disabled: Boolean,
});

function startDrag(event) {
  if (props.disabled) {
    event.preventDefault();
    return;
  }
  event.dataTransfer.effectAllowed = "copy";
  event.dataTransfer.setData(DRAG_TYPE, JSON.stringify(props.payload));
}
</script>

<style scoped>
[draggable="true"] {
  cursor: grab;
  user-select: none;
}
[draggable="true"]:active {
  cursor: grabbing;
}
</style>
