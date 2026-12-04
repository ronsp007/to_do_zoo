

import { Link } from "react-router"; // Om man importar från react-router, kör npm install react-router i terminal
import styles from "./Login.module.css";




export function LoginButtons(){
  return(
     <div className={styles.loginDiv}>
              <Link to="/to_do_zoo/login">
               <button className={styles.loginButton}>Login</button>
              </Link>
              
              <Link to="/to_do_zoo/register">
                <button  className={styles.loginButton}>Register</button>
              </Link>

          </div>
  );
}

export default function StartPage(){
    return(
      
        <div className={styles.pageContainer} >
          <h1 className={styles.header}>Welcome!</h1>
      
          <div className={styles.loginDiv}>
            {LoginButtons()}
          </div>

        </div>

    );

}