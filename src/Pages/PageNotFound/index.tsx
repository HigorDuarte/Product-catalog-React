import { Link } from "react-router";

export function PageNotFound(){
    return(
        <div>
            <p>Página não encontrada</p>
            <Link to="/">Voltar</Link>
        </div>
    )
}