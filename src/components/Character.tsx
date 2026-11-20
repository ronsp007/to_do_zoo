import styles from "./Character.module.css"

import items from "../data/characterItems.json"
import { usePlayer } from './PlayerContext';
//import type { CharacterItem } from '../types/CharacterItem';


type SvgComponentType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const svgComponents = import.meta.glob(
        "./assets/*.svg",
        {
            eager: true,
            query: "?react",
            import: "default",
        }
    );

export default function Character({}) {
    const {player} = usePlayer();
    const hat = items.find(item => item.id === player.equipped.hat.itemId);
    const animal = items.find(item => item.id === player.equipped.animal.itemId);
    const hatColor = hat ? hat.colors[player.equipped.hat.color] : "#0000000";
    const animalColor = animal ? animal.colors[player.equipped.animal.color] : "#0000000";

    const SvgComponentHat = hat ? svgComponents["./assets/"+ hat.filename ] as SvgComponentType : null;
    const SvgComponentAnimal = animal ? svgComponents["./assets/"+ animal.filename ] as SvgComponentType : null;
    
    return (
        <div className="character">
            {SvgComponentHat &&
            <SvgComponentHat className={styles.hat} style={{ color: hatColor }}/>
            }
            {SvgComponentAnimal &&
            <SvgComponentAnimal className={styles.animal} style={{ color: animalColor }}/>
            }
            
        </div>
    )
}