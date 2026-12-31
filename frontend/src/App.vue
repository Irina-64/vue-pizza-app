<template>
  <main
    v-if="!data.ready"
    class="catalog-status"
  >
    <template v-if="data.error"
      ><p role="alert">{{ data.error }}</p>
      <button
        class="button"
        type="button"
        @click="data.load()"
      >
        Повторить загрузку
      </button></template
    >
    <p
      v-else
      role="status"
    >
      Загружаем меню…
    </p>
  </main>
  <component
    :is="layout"
    v-else
  >
    <p
      v-if="profile.loading"
      role="status"
    >
      Загружаем данные профиля…
    </p>
    <div
      v-if="profile.error"
      role="alert"
    >
      {{ profile.error }}
      <button
        v-if="!profile.loaded"
        type="button"
        @click="profile.load()"
      >
        Повторить загрузку
      </button>
    </div>
    <RouterView v-slot="{ Component }">
      <div
        :key="route.path"
        class="route-page"
      >
        <component :is="Component" />
      </div>
    </RouterView>
  </component>
</template>
<script setup>
import { computed, watch } from "vue";
import { useRoute } from "vue-router";
import AppLayout from "@/layouts/AppLayout.vue";
import EmptyLayout from "@/layouts/EmptyLayout.vue";
import { useDataStore } from "@/stores/data";
import { useProfileStore } from "@/stores/profile";
const data = useDataStore();
const profile = useProfileStore();
data.load();
watch(
  () => data.ready && profile.user,
  (user) => {
    if (user) profile.load();
  },
  { immediate: true },
);
const route = useRoute();
const layout = computed(() =>
  route.meta.layout === "empty" ? EmptyLayout : AppLayout,
);

watch(
  [() => route.path, () => data.ready],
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

.route-page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
@media (prefers-reduced-motion: no-preference) {
  .route-page {
    animation: slide-in 180ms ease-out;
  }
}
@keyframes slide-in {
  from {
    transform: translateY(-10px);
    opacity: 0;
  }
}

.catalog-status {
  margin: 3rem auto;
  text-align: center;
}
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
