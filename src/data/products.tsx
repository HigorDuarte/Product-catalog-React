export type Product = {
    id: number
    name: string
    category: string
    price: number
} 

export const products: Product[] = [
    { id: 1, name: "TV 50\"", category: "tvs", price: 2499},
    { id: 2, name: "TV 32\"", category: "tvs", price: 1299},
    { id: 3, name: "Notebook", category: "informatica", price: 3499},
    { id: 4, name: "Mouse", category: "informatica", price: 149},
    { id: 5, name: "Geladeira", category: "eletro", price: 3899},
    { id: 6, name: "Fogão", category: "eletro", price: 1799},
]