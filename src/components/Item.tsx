import styles from './Item.module.css';
import { usePlayer } from './PlayerContext';
import type { CharacterItem } from '../types/CharacterItem';

//import { useState } from 'react';

interface ItemProps {
    item: CharacterItem;
}

function Item( {item}: ItemProps ) {
    const { player, buyItem, equipItem } = usePlayer();
    const owned = player.ownedItems.includes(item.id);
    const equipped = player.equipped[item.type] === (item.id);
        
    return (
        <div>
            
            {owned ? (
                equipped ? (
                    <div className={styles.equipped}>
                    <img src={'/svg/' + item.filename} alt={item.type} className={styles.image}/>
                    <button className={styles.purchase}>Equipped!</button>
                </div>
                ) : (
                    <div className={styles.owned}>
                    <img src={'/svg/' + item.filename} alt={item.type} className={styles.image}/>
                    <button onClick={() => equipItem(item.id, item.type)} className={styles.purchase}>Equip</button>
                </div>
                )
                
            ) : (
                <div className={styles.notOwned}>
                    <img src={'/svg/' + item.filename} alt={item.type} className={styles.image}/>
                    <button onClick={() => buyItem(item.id, item.price)} className={styles.purchase}>Köp för {item.price} pengar</button>
                </div>
            )
            }

        </div>
    );
}

export default Item;