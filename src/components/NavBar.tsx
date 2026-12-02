import styles from './NavBar.module.css';


import {NavLink} from 'react-router';
import HomeIcon from './assets/iconHome.svg?react';
import ClosetIcon from './assets/iconCloset.svg?react';
import ListIcon from './assets/Listicon.svg?react';
import ClockIcon from './assets/iconClock.svg?react';

export default function NavBar(){

    return(
        <nav className={styles.mainbar}>

            <NavLink to="/store">
                {({ isActive }) => (
                    <ClosetIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}   
            
            </NavLink> {""}

            <NavLink to="/todo">
                {({ isActive }) => (
                    <ListIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}    
            </NavLink> {""}

            <NavLink to="/home">
                {({ isActive }) => (
                    <HomeIcon className={isActive ? styles.activeIconHome : styles.iconHome}/>
                )}  
            </NavLink> {""}

            <NavLink to="/timer">
                {({ isActive }) => (
                    <ClockIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}   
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