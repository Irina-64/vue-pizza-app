<template>
  <div
    @dragover.prevent
    @drop.prevent="onDrop"
  >
    <slot />
  </div>
</template>

<script setup>
import { DRAG_TYPE } from "./drag";

const emit = defineEmits(["drop"]);

function onDrop(event) {
  const data = event.dataTransfer.getData(DRAG_TYPE);
  if (!data) return;
  let payload;
  try {
    payload = JSON.parse(data);
  } catch {
    return;
  }
  if (typeof payload === "number" || typeof payload === "string") {
    emit("drop", payload);
  }
}
</script>
