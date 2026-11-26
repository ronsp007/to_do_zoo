

import { Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal
import styles from "./Login.module.css";
import stylesGeneral from "./GeneralStyles.module.css";


export default function StartPage(){


    return(
      <div className={stylesGeneral.mainContainer}>
        <div className={stylesGeneral.whiteBoxContainer}>

          <h1>Welcome!</h1>
          
          <div className={styles.loginDiv}>
              <Link to="/login">
               <button className={styles.loginButton}>Login</button>
              </Link>
              
              <Link to="/register">
                <button  className={styles.loginButton}>Register</button>
              </Link>

          </div>
        

        </div>
       

      </div>

    );

}