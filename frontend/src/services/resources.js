import { CrudService } from "./crud";

class AddressService extends CrudService {
  constructor() {
    super("addresses");
  }
}

class DoughService extends CrudService {
  constructor() {
    super("dough");
  }
}

class IngredientService extends CrudService {
  constructor() {
    super("ingredients");
  }
}

class MiscService extends CrudService {
  constructor() {
    super("misc");
  }
}

class OrderService extends CrudService {
  constructor() {
    super("orders");
  }
}

class SauceService extends CrudService {
  constructor() {
    super("sauces");
  }
}

class SizeService extends CrudService {
  constructor() {
    super("sizes");
  }
}

export const addressService = new AddressService();
export const doughService = new DoughService();
export const ingredientService = new IngredientService();
export const miscService = new MiscService();
export const orderService = new OrderService();
export const sauceService = new SauceService();
export const sizeService = new SizeService();
