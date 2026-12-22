<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>
<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import AppLayout from "@/layouts/AppLayout.vue";
import EmptyLayout from "@/layouts/EmptyLayout.vue";
const route = useRoute();
const layout = computed(() =>
  route.meta.layout === "empty" ? EmptyLayout : AppLayout,
);
</script>
<style lang="scss">
@use "@/assets/scss/app";

@media (max-width: 960px) {
  body {
    min-width: 0;
  }
}
</style>
