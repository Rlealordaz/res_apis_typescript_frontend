import { getProducts } from "../services/ProductService";
import { type Product } from "../types/index";

export async function loader() {
  const products = await getProducts();

  return products;
}
