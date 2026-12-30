const key = "vue-pizza:token";
export const tokenService = {
  read() {
    return localStorage.getItem(key);
  },
  save(token) {
    localStorage.setItem(key, token);
  },
  clear() {
    localStorage.removeItem(key);
  },
};
