import styles from './NavBar.module.css';


import {NavLink} from 'react-router';
import HomeIcon from './assets/iconHome.svg?react';
import ClosetIcon from './assets/iconCloset.svg?react';
import ListIcon from './assets/Listicon.svg?react';
import ClockIcon from './assets/iconClock.svg?react';
import SettingsIcon from './assets/Settingswheel.svg?react';

export default function NavBar(){

    return(
        <nav className={styles.mainbar}>

            <NavLink to="/to_do_zoo/store">
                {({ isActive }) => (
                    <ClosetIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}   
            
            </NavLink> {""}

            <NavLink to="/to_do_zoo/todo">
                {({ isActive }) => (
                    <ListIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}    
            </NavLink> {""}

            <NavLink to="/to_do_zoo/home">
                {({ isActive }) => (
                    <HomeIcon className={isActive ? styles.activeIconHome : styles.iconHome}/>
                )}  
            </NavLink> {""}

            <NavLink to="/to_do_zoo/timer">
                {({ isActive }) => (
                    <ClockIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )}   
            </NavLink>
            <NavLink to="/to_do_zoo/settings">
                {({ isActive }) => (
                    <SettingsIcon className={isActive ? styles.activeIcon : styles.icon}/>
                )} 
            </NavLink> 
             {/*
                
                <Link to="/house">House</Link> |{""}
            */}

        </nav>

    );

}