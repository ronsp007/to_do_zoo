
import styles from './Settings.module.css';

import {useAuth} from "./Signup/AuthContext";
import {useNavigate } from "react-router";
import {LoginButtons} from "./Login";





export default function Settings () {

    const {user, logout} = useAuth();
    const navigate = useNavigate();


    if(!user) return( 
        <div className={styles.container}>
            <div className={styles.timer}>
                <p>No user signed in!</p>
                
                {LoginButtons()}

            </div>
        </div>
    )

    async function handleButtonClick(){

        if(!user) return; 

        await logout();
        navigate("/");

    }

    return(
       <div className={styles.container}>
            <div className={styles.timer}>
                <p className={styles.text}>Account: {user.email}</p>
                <button className={styles.standardButton} onClick={handleButtonClick}>Logout</button>
            </div>
       </div>
        
    )
}