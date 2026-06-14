import { createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import Products from "./views/Products";
import { loader as productsLoader } from "./loaders/productsLoader";
import NewProduct from "./views/NewProduct";
import { action as newProductAction } from "./actions/NewProductAction";
import EditProduct from "./views/EditProduct";
import { loader as editProductLoader } from "./loaders/EditProductLoader";
import { action as editProductAction } from "./actions/EditProductAction";
import { action as DeleteProductAction } from "./actions/DeleteAction";
import { action as UpdateAvailabilityAction } from "./actions/UpdateAvailabilityAction";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        element: <Products />,
        index: true,
        loader: productsLoader,
        action: UpdateAvailabilityAction,
      },
      {
        path: "productos/nuevo",
        element: <NewProduct />,
        action: newProductAction,
      },
      {
        path: "productos/:id/editar",
        element: <EditProduct />,
        loader: editProductLoader,
        action: editProductAction,
      },
      {
        path: "productos/:id/eliminar",
        action: DeleteProductAction,
      },
      {
        path: "productos/:id/disponibilidad",
        action: UpdateAvailabilityAction,
      },
    ],
  },
]);

export default router;
