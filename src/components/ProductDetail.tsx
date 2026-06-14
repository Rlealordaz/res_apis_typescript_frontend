import { type Product } from "../types";
import { formatCurrency } from "../utils";
import { useNavigate, Form, useFetcher } from "react-router-dom";

type PorductsDetailsProps = {
  product: Product;
};

export default function ProductDetails({ product }: PorductsDetailsProps) {
  const fetcher = useFetcher();

  const isAvailable = product.availability;

  const navigate = useNavigate();

  return (
    <tr className="border-b ">
      <td className="p-3 text-lg text-gray-800">{product.name}</td>
      <td className="p-3 text-lg text-gray-800">
        {formatCurrency(product.price)}
      </td>
      <td className="p-3 text-lg text-gray-800">
        <fetcher.Form method="POST">
          <button
            type="submit"
            name="id"
            value={product.id}
            className={
              isAvailable
                ? "bg-green-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
                : "bg-red-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
            }
          >
            {" "}
            {isAvailable ? "Disponible" : "No disponible"}
          </button>
        </fetcher.Form>
      </td>
      <td className="p-3 text-lg text-gray-800">
        <div className="flex gap-2 items-center">
          <button
            onClick={() => navigate(`productos/${product.id}/editar`)}
            className="bg-indigo-600 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center"
          >
            {" "}
            Editar
          </button>
          <Form
            className="w-full"
            method="POST"
            action={`productos/${product.id}/eliminar`}
            onSubmit={(e) => {
              if (!confirm("¿Eliminar?")) {
                e.preventDefault();
              }
            }}
          >
            <input
              type="submit"
              value="Eliminar"
              className="bg-red-600 text-white rounded-lg w-full p-2 uppercase
            font-bold text-xs text-center"
            />
          </Form>
        </div>
      </td>
    </tr>
  );
}
