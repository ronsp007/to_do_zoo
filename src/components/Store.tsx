import styles from './Store.module.css';
import {items} from "../data/characterItems.ts"
import Item from './Item.tsx';
import type { CharacterItem } from '../types/CharacterItem.ts';
import type { ItemType } from "../types/CharacterItem";
import { usePlayer } from './PlayerContext';
import { useState } from 'react';
import generalStyles from './GeneralStyles.module.css';
import coin from './assets/coin.svg';

// for mapping buttons displaying category
const categoryLabels: Record<ItemType, string> = {
    head: "Head",
    body: "Body",
    eyes: "Eyes",
    ears: "Ears",
    nose: "Nose",
    tail: "Tail",
    hat: "Hat", 
    neckwear: "Neckwear",
    background: "Background"
};

const nonRemovableCategories: (ItemType)[] = [
    "head",
    "eyes",
    "body"
]

// for displaying the store page
function Store() {
    const { player, equipItem } = usePlayer();
    // for accessing properties of items
    const typedItems = items as CharacterItem[];
    // sets which category is displayed first and filters items
    const [selectedCategory, setSelectedCategory] = useState<ItemType>("head");
    const filteredItems = typedItems.filter(
        item => item.type === selectedCategory
    );

    // for animating coins, trigger button in Item
    const [animate, setAnimate] = useState(false);
    function triggerAnimation() {
        setAnimate(true);
        setTimeout(() => {
            setAnimate(false);
        }, 500);
    }
    
  return (
    <>
        {/*<div className={styles.storecategory}>
            <button>Figur</button>
            <button>Rum</button>
        </div>*/}
        <div className={generalStyles.header}>
            <h1>Store</h1>
            <div className={generalStyles.coinbox}>
                <div className={generalStyles.coins}>
                    <img src={coin} alt="coin" className={animate ? generalStyles.animate : ""}/>
                    <h2>{player.coins}</h2>
                </div>
            </div>
        </div>
        <div className={generalStyles.pageContainer} style={{backgroundColor: 'rgb(255, 243, 209)', borderColor:'rgb(255, 209, 94)'}}>
            <div className={styles.accessorycategory}>
                {/* goes through categories and displays buttons at the top */}
                {(Object.keys(categoryLabels) as ItemType[]).map((category) => (
                    <button
                        key={category}
                        className={selectedCategory === category ? styles.active : ""}
                        onClick={() => setSelectedCategory(category)}
                    >{categoryLabels[category]}</button>
                ))}
            </div>
            <div className={styles.items}>
                {/* displays all items of selected type */}
                {filteredItems.map((item) => (
                    <Item key={item.id} item={item} onAnimate={triggerAnimation}/>
                ))}
                {/* for removing an item */}
                {!nonRemovableCategories.includes(selectedCategory) && (<button onClick={() => equipItem(null, selectedCategory)} className={styles.remove}>Remove</button>)}
            </div>
        </div>
    </>   
  );
}

export default Store;