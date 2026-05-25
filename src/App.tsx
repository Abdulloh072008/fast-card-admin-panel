import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./page/Layout"
import { Addproducts, Dashboad, Login, Orders, Others, Products } from "./router/router"
import { Toaster } from "./components/ui/sonner"

const App = () => {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <div className="p-10 text-center">Something went wrong. Please refresh.</div>,
      children: [
        {
          path: "dashboard",
          element: <Dashboad />,
        },
        {
          path: "/orders",
          element: <Orders />
        },
        {
          path: "/products",
          element: <Products />
        },
        {
          path: "/others",
          element: <Others />
        },
        {
          path: "/addproduct",
          element: <Addproducts />
        },
      ]
    },
    {
      index: true,
      element: <Login />
    }
  ])
  return (
    <>
      <Toaster />
      <RouterProvider router={route} />
    </>
  )
}

export default App