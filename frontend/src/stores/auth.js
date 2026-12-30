import { http } from "@/services/http";
import { defineStore } from "pinia";
import { authService } from "@/services/auth";
import { tokenService } from "@/services/token";
import { useProfileStore } from "./profile";
import { useCartStore } from "./cart";

export const useAuthStore = defineStore("auth", {
  state: () => ({ ready: false, pending: false, error: "" }),
  getters: { isLoggedIn: () => useProfileStore().isLoggedIn },
  actions: {
    accept(user) {
      http.sessionActive = true;
      const profile = useProfileStore();
      profile.$reset();
      profile.user = user;
      const cart = useCartStore();
      if (!cart.phone) cart.phone = user.phone || "";
      this.ready = true;
      this.error = "";
    },
    clear() {
      tokenService.clear();
      useProfileStore().$reset();
      const cart = useCartStore();
      cart.phone = "";
      cart.selectDelivery("pickup");
      this.ready = true;
    },
    async restore() {
      if (this.ready) return;
      const token = tokenService.read();
      try {
        if (token) this.accept(await authService.current(token));
      } catch (error) {
        if (error.status === 401) this.clear();
        else {
          http.sessionActive = false;
          this.error =
            "Не удалось проверить вход. Обновите страницу или войдите снова.";
        }
      } finally {
        this.ready = true;
      }
    },
    async login(credentials) {
      if (this.pending) return false;
      this.pending = true;
      this.error = "";
      try {
        const token = await authService.login(credentials);
        const user = await authService.current(token);
        tokenService.save(token);
        this.accept(user);
        return true;
      } catch (error) {
        this.error = [400, 401].includes(error.status)
          ? "Проверьте почту и пароль."
          : "Не удалось войти. Повторите попытку.";
        return false;
      } finally {
        this.pending = false;
      }
    },
    async logout() {
      if (this.pending) return;
      this.pending = true;
      try {
        await authService.logout();
      } catch {
        this.error =
          "Сервер не подтвердил выход. Сеанс на устройстве завершён.";
      } finally {
        this.clear();
        this.pending = false;
      }
    },
  },
});
