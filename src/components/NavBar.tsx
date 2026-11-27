import styles from './NavBar.module.css';


import {NavLink} from 'react-router';
import homeIcon from './assets/homeIcon.svg';
import ClosetIcon from './assets/ClosetIcon.svg';
import ListIcon from './assets/Listicon.svg?react';
import ClockIcon from './assets/ClockIcon.svg';

export default function NavBar(){

    return(
        <nav className={styles.mainbar}>

            <NavLink to="/store">
                <img src={ClosetIcon} alt="Closet"/>
            
            </NavLink> {""}

            <NavLink to="/todo">
                {({ isActive }) => (
                    <ListIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}    
            </NavLink> {""}

            <NavLink to="/home">
                <img src={homeIcon} alt="Home" />
            </NavLink> {""}

            <NavLink to="/timer">
                <img src={ClockIcon} alt="Timer" />
            </NavLink>
            <NavLink to="/settings">
                Statistic
            </NavLink> 
             {/*
                
                <Link to="/house">House</Link> |{""}
            */}

        </nav>

    );

}