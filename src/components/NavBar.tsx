import styles from './NavBar.module.css';


import {Link} from 'react-router';


export default function NavBar(){


    return(
        <nav className={styles.mainbar}>
            <Link to="/store">Store</Link> |{" "}
            <Link to="/todo">Todolist</Link> |{" "}
            <Link to="/home">Home</Link> |{""}
            <Link to="/timer">Timer</Link> |{""}
             {/*
                <Link to="/statistic">Statistic</Link> |{""}
                <Link to="/house">House</Link> |{""}
            */}
        </nav>

    );

}