import { Outlet } from "react-router-dom"
import Header from "./Header"

const Layout = () => {
    return(
        <>
            <Header />
            <main className="p-6">
                <h1 className="text-2xl font-bold mb-4">Lista de monedas</h1>
                <Outlet/>
            </main>
        </>
    )
}

export default Layout