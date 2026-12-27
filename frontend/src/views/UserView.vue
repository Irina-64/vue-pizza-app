<template>
  <main class="layout">
    <nav
      class="layout__sidebar"
      aria-label="Личный кабинет"
    >
      <RouterLink
        to="/"
        class="logo layout__logo"
        ><img
          src="@/assets/img/logo.svg"
          alt="V!U!E! Pizza"
          width="90"
          height="40"
      /></RouterLink>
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
    <div class="layout__content">
      <div class="layout__title">
        <h1 class="title title--big">{{ $route.meta.title }}</h1>
      </div>
      <RouterView />
    </div>
  </main>
</template>

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";
.layout__sidebar {
  position: fixed;
  z-index: 2;
  top: 0;
  left: 0;

  width: 180px;
  height: 100%;

  background-color: rgba(ds.$green-500, 0.05);
}

.layout__logo {
  display: block;

  margin-bottom: 30px;
  padding-top: 10px;
  padding-bottom: 10px;

  background-color: ds.$green-500;

  img {
    display: block;

    margin: 0 auto;
  }
}

.layout__link {
  @include ds.b-s14-h16;

  display: block;

  padding: 8px 14px;

  transition: 0.3s;

  color: ds.$black;

  &--active {
    background-color: rgba(ds.$green-500, 0.1);
  }

  &:hover {
    background-color: rgba(ds.$green-500, 0.2);
  }

  &:active {
    color: rgba(ds.$black, 0.5);
  }
}

.layout__title {
  margin-bottom: 27px;
}
.layout__content {
  padding-top: 22px;
  padding-right: 2.12%;
  padding-left: 200px;
}

@media (max-width: 760px) {
  .layout__sidebar {
    position: static;
    display: flex;
    width: auto;
    height: auto;
    flex-wrap: wrap;
  }
  .layout__link {
    flex: 1;
    text-align: center;
  }
  .layout__logo {
    display: none;
  }
  .layout__content {
    padding: 20px 16px;
  }
}
</style>
