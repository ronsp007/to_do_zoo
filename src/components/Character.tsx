import styles from "./Character.module.css"

import items from "../data/characterItems.json"
import { usePlayer } from './PlayerContext';
//import type { CharacterItem } from '../types/CharacterItem';



export default function Character({}) {
    const {player} = usePlayer();
    const hat = items.find(item => item.id === player.equipped.hat);
    const animal = items.find(item => item.id === player.equipped.animal);
    
    return (
        <div className="character">
            {hat &&
            <img src={'/svg/' + hat.filename} alt="hat" className={styles.hat}/>
            }
            {animal &&
            <img src={'/svg/' + animal.filename} alt="animal" className={styles.animal}/>
            }
            
        </div>
    )
}