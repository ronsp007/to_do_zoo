import styles from './Store.module.css';

import clothes from "../data/characterItems.json"

import Item from './Item.tsx';


function Store() {
    
  return (
    <div>
        <div>
            <button>Figur</button>
            <button>Rum</button>
        </div>
        <div className={styles.store}>
            {clothes.items.map((item) => (
                <Item key={item.id} id={item.id} filename={item.filename} />
            ))}
        </div>

    </div>
    
  );
}

export default Store;