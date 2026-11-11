import styles from './Item.module.css';

import { useState } from 'react';

interface ItemProps {
    id: number;
    filename: string;
}

function Item( {id, filename}: ItemProps ) {
    return (
        <div className={styles.itembox}>
            <img src={'/svg/' + filename} alt="hat" className={styles.image}/>
            <button className={styles.purchase}>Buy</button>

        </div>
    )
}

export default Item;