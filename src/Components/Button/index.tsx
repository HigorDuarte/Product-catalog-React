import styles from "./styles.module.css"

type Props = React.ComponentProps<"button">

export function Button({...rest}: Props){
    return(
        <button 
        type="button" 
        {...rest} 
        className={styles.componentButton}>
        </button>
    )
}