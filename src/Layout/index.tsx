import styles from "./styles.module.css"

import { Link, Outlet } from "react-router";

export function Layout(){
    return(
        <div className={styles.container}>

        <header>
            <h2>Catálogo de Produtos</h2>

            <ul>
                <Link to="/" >Home</Link>
                <Link to="/products" >Produtos</Link>
            </ul>
        </header>

        <main className={styles.layoutMain}>
        <Outlet/>
        </main>

        <footer>
            <p>Projeto: Higor Duarte</p>
        </footer>
        </div>
    )
}