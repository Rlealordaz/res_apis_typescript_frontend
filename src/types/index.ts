import { object, string, number, boolean, type output, array } from "zod";

export const DraftProductSchema = object({
  name: string(),
  price: number(),
});

export const ProductSchema = object({
  id: number(),
  name: string(),
  price: number(),
  availability: boolean()
    .nullable()
    .transform((val) => val ?? true),
});

export const ProductsSchema = array(ProductSchema);

export type Product = output<typeof ProductSchema>;
