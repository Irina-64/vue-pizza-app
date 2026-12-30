import { createApp } from "vue";
import { createPinia } from "pinia";

import router from "./router";
import App from "./App.vue";

import { http } from "@/services/http";
import { useAuthStore } from "@/stores/auth";
const app = createApp(App);

app.use(createPinia());

http.onExpired = () => {
  const auth = useAuthStore();
  auth.clear();
  auth.error = "Сеанс истёк. Войдите снова.";
  router.replace("/login");
};
app.use(router);
app.mount("#app");
