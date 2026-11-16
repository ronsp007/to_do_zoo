import styles from './Store.module.css';

import items from "../data/characterItems.json"

import Item from './Item.tsx';
import { usePlayer } from './PlayerContext.tsx';
import type { CharacterItem } from '../types/CharacterItem.ts';

function Store() {
    const { player } = usePlayer();
    const typedItems = items as CharacterItem[];
    
  return (
    <div>
        <h2>Pengar: {player.coins}</h2>
        <div>
            <button>Figur</button>
            <button>Rum</button>
        </div>
        <div className={styles.store}>
            {typedItems.map((item) => (
                <Item key={item.id} item={item}/>
            ))}
        </div>

    </div>
    
  );
}

export default Store;