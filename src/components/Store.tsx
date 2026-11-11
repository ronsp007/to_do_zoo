import styles from './Store.module.css';

import Item from './Item.tsx';

interface animal { 
    id: string;
    imageSource: string;
    color: string;
}

interface accessory extends animal {
    //state?
}

function Store() {
    
  return (
    <div>
        <div>
            <button>Figur</button>
            <button>Rum</button>
        </div>
        <div className={styles.store}>
            <Item/>
            <p>hi</p>
        </div>
    </div>
    
  );
}

export default Store;