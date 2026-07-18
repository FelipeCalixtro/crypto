export interface CoinInterface {
    id: string;
    name: string;
    symbol: string;
    current_price: number;
    price_change_percentage_24h: number | null;
    image: string;
}

export interface CoinFullInterface {
    id: string;
    name: string;
    symbol: string;
    current_price: number;
    price_change_percentage_24h: number | null;
    image: string;
}