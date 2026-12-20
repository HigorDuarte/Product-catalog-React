import styles from "./styles.module.css"

import { useSearchParams, Link } from "react-router"
import { useState, useRef, useEffect } from "react"

import { products } from "../../data/products"

import { Input } from "../../Components/Input"

export function Products(){

    const [ search, setSearch ] = useState("")
    const [ searchParams ] = useSearchParams()
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        inputRef.current?.focus()
    }, [searchParams])

    const category = searchParams.get("category")

    const filteredParams = products.filter((product) => 
        product.category === category
    )
    
    const categorySearched = category ? filteredParams : products
    
    const displayList = 
    categorySearched.filter
    ((product) => 
        product.name.toLowerCase()
        .includes(search.trim().toLocaleLowerCase())
    )   
    
    return(
        <div className={styles.container}>
            <h1>Produtos</h1>

            <section>
            <Link to="/products">Todos</Link>
            <Link to="/products?category=tvs">TVs</Link>
            <Link to="/products?category=informatica">Informática</Link>
            <Link to="/products?category=eletro">Eletrodomésticos</Link>
            </section>

            <Input 
            ref={inputRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)} 
            placeholder="Algum produto em mente?">
            
            </Input>

            <main>
            {displayList.map
                ((item) => 
                    <Link to={`/products/${item.id}`} key={item.id}>
                    <li>
                        <h3>{item.name}</h3>
                        <p>R$ {item.price.toLocaleString()}</p>
                        <p>{item.category}</p>
                    </li>
                    </Link>
                )
            }
            </main>
        </div>
    )
}