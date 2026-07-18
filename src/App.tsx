import { BrowserRouter, Route, Routes } from "react-router-dom"
import Layuot from "./components/Layout"
import CoinsContainer from "./components/CoinsContainer"
import CoinContainer from "./components/CoinContainer"
import WatchlistContainer from "./components/WatchlistContainer"


const App = () => {

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layuot/>}>
                    <Route index element={<CoinsContainer/>}/>
                    <Route  path="watchlist" element={<WatchlistContainer/>}/>
                    <Route  path="coin/:id" element={<CoinContainer/>}/>
                    <Route path="*" element={<h1>404 ruta no encontrada</h1>}></Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )

}

export default App