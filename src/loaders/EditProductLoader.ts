import { type LoaderFunctionArgs } from "react-router-dom";
import { getProductById } from "../services/ProductService";

export async function loader({ params }: LoaderFunctionArgs) {
  if (params.id !== undefined) {
    const product = await getProductById(+params.id);
    if (!product) {
      throw new Response("", { status: 404, statusText: "No Encontrado" });
    }
    return product;
  }
}
