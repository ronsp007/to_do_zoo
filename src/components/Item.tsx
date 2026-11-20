import styles from './Item.module.css';
import { usePlayer } from './PlayerContext';
import type { CharacterItem } from '../types/CharacterItem';

import React from 'react';

interface ItemProps {
    item: CharacterItem;
}

type SvgComponentType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const svgComponents = import.meta.glob(
        "./assets/*.svg",
        {
            eager: true,
            query: "?react",
            import: "default",
        }
    );

function Item( {item}: ItemProps ) {
    const { player, buyItem, equipItem, setItemColor } = usePlayer();
    const owned = player.ownedItems.includes(item.id);
    const equipped = player.equipped[item.type].itemId === (item.id);
    const itemColor = player.equipped[item.type].color;

    const SvgComponent = svgComponents["./assets/"+item.filename] as SvgComponentType;

    console.log(Object.keys(SvgComponent));
    console.log(Object.keys(svgComponents));
    console.log(item.filename); 
    console.log(SvgComponent);

    return (
        <div>
            {owned ? (
                equipped ? (
                <div className={styles.equipped}>
                    <SvgComponent className={styles.image} style={{color: item.colors[itemColor]}}/>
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
                    <button className={styles.purchase}>Equipped!</button>
                </div>
                ) : (
                <div className={styles.owned}>
                    <SvgComponent className={styles.image} style={{color: item.colors[0]}}/>
                    <button onClick={() => equipItem(item.id, item.type)} className={styles.purchase}>Equip</button>
                </div>
                )
                
            ) : (
                <div className={styles.notOwned}>
                    <SvgComponent className={styles.image} style={{color: item.colors[0]}}/>
                    <button onClick={() => buyItem(item.id, item.price)} className={styles.purchase}>Köp för {item.price} pengar</button>
                </div>
            )
            }

        </div>
    );
}

export default Item;