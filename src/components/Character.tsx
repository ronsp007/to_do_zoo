import styles from "./Character.module.css"

import clothes from "../data/characterItems.json"

export default function Character({}) {
    
    return (
        <div>
            <img src={'/svg/' + clothes.items[0].filename} alt="hat" className={styles.hat}/>
        </div>
    )
}