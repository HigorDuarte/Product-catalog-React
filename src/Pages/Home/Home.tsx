import styles from "./styles.module.css"

export function Home(){
    return(
        <div className={styles.container}>
            <main>
            <h1>
                Olá, está é a página <u><abbr title="Página principal">home</abbr></u>
            </h1>
            </main>
        </div>
    )    
}