

import { useEffect, useRef, useState } from "react"
import type { CoinInterface } from "../interfaces/Coin.ts"
import CoinsTable from './CoinsTable.tsx'
import {URL_API, URL_COINS} from "../constants/api.ts"

const CoinsContainer = () => {
    const [coinsList, setCoinsList] = useState<CoinInterface[]>([])
    const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const searchInput = useRef<HTMLInputElement>(null)


    useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem("favorites") || "[]")
        fetch(`${URL_API}/${URL_COINS}&ids=${favorites.join(",")}`)
        .then(response => response.json())
        .then(data => {
            setCoinsList(data)
            setCoinsListOriginal(data)
        })
        .catch(error => {
            console.error("error al obtener los datos:", error)
            setError("Error al obtener los datos")
        })
        .finally(() => {
            setLoading(false)
        })
    }, [])

    const handleSearch = () => {
        const searchValue = searchInput.current?.value || ''
        const filteredCoins = coinsListOriginal.filter((coin) => coin.name.toLowerCase().includes(searchValue.toLowerCase()))
        setCoinsList(filteredCoins)
    }
    const handleClearFavorites = () => {
        localStorage.removeItem("favorites")
        setCoinsList([])
        setCoinsListOriginal([])
        setLoading(true)
        setError(null)
    }    

    if(loading){
        return <div>Cargando ...</div>
    }

    if(error){
        return <div>{error}</div>
    }

    return (
        <>
            <button onClick={handleClearFavorites} className="btn-1 bg-red-900">Limpiar favoritos</button>
            <div className="mb-4">
                <input className="" type="text" placeholder="Buscar moneda" ref={searchInput} onChange={handleSearch}/>
            </div>

            {  coinsList.length > 0 ? 
                (
                    <CoinsTable coins={coinsList}/>
                ):
                (
                    <div className="">
                        <p>No se encontraron resultados</p>
                    </div>
                )
            }
            

            
            
        </>
    )
}

export default CoinsContainer