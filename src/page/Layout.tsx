import Header from "../model/header/Header"
import Sidebar from "../model/sidebar/Sidebar"
import { Outlet } from "react-router-dom"

const Layout = () => {
  return (
    <>
        <Header/>
        <div className="flex min-h-[calc(100vh-64px)]">
            <Sidebar/>
            <main className="flex-1 overflow-auto bg-gray-50">
                <Outlet/>
            </main>
        </div>
    </>
  )
}

export default Layout