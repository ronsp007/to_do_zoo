import styles from './NavBar.module.css';


import {Link} from 'react-router';
import homeIcon from './assets/homeIcon.png';


export default function NavBar(){


    return(
        <nav className={styles.mainbar}>

            <Link to="/store">Store</Link> {""}

            <Link to="/todo">Todolist</Link> {""}

            <Link to="/home">
                <img src={homeIcon} alt="Home" />
            </Link> {""}

            <Link to="/timer">Timer</Link> {""}
             {/*
                <Link to="/statistic">Statistic</Link> |{""}
                <Link to="/house">House</Link> |{""}
            */}

        </nav>

    );

}