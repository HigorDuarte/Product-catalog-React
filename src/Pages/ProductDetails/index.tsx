import styles from "./styles.module.css"

import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";

import { products } from "../../data/products"
import { Button } from "../../Components/Button";

const STORAGE_KEY = "@id-list:id";

export function ProductDetails(){
    const [favorite, setFavorite] = useState<number[]>(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        
        return saved ? JSON.parse(saved) : []
    })

    const navigate = useNavigate()
    
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorite))
    },[favorite])
    
    const { id } = useParams()

    const product = products.find((item) => item.id === Number(id)) 

    if(!product){
        return `Produto não encontrado`
    }

    function handleToggleFavorite(id: number){
        setFavorite((prev) => prev.includes(id) 
        ? prev.filter((favId) => favId !== id)
        : [...prev, id]
    )}
    
    return(
        <div className={styles.container}>
            <main>
            <h1>{product.name}</h1>
            <p><span>Preço:</span> R${product.price.toFixed(2)}</p>
            <p><span>Categoria:</span> {product.category}</p>
            <div>

            <Button onClick={() => handleToggleFavorite(Number(id))}>
                {favorite.includes(product.id) 
                ? "item favoritado"
                : "favoritar"
            }
            </Button>
            <Button onClick={() => navigate(-1)}>
                Voltar
            </Button>
            </div>

            </main>
        </div>
    )
}