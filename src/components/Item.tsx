import styles from './Item.module.css';

function Item() {
    return (
        <div className={styles.itembox}>
            <p></p>
            <button className={styles.purchase}>Buy</button>
        </div>
    )
}

export default Item;