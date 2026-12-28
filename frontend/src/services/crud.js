import { http } from "./http";

export class CrudService {
  constructor(resource, client = http) {
    this.path = "/" + resource;
    this.client = client;
  }

  query() {
    return this.client.request("GET", this.path);
  }
  get(id) {
    return this.client.request("GET", this.path + "/" + encodeURIComponent(id));
  }
  create(data) {
    return this.client.request("POST", this.path, data);
  }
  update(id, data) {
    return this.client.request(
      "PUT",
      this.path + "/" + encodeURIComponent(id),
      data,
    );
  }
  delete(id) {
    return this.client.request(
      "DELETE",
      this.path + "/" + encodeURIComponent(id),
    );
  }
}
