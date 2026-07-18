

import { useParams } from "react-router-dom"
import {URL_API, URL_COINS} from "../constants/api"
import { useEffect, useState } from "react"


const CoinContainer = () => {

    const [loading, setLoading] = useState<boolean>(true)
    const [coin, setCoint] = useState(null)
    const {id} = useParams()

    useEffect(() => {
        fetch(`${URL_API}/${URL_COINS}&ids=${id}`)
        .then(response => response.json())
        .then(data => {
            setCoint(data[0])
        })
        .catch(error => {
            console.error("error al obtener los datos:", error)
        })
        .finally(() => {
            setLoading(false)
        })
    }, [])     

    if(loading){
        return <div>Cargando ...</div>
    }

    return (
        <>
            <h1>Moneda</h1>
            <p>{JSON.stringify(coin)}</p>
            
        </>
    )
}

export default CoinContainer