import styles from './NavBar.module.css';


import {Link} from 'react-router';
import homeIcon from './assets/homeIcon.svg';
import ClosetIcon from './assets/ClosetIcon.svg';
import ListIcon from './assets/Listicon.svg';
import ClockIcon from './assets/ClockIcon.svg';

export default function NavBar(){


    return(
        <nav className={styles.mainbar}>

            <Link to="/store">
                <img src={ClosetIcon} alt="Closet"/>
            
            </Link> {""}

            <Link to="/todo">
                <img src={ListIcon} alt="List"/>
            </Link> {""}

            <Link to="/home">
                <img src={homeIcon} alt="Home" />
            </Link> {""}

            <Link to="/timer">
                <img src={ClockIcon} alt="Timer" />
            </Link>
            <Link to="/settings">
                Statistic
            </Link> 
             {/*
                
                <Link to="/house">House</Link> |{""}
            */}

        </nav>

    );

}