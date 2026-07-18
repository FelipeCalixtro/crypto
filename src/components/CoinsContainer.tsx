

import { useEffect, useRef, useState } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import CoinsTable from './CoinsTable.tsx'
import {URL_API, URL_COINS} from "../constants/api"

const CoinsContainer = () => {
    const [coinsList, setCoinsList] = useState<CoinInterface[]>([])
    const [coinsListOriginal, setCoinsListOriginal] = useState<CoinInterface[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const searchInput = useRef<HTMLInputElement>(null)


    useEffect(() => {
        fetch(`${URL_API}/${URL_COINS}`)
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

    if(loading){
        return <div>Cargando ...</div>
    }

    if(error){
        return <div>{error}</div>
    }

    return (
        <>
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