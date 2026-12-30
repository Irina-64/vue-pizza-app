<template>
  <main class="sign-form">
    <RouterLink
      to="/"
      class="close close--white"
    >
      <span class="visually-hidden">Закрыть форму авторизации</span>
    </RouterLink>
    <div class="sign-form__title">
      <h1 class="title title--small">Авторизуйтесь на сайте</h1>
    </div>
    <form
      novalidate
      @submit.prevent="login"
    >
      <p
        v-if="auth.error"
        role="alert"
      >
        {{ auth.error }}
      </p>
      <div class="sign-form__input">
        <label class="input">
          <span>E-mail</span>
          <input
            type="email"
            name="email"
            required
            autocomplete="username"
            :aria-invalid="!!emailError"
            aria-describedby="email-error"
            placeholder="example@mail.ru"
          /> </label
        ><small
          id="email-error"
          role="alert"
          >{{ emailError }}</small
        >
      </div>

      <div class="sign-form__input">
        <label class="input">
          <span>Пароль</span>
          <input
            type="password"
            name="pass"
            required
            autocomplete="current-password"
            :aria-invalid="!!passwordError"
            aria-describedby="password-error"
            placeholder="***********"
          /> </label
        ><small
          id="password-error"
          role="alert"
          >{{ passwordError }}</small
        >
      </div>
      <button
        type="submit"
        :disabled="auth.pending"
        class="button"
      >
        Войти
      </button>
    </form>
  </main>
</template>

<script setup>
import { useRouter } from "vue-router";
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
const router = useRouter();
const auth = useAuthStore();
const emailError = ref("");
const passwordError = ref("");
async function login(event) {
  const { email, pass } = event.currentTarget.elements;
  emailError.value = email.validity.valid
    ? ""
    : "Введите корректный адрес электронной почты.";
  passwordError.value = pass.value ? "" : "Введите пароль.";
  auth.error = "";
  if (emailError.value || passwordError.value) return;
  if (await auth.login({ email: email.value.trim(), password: pass.value }))
    await router.replace("/");
}
</script>
<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";
.sign-form {
  @include mixins.pf_center-all;

  z-index: 10;

  display: block;

  box-sizing: border-box;
  width: 455px;
  padding-top: 146px;
  padding-right: 32px;
  padding-bottom: 32px;
  padding-left: 32px;

  background: ds.$white url("@/assets/img/popup.svg") no-repeat center top;
  box-shadow: ds.$shadow-light;

  button {
    margin: 0 auto;
    padding: 16px 14px;
  }
}

.sign-form__title {
  margin-bottom: 24px;

  text-align: center;
}

.sign-form__input {
  margin-bottom: 16px;
}

.close {
  position: absolute;
  top: 16px;
  right: 16px;

  width: 25px;
  height: 25px;

  cursor: pointer;
  transition: 0.3s;
  text-decoration: none;

  color: ds.$black;
  border-radius: 50%;
  outline: none;

  &::before,
  &::after {
    position: absolute;
    top: 50%;
    left: 50%;

    width: 25px;
    height: 2px;

    content: "";

    border-radius: 2px;
    background-color: ds.$black;
  }

  &::before {
    transform: translate(-50%, -50%) rotate(-45deg);
  }

  &::after {
    transform: translate(-50%, -50%) rotate(45deg);
  }

  &:hover {
    opacity: 0.8;
  }

  &:active {
    opacity: 0.5;
  }

  &:focus {
    &::before,
    &::after {
      background-color: ds.$orange-100;
    }
  }

  &--white {
    &::before,
    &::after {
      background-color: ds.$white;
    }
  }
}
.sign-form {
  max-width: calc(100% - 24px);
  max-height: calc(100vh - 24px);
  overflow: auto;
}
</style>
