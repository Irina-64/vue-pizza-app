import { useProfileStore } from "@/stores/profile";
import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";

export const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: { title: "Конструктор пиццы" },
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/LoginView.vue"),
    beforeEnter: () => (useProfileStore().isLoggedIn ? "/" : true),
    meta: { title: "Вход" },
  },
  {
    path: "/cart",
    name: "cart",
    component: () => import("@/views/CartView.vue"),
    meta: { title: "Корзина" },
  },
  {
    path: "/user",
    beforeEnter: () => (useProfileStore().isLoggedIn ? true : "/login"),
    component: () => import("@/views/UserView.vue"),
    redirect: { name: "profile" },
    children: [
      {
        path: "/profile",
        alias: "/user/profile",
        name: "profile",
        component: () => import("@/views/ProfileView.vue"),
        meta: { title: "Мои данные" },
      },
      {
        path: "/orders",
        alias: "/user/orders",
        name: "orders",
        component: () => import("@/views/OrdersView.vue"),
        meta: { title: "История заказов" },
      },
    ],
  },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
router.afterEach((to, from, failure) => {
  if (!failure) document.title = to.meta.title + " | V!U!E! Pizza";
});
export default router;
