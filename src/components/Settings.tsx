
import styles from './Settings.module.css';

import {useAuth} from "./Signup/AuthContext";
import {useNavigate } from "react-router";


export default function Settings () {

    const {user, logout} = useAuth();
    const navigate = useNavigate();

    if(!user) return( 
        <div className={styles.container}>
            <div className={styles.timer}>
                <p>No user signed in!</p>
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
                <p>Account: {user.email}</p>
                <button className={styles.standardButton} onClick={handleButtonClick}>Logout</button>
            </div>
       </div>
        
    )
}