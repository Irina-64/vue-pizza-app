<template>
  <div class="ingredients__filling">
    <p>Начинка:</p>

    <ul class="ingredients__list">
      <li
        v-for="ingredient in items"
        :key="ingredient.id"
        class="ingredients__item"
      >
        <AppDrag
          class="filling"
          :class="'filling--' + ingredient.value"
          :payload="ingredient.id"
          :disabled="ingredient.quantity >= MAX_PORTIONS"
        >
          {{ ingredient.name }}
        </AppDrag>
        <AppCounter
          class="ingredients__counter"
          :model-value="ingredient.quantity"
          :max="MAX_PORTIONS"
          :label="portionLabel(ingredient)"
          @update:model-value="changePortions(ingredient, $event)"
        />
      </li>
    </ul>
  </div>
</template>

<script setup>
import AppCounter from "@/common/components/AppCounter.vue";
import AppDrag from "@/common/components/AppDrag.vue";
import { MAX_PORTIONS } from "./constants";

defineProps({ items: { type: Array, required: true } });
const emit = defineEmits(["add", "remove"]);

function portionLabel(ingredient) {
  return "порций: " + ingredient.name;
}
function changePortions(ingredient, quantity) {
  if (quantity === ingredient.quantity) return;
  emit(quantity > ingredient.quantity ? "add" : "remove", ingredient.id);
}
</script>

<style lang="scss" scoped>
@use "@/assets/scss/ds-system/ds";
@use "@/assets/scss/mixins/mixins";
@use "./fillings";

.ingredients__filling {
  width: 100%;

  p {
    @include ds.r-s16-h19;

    margin-top: 0;
    margin-bottom: 16px;
  }
}

.ingredients__list {
  @include mixins.clear-list;

  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
}

.ingredients__item {
  width: 100px;
  min-height: 40px;
  margin-right: 17px;
  margin-bottom: 35px;
}

.ingredients__counter {
  width: 54px;
  margin-top: 10px;
  margin-left: 36px;
}

.filling {
  @include ds.r-s14-h16;

  position: relative;

  display: block;

  padding-left: 36px;

  &::before {
    @include mixins.p_center-v;

    display: block;

    width: 32px;
    height: 32px;

    content: "";

    border-radius: 50%;
    background-color: ds.$white;
    background-repeat: no-repeat;
    background-position: center;
    background-size: 80% 80%;
  }
}

@each $name in fillings.$fillings {
  .filling--#{$name}::before {
    background-image: url("@/assets/img/filling/#{$name}.svg");
  }
}

@media (max-width: 960px) {
  .ingredients__list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  }

  .ingredients__item {
    margin: 0 0 25px;
  }
}
</style>
