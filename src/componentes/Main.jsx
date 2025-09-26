import styles from './../css/Main.module.css'
import ContenedorAzul from './ContenedorAzul'
import ContenedorVerde from './ContenedorVerde'
const Main =()=> { return(
    <div className={styles.main}>
        <ContenedorAzul/>
        <ContenedorAzul/>
        <ContenedorAzul/>
        <ContenedorVerde/>
    </div>
)}

export default Main