<template>
  <div class="product">
    <img
      :src="productImage"
      class="product__img"
      width="56"
      height="56"
      alt=""
    />
    <div class="product__text">
      <h2>{{ pizza.name }}</h2>
      <ul>
        <li>{{ pizza.size.name }}, на {{ doughName }} тесте</li>
        <li>Соус: {{ sauceName }}</li>
        <li v-if="filling">Начинка: {{ filling }}</li>
      </ul>
    </div>
  </div>
</template>
<script setup>
const productImage = "/api/public/img/product.svg";
import { computed } from "vue";
const props = defineProps({ pizza: { type: Object, required: true } });
const doughName = computed(() =>
  props.pizza.dough.value === "light" ? "тонком" : "толстом",
);
const sauceName = computed(() => props.pizza.sauce.name.toLowerCase());
const filling = computed(() => {
  const { fillings } = props.pizza;
  if (!fillings?.length) return "";
  return fillings
    .map(
      (item) =>
        item.name.toLowerCase() +
        (item.quantity > 1 ? " × " + item.quantity : ""),
    )
    .join(", ");
});
</script>
