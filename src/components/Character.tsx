import styles from "./Character.module.css"
import items from "../data/characterItems.json"
import { usePlayer } from './PlayerContext';

// used for setting type to svg element
type SvgComponentType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// imports the images as svg elements, for allowing recoloring
const svgComponents = import.meta.glob(
        "./assets/*.svg",
        {
            eager: true,
            query: "?react",
            import: "default",
        }
    );

// for displaying the character with all equipped items
export default function Character({}) {
    const {player} = usePlayer();
    // finds equipped items and their colors
    const hat = items.find(item => item.id === player.equipped.hat.itemId);
    const animal = items.find(item => item.id === player.equipped.animal.itemId);
    const hatColor = hat ? hat.colors[player.equipped.hat.color] : "#0000000";
    const animalColor = animal ? animal.colors[player.equipped.animal.color] : "#0000000";

    // imports their images as svg components
    const SvgComponentHat = hat ? svgComponents["./assets/"+ hat.filename ] as SvgComponentType : null;
    const SvgComponentAnimal = animal ? svgComponents["./assets/"+ animal.filename ] as SvgComponentType : null;
    
    return (
        <div className="character">
            {/* checks if there is an item of each type and displays them */}
            {SvgComponentHat &&
            <SvgComponentHat className={styles.hat} style={{ color: hatColor }}/>
            }
            {SvgComponentAnimal &&
            <SvgComponentAnimal className={styles.animal} style={{ color: animalColor }}/>
            }
            
        </div>
    )
}