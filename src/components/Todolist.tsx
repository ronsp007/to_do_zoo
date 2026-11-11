import styles from './Todolist.module.css';

import { useState } from "react";

function addElement() {

    return(
        <>
        </>
    );
}

function Todolist() {

    return (
        <>
        <div className={styles.mainDiv}>
            <input onChange={() => addElement()} />

            <li>Dammsug</li>
            <li>Damma</li>
            <li>Vattna blommor</li>
        </div>
        </>
    );
}

export default Todolist;

