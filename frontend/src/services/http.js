import { tokenService } from "./token";
import axios from "axios";

export class ApiError extends Error {
  constructor(status) {
    super(
      status
        ? "Сервер отклонил запрос. Код " + status
        : "Нет ответа от сервера. Проверьте подключение.",
    );
    this.name = "ApiError";
    this.status = status;
  }
}

export class HttpService {
  constructor(client = axios.create({ baseURL: "/api", timeout: 10000 })) {
    this.client = client;
  }

  async request(method, url, data, headers) {
    const token = this.sessionActive === false ? null : tokenService.read();
    const protectedPath = ["/orders", "/addresses", "/logout"].includes(
      url.split("/").slice(0, 2).join("/"),
    );
    if (token && protectedPath) headers = { Authorization: "Bearer " + token };
    try {
      const response = await this.client.request({
        method,
        url,
        data,
        headers,
      });
      return response.data;
    } catch (error) {
      if (!axios.isAxiosError(error)) throw error;
      const status = error.response?.status;
      if (
        status === 401 &&
        protectedPath &&
        token &&
        token === tokenService.read()
      )
        this.onExpired?.();
      throw new ApiError(status);
    }
  }
}

export const http = new HttpService();
