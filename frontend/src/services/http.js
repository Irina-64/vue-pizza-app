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
      throw new ApiError(error.response?.status);
    }
  }
}

export const http = new HttpService();
