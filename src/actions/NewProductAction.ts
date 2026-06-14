import type { ActionFunctionArgs } from "react-router-dom";
import { addProduct } from "../services/ProductService";
import { redirect } from "react-router-dom";

export async function action({ request }: ActionFunctionArgs) {
  // para obtenre los daTos del formulario, se utiliza el objeto request que se recibe como argumento en la función action. Este objeto contiene toda la información de la solicitud, incluyendo los datos del formulario enviados por el cliente. Para extraer los datos del formulario, se puede utilizar el método formData() del objeto request, que devuelve un objeto FormData con los datos del formulario. Luego, se puede convertir este objeto FormData en un objeto JavaScript utilizando Object.fromEntries(), lo que facilita el acceso a los datos del formulario en el código de la función action.
  const data = Object.fromEntries(await request.formData());

  let error = "";

  if (Object.values(data).includes("")) {
    error = "Todos los campos son obligatorios";
  }

  if (error.length) {
    return error;
  }
  await addProduct(data);

  return redirect("/");
}
