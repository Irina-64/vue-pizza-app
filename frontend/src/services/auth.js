import { http } from "./http";
export const authService = {
  async login(credentials) {
    const { token } = await http.request("POST", "/login", credentials);
    if (!token) throw new Error("Сервер не вернул токен.");
    return token;
  },
  current(token) {
    return http.request("GET", "/whoAmI", undefined, {
      Authorization: "Bearer " + token,
    });
  },
  logout() {
    return http.request("DELETE", "/logout");
  },
};
