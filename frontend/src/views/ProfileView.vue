<template>
  <div>
    <div
      v-if="user"
      class="user"
    >
      <picture>
        <source
          type="image/webp"
          srcset="
            @/assets/img/users/user5@2x.webp 1x,
            @/assets/img/users/user5@4x.webp 2x
          "
        />
        <img
          src="@/assets/img/users/user5@2x.jpg"
          srcset="@/assets/img/users/user5@4x.jpg"
          alt=""
          width="72"
          height="72"
        />
      </picture>
      <div class="user__name">
        <span>{{ user.name }}</span>
      </div>
      <p
        v-if="phoneHref"
        class="user__phone"
      >
        Контактный телефон: <a :href="phoneHref">{{ user.phone }}</a>
      </p>
    </div>

    <div
      v-for="(address, index) in addresses"
      :key="address.id"
      class="layout__address"
    >
      <div class="sheet address-form">
        <div class="address-form__header">
          <b>Адрес №{{ index + 1 }}. {{ address.name }}</b>
          <div class="address-form__edit">
            <button
              type="button"
              class="icon"
              @click="profile.editAddress(address)"
            >
              <span class="visually-hidden">Изменить адрес</span>
            </button>
          </div>
        </div>
        <p>
          {{ address.street }}, д. {{ address.building
          }}<template v-if="address.flat">, кв. {{ address.flat }}</template>
        </p>
        <small v-if="address.comment">{{ address.comment }}</small>
      </div>
    </div>

    <div
      v-if="draft"
      class="layout__address"
    >
      <form
        class="address-form address-form--opened sheet"
        @submit.prevent="profile.saveAddress"
      >
        <div class="address-form__header">
          <b>{{ formTitle }}</b>
        </div>

        <div class="address-form__wrapper">
          <div class="address-form__input">
            <label class="input">
              <span>Название адреса*</span>
              <input
                v-model.trim="draft.name"
                type="text"
                name="addr-name"
                placeholder="Введите название адреса"
                required
              />
            </label>
          </div>
          <div class="address-form__input address-form__input--size--normal">
            <label class="input">
              <span>Улица*</span>
              <input
                v-model.trim="draft.street"
                type="text"
                name="addr-street"
                placeholder="Введите название улицы"
                required
              />
            </label>
          </div>
          <div class="address-form__input address-form__input--size--small">
            <label class="input">
              <span>Дом*</span>
              <input
                v-model.trim="draft.building"
                type="text"
                name="addr-house"
                placeholder="Введите номер дома"
                required
              />
            </label>
          </div>
          <div class="address-form__input address-form__input--size--small">
            <label class="input">
              <span>Квартира</span>
              <input
                v-model.trim="draft.flat"
                type="text"
                name="addr-apartment"
                placeholder="Введите № квартиры"
              />
            </label>
          </div>
          <div class="address-form__input">
            <label class="input">
              <span>Комментарий</span>
              <input
                v-model.trim="draft.comment"
                type="text"
                name="addr-comment"
                placeholder="Введите комментарий"
              />
            </label>
          </div>
        </div>

        <div class="address-form__buttons">
          <button
            v-if="draft.id"
            type="button"
            class="button button--transparent"
            @click="removeAddress(draft.id)"
          >
            Удалить
          </button>
          <button
            type="button"
            class="button button--transparent"
            @click="profile.draft = null"
          >
            Отмена</button
          ><button
            type="submit"
            class="button"
          >
            Сохранить
          </button>
        </div>
      </form>
    </div>

    <div
      v-else
      class="layout__button"
    >
      <button
        type="button"
        class="button button--border"
        @click="profile.editAddress()"
      >
        Добавить новый адрес
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { useProfileStore } from "@/stores/profile";
import { useCartStore } from "@/stores/cart";
const profile = useProfileStore();
const cart = useCartStore();
const { user, addresses, draft } = storeToRefs(profile);

const formTitle = computed(() =>
  draft.value?.id ? "Изменить адрес" : "Новый адрес",
);
const phoneHref = computed(() => {
  const phone = user.value?.phone?.replace(/[\s()-]/g, "");
  return phone ? "tel:" + phone : null;
});

function removeAddress(id) {
  if (cart.addressId === id) cart.selectDelivery("pickup");
  profile.removeAddress(id);
}
</script>
<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";

.layout__button {
  margin-top: 40px;

  button {
    padding: 12px 23px;
  }
}

.layout__address {
  margin-top: 16px;
}
.user {
  display: flex;
  align-items: center;
  flex-wrap: wrap;

  margin-bottom: 33px;
}

.user__name {
  @include ds.b-s20-h23;

  margin-left: 30px;

  span {
    display: inline-block;

    vertical-align: middle;
  }
}

.user__button {
  display: inline-block;

  cursor: pointer;
  vertical-align: middle;
}

.user__phone {
  @include ds.b-s16-h19;

  width: 100%;
  margin-top: 20px;

  a {
    color: inherit;
    text-decoration: underline;
    font-weight: 400;
  }
}

.address-form {
  position: relative;

  padding-top: 0;
  padding-bottom: 26px;

  &--opened {
    .address-form__header {
      padding: 16px;
    }
  }

  p {
    @include ds.r-s16-h19;

    margin-top: 0;
    margin-bottom: 16px;
    padding: 0 16px;
  }

  small {
    @include ds.l-s11-h13;

    display: block;

    padding: 0 16px;
  }
}

.address-form__wrapper {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;

  width: 80%;
  padding: 16px;
}

.address-form__input {
  width: 100%;
  margin-bottom: 16px;

  &--size {
    &--normal {
      width: 60.5%;
    }

    &--small {
      width: 18%;
    }
  }
}

.address-form__buttons {
  display: flex;
  justify-content: flex-end;

  padding: 0 16px;

  button {
    margin-left: 16px;
    padding: 16px 27px;
  }
}

.address-form__header {
  @include ds.b-s14-h16;

  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 21px;
  padding: 10px 16px;

  border-bottom: 1px solid rgba(ds.$green-500, 0.1);
}

.icon {
  display: block;
  overflow: hidden;

  width: 32px;
  height: 32px;

  transition: 0.3s;

  border: none;
  border-radius: 50%;
  outline: none;
  background-color: ds.$white;
  background-image: url("@/assets/img/edit.svg");
  background-repeat: no-repeat;
  background-position: center;

  &:hover {
    box-shadow: ds.$shadow-light;
  }

  &:active {
    box-shadow: ds.$shadow-large;
  }

  &:focus {
    box-shadow: ds.$shadow-regular;
  }
}
@media (max-width: 760px) {
  .address-form__wrapper {
    width: auto;
  }
  .address-form__input--size--normal {
    width: 100%;
  }
  .address-form__input--size--small {
    width: 48%;
  }
  .address-form__buttons {
    flex-wrap: wrap;
    gap: 12px;
  }
  .address-form__buttons button {
    margin: 0;
    padding: 12px;
  }
  .user__name {
    margin-left: 12px;
  }
}
</style>
