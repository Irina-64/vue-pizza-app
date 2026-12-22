<template>
  <AppLayout>
    <HomeView />
  </AppLayout>
</template>

<script setup>
import AppLayout from "@/layouts/AppLayout.vue";
import HomeView from "@/views/HomeView.vue";
</script>

<style lang="scss">
@use "@/assets/scss/app";

@media (max-width: 960px) {
  body {
    min-width: 0;
  }
}
</style>
