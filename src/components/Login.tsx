

import { Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal
import styles from "./Login.module.css";
import stylesGeneral from "./GeneralStyles.module.css";



export function LoginButtons(){
  return(
     <div className={styles.loginDiv}>
              <Link to="/login">
               <button className={styles.loginButton}>Login</button>
              </Link>
              
              <Link to="/register">
                <button  className={styles.loginButton}>Register</button>
              </Link>

          </div>
  );
}

export default function StartPage(){
    return(
      <div className={stylesGeneral.mainContainer}>
        <div className={stylesGeneral.whiteBoxContainer}>

          <h1>Welcome!</h1>
          
          {LoginButtons()}
        

        </div>
       

      </div>

    );

}