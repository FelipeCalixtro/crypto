import { Link } from 'react-router-dom';
import type { CoinInterface } from '../interfaces/Coin.ts';
import { useState,useEffect } from 'react';

const Coin = ({id, name, symbol, current_price, price_change_percentage_24h, image}: CoinInterface) => {

    const [isFavorite, setIsFavorite] = useState <boolean> (false)
    useEffect(() => {
        const favorites = JSON.parse(
            localStorage.getItem("favorites") || "[]"
        ) as string[];
    
        setIsFavorite(favorites.includes(id));
    }, [id]);
    
    const handleFavorite = () => {
        const favorites = JSON.parse(
            localStorage.getItem("favorites") || "[]"
        ) as string[];
    
        let updatedFavorites: string[];
    
        if (favorites.includes(id)) {
            // Quitar
            updatedFavorites = favorites.filter(
                favoriteId => favoriteId !== id
            );
        } else {
            // Agregar
            updatedFavorites = [...favorites, id];
        }
    
        localStorage.setItem(
            "favorites",
            JSON.stringify(updatedFavorites)
        );
    
        setIsFavorite(updatedFavorites.includes(id));
    };
    
    return (
        <tr className="coin border-b border-gray-700">
            <td className="py-3 px-2">-</td>
            <td className="py-3 px-2">
                <Link to={`/coin/${id}`}>
                    <div className="flex items-center gap-3">
                        <img src={image} alt={symbol} className="w-10 h-10 rounded-full"/>
                        <div className="flex flex-col">
                            <span className="font-semibold text-white">{name}</span>
                            <span className="text-sm text-gray-400">
                                {symbol} · {id}
                            </span>
                        </div>
                    </div>
                </Link>
            </td>
            <td className="py-3 px-2">{current_price}</td>
            <td className="py-3 px-2">
                {price_change_percentage_24h != null
                    ? `${price_change_percentage_24h.toFixed(2)}%`
                    : 'N/A'}
            </td>
            <td className="py-3 px-2">
                <button onClick={handleFavorite}>
                    {isFavorite ? '❤️' : '🤍'}
                </button>
            </td>
        </tr>
    )
}

export default Coin;