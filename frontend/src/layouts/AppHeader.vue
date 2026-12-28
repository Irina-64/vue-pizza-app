<template>
  <header class="header">
    <div class="header__logo">
      <RouterLink
        to="/"
        class="logo"
      >
        <img
          src="@/assets/img/logo.svg"
          alt="V!U!E! Pizza logo"
          width="90"
          height="40"
        />
      </RouterLink>
    </div>
    <div class="header__cart">
      <RouterLink
        to="/cart"
        :aria-label="cartLabel"
        >{{ cart.total }} ₽</RouterLink
      >
    </div>
    <div class="header__user">
      <template v-if="profile.isLoggedIn">
        <RouterLink
          class="header__profile"
          to="/profile"
          :aria-label="profile.user.name"
        >
          <picture>
            <source
              type="image/webp"
              srcset="
                @/assets/img/users/user5.webp    1x,
                @/assets/img/users/user5@2x.webp 2x
              "
            />
            <img
              src="@/assets/img/users/user5.jpg"
              srcset="@/assets/img/users/user5@2x.jpg"
              alt=""
              width="32"
              height="32"
            />
          </picture>
          <span>{{ profile.user.name }}</span>
        </RouterLink>
        <button
          type="button"
          class="header__logout"
          :disabled="auth.pending"
          @click="logout"
        >
          Выйти
        </button>
      </template>
      <RouterLink
        v-else
        to="/login"
        class="header__login"
        >Войти</RouterLink
      >
    </div>
  </header>
</template>

<script setup>
import { computed } from "vue";
import { useCartStore } from "@/stores/cart";
import { useProfileStore } from "@/stores/profile";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
const router = useRouter();
const auth = useAuthStore();
const cart = useCartStore();
const profile = useProfileStore();

const cartLabel = computed(() => `Корзина, ${cart.total} ₽`);

async function logout() {
  await auth.logout();
  await router.replace("/");
}
</script>
<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";

.header {
  position: relative;
  z-index: 2;

  display: flex;

  padding: 0 2.12%;

  background-color: ds.$green-500;
  box-shadow: ds.$shadow-light;
}

.header__logo {
  padding-top: 10px;
  padding-bottom: 10px;
}

.header__cart {
  margin-right: 10px;
  margin-left: auto;

  a {
    @include ds.b-s16-h19;

    display: block;

    padding-top: 21px;
    padding-right: 15px;
    padding-bottom: 21px;
    padding-left: 58px;

    transition: 0.3s;

    color: ds.$white;
    background-color: ds.$green-500;
    background-image: url("@/assets/img/cart.svg");
    background-repeat: no-repeat;
    background-position: 20px center;
    background-size: 29px 27px;

    &:hover:not(:active) {
      background-color: ds.$green-400;
    }

    &:active {
      background-color: ds.$green-600;
    }

    &:focus {
      opacity: 0.5;
    }
  }
}

.header__user {
  display: flex;
  align-items: center;

  a,
  button {
    @include ds.r-s14-h16;

    display: flex;
    align-items: center;
    color: ds.$white;

    padding-top: 14px;
    padding-right: 20px;
    padding-bottom: 14px;
    padding-left: 20px;

    transition: 0.3s;

    background-color: ds.$green-500;

    &:hover:not(:active) {
      background-color: ds.$green-400;
    }

    &:active {
      background-color: ds.$green-600;
    }

    &:focus {
      opacity: 0.5;
    }
  }
}

.header__profile img {
  width: 32px;
  height: 32px;
  vertical-align: middle;
  border-radius: 50%;
  margin-right: 8px;
}
.header__logout {
  border: 0;
  cursor: pointer;
  &::before {
    display: inline-block;

    width: 32px;
    height: 32px;
    margin-right: 8px;

    content: "";
    vertical-align: middle;

    background: url(@/assets/img/login.svg) no-repeat center;
    background-size: auto 50%;
  }
}

@media (max-width: 640px) {
  .header__user .header__profile span,
  .header__logout::before {
    display: none;
  }
  .header__user .header__profile,
  .header__user .header__logout {
    padding-inline: 4px;
  }
  .header__profile img {
    margin-right: 0;
  }
}
.header__login {
  &::after {
    display: inline-block;

    width: 32px;
    height: 32px;
    margin-left: 8px;

    content: "";
    vertical-align: middle;

    background: url("@/assets/img/login.svg") no-repeat center;
    background-size: auto 50%;
  }
}

@media (max-width: 480px) {
  .header__cart {
    margin-right: 0;

    a {
      padding-right: 8px;
      padding-left: 42px;
      background-position: 6px center;
    }
  }

  .header__user a,
  .header__user button {
    padding-right: 4px;
    padding-left: 8px;
  }
}
@media (max-width: 380px) {
  .header__cart a {
    background-size: 21px 20px;
    background-position: 4px center;
    padding-inline: 30px 6px;
    white-space: nowrap;
  }
  .header__login::after {
    display: none;
  }
}
</style>
