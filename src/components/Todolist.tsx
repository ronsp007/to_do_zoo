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

// import Todolist from './components/Todolist';

// <Link to="/todo">Todolist</Link> |{" "}
// <Route path="/todo" element={<Todolist />} />

// Om man importar från react-router, kör npm install react-router i terminal