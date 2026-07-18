import { useEffect } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import Coin from "./Coin"   

const CoinsTable = ({coins}:{coins:CoinInterface[]}) => {
    
    useEffect(() =>{
        console.log("coinsTable renderizado")
    }, [coins.length])
    
    return(
        <table className="w-full">
            <thead className="text-left text-sm text-gray-400">
                <tr>
                    <th>Orden</th>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Cambio</th>
                    <th>Favorito</th>
                </tr>
            </thead>
            <tbody className="text-left">
                {coins.map((coin) => (
                    <Coin key={coin.id} {...coin} />
                ))}
            </tbody>
        </table>
    )
}

export default CoinsTable