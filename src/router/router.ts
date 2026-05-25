import {lazy} from "react"

export const Dashboad = lazy(()=>import("../page/dashboard/Dashboard"))
export const Orders = lazy(()=>import("../page/orders/Orders"))
export const Products = lazy(()=>import("../page/products/Products"))
export const Others = lazy(()=>import("../page/others/Others"))
export const Addproducts = lazy(()=>import("../page/addproducts/Addproducts"))
export const Login = lazy(()=>import("../page/login/Login"))