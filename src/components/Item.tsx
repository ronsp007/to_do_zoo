import styles from './Item.module.css';
import { usePlayer } from './PlayerContext';
import type { CharacterItem } from '../types/CharacterItem';
import React from 'react';

// creates interface for item props
interface ItemProps {
    item: CharacterItem;
    onAnimate: () => void;
}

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

// for displaying an item in the store
function Item( {item, onAnimate}: ItemProps ) {
    const { player, buyItem, equipItem, setItemColor } = usePlayer();
    // checks if item is owned
    const owned = player.ownedItems.includes(item.id);
    // checks if item is equipped and the color
    const equipped = player.equipped[item.type].itemId === (item.id);
    const itemColor = player.equipped[item.type].color;

    // imports the image as an svg component
    const SvgComponent = svgComponents["./assets/"+item.filename] as SvgComponentType;

    // for extending class in css
    const stateClass = 
        !owned ? styles.notOwned :
        equipped ? styles.equipped :
        styles.owned;

    const canAfford = player.coins >= item.price;

    return (
        <div>
            {/* extends css class to avoid repetition and renders elements conditionally */}
            <div className={`${styles.itembox} ${stateClass}`}>
                {!equipped ? (
                    <SvgComponent className={styles.image} style={{color: item.colors[0]}}/>
                ) : (
                    <SvgComponent className={styles.image} style={{color: item.colors[itemColor]}}/>
                )}
                
                {equipped && (
                    <div className={styles.colorbuttons}>
                        {item.colors.map((color, index) => (
                            <button
                                key={color}
                                className={item.colors[itemColor] === color ? styles.active : ""}
                                style={{ background: color }}
                                onClick={() => setItemColor(item.type, index)}
                            />
                        ))}
                    </div>
                )}
                {!owned ? (
                    <button
                        className={canAfford ? styles.purchase : styles.unable}
                        onClick={() => {
                            if (canAfford) {
                                buyItem(item.id, item.price); 
                                onAnimate();
                            }
                        }}
                    >Buy for {item.price} coins</button>
                ) : equipped ? (
                    <button className={styles.purchase}>Equipped!</button>
                ) : (
                    <button 
                        onClick={() => equipItem(item.id, item.type)}
                        className={styles.purchase}>Equip</button>
                )}
            </div>
            

        </div>
    );
}

export default Item;