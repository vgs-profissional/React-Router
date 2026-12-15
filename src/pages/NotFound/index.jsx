import { Link } from "../../components/Link"
import style from './NotFound.module.css'
export const NotFound = () => {
    return (
        <main className={style.main}>
            <h1>404 - Ops, estamos perdidos</h1>
            <p>Não conseguimos encontrar o que você está procurando.</p>
            <Link>Informações</Link>
            <Link href={'/'}>Voltar ao inicio</Link>
        </main >
    )
}