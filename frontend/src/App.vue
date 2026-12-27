<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>
<script setup>
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import AppLayout from "@/layouts/AppLayout.vue";
import EmptyLayout from "@/layouts/EmptyLayout.vue";
const route = useRoute();
const layout = computed(() =>
  route.meta.layout === "empty" ? EmptyLayout : AppLayout,
);

watch(
  () => route.path,
  () => {
    const heading = document.querySelector("#app h1");
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  },
  { flush: "post" },
);
</script>
<style lang="scss">
@use "@/assets/scss/app";

@media (max-width: 960px) {
  body {
    min-width: 0;
  }
}

#app h1:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}
</style>
