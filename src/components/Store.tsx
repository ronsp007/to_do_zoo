import styles from './Store.module.css';

import items from "../data/characterItems.json"

import Item from './Item.tsx';
import { usePlayer } from './PlayerContext.tsx';
import type { CharacterItem } from '../types/CharacterItem.ts';
import { useState } from 'react';

function Store() {
    const { player } = usePlayer();
    const typedItems = items as CharacterItem[];

    const [selectedCategory, setSelectedCategory] = useState("hat");
    const filteredItems = typedItems.filter(
        item => item.type === selectedCategory
    );
    
  return (
    <div>
        <div className={styles.storecategory}>
            <button>Figur</button>
            <button>Rum</button>
        </div>
        <div className={styles.store}>
            <div className={styles.accessorycategory}>
                <button 
                    className={selectedCategory === "hat" ? styles.active : ""}
                    onClick={() => setSelectedCategory("hat")}>
                    Hattar
                </button>
                <button 
                    className={selectedCategory === "animal" ? styles.active : ""}
                    onClick={() => setSelectedCategory("animal")}>
                    Djur
                </button>
            </div>
            {filteredItems.map((item) => (
                <Item key={item.id} item={item}/>
            ))}
        </div>

    </div>
    
  );
}

export default Store;