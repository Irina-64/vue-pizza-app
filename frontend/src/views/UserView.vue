<template>
  <main class="layout">
    <nav
      class="layout__sidebar"
      aria-label="Личный кабинет"
    >
      <RouterLink
        to="/orders"
        active-class="layout__link--active"
        class="layout__link"
        >История заказов</RouterLink
      >
      <RouterLink
        to="/profile"
        active-class="layout__link--active"
        class="layout__link"
        >Мои данные</RouterLink
      >
    </nav>
    <RouterView />
  </main>
</template>
