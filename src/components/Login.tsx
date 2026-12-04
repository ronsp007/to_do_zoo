

import { Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal
import stylesGeneral from "./GeneralStyles.module.css";
import styles from "./Login.module.css";




export function LoginButtons(){
  return(
     <div className={styles.loginDiv}>
              <Link to="to_do_zoo/login">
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

          <div className={styles.loginDiv}>
            <h1 className={styles.header}>Welcome!</h1>
          </div>
          {LoginButtons()}
        

        </div>
       

      </div>

    );

}