import styles from "./Character.module.css"
import {items} from "../data/characterItems.ts"
import { usePlayer } from './PlayerContext';
import type { ItemType } from "../types/CharacterItem";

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

const equippedTypes: (ItemType)[] = [
    "tail",
    "body",
    "ears",
    "head",
    "nose",
    "eyes",
    "hat",
    "neckwear"
]

// for displaying the character with all equipped items
export default function Character({}) {
    const {player} = usePlayer();
    // finds equipped items, their colors and imports them as SVGs
    function getEquippedItem(type: ItemType) {
        const equipped = player.equipped[type];
        const item = items.find(item => item.id === equipped.itemId);
        const color = item?.colors[equipped.color] ?? "#000000"
        const SvgComponent = item ? svgComponents[`./assets/${item.filename}`] as SvgComponentType : null;

        return { item, color, SvgComponent };
    };
    
    return (
        <div className={styles.character}>
            {equippedTypes.map(type => {
                const equipped = getEquippedItem(type);
                if (!equipped.SvgComponent) return null;
                return (
                    <equipped.SvgComponent
                        key={type}
                        className={styles[type]}
                        style={{ color: equipped.color }}
                    />
                );
            })}
            
            
        </div>
    )
}