
/**
 * Inlognings sidan:
 * pratar med med Authentication för att se att användaren existerar och sen loggas man in
 * I slutet finns en funktion för felmedelande vid inskrivning
 */

import { useState } from "react";
import {signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "../../firebase";
import React from "react";
import { FirebaseError } from "firebase/app";
import { useNavigate } from "react-router";

import styles from "./Auth_styles.module.css";
import stylesGeneral from "../GeneralStyles.module.css";
import stylesLogin from "../Login.module.css";

function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        console.log("Loged in user: ", userCredential.user);
        navigate("/to_do_zoo/home");

    } catch (error) {
      //console.error("Error with registratio: ", error);
      if(error instanceof FirebaseError){
        setErrorMessage(getFirebaseErrorMessage(error.code));
      }
      
    }
  };

  return ( 
    <div className={stylesGeneral.mainContainer}>   
    
      <div className={stylesGeneral.whiteBoxContainer}>
          <div>
            <h1 className={stylesLogin.header}>Sign in</h1>
          </div>
          <form className={styles.formContainer} onSubmit={handleLogin}>
            <input className={styles.inputStyling}
              type="email" 
              placeholder="Email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input className={styles.inputStyling}
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
             <div className={styles.buttonContainer}>
                <div className={styles.backButton}>
                    <button className={stylesLogin.loginButton} onClick={() => navigate("/to_do_zoo/")}>Back</button>
                </div>
                <button className={stylesLogin.loginButton} type="submit"> Login</button>
             </div>
           
          </form>
          <p className={styles.errorMessage}>{error}</p>

           
          
      </div>
     
    </div>

  )
}

function getFirebaseErrorMessage(code: string){
  switch(code) {
    case "auth/weak-password":
      return "Password must be at least 6 character";
    case "auth/email-already-in-use":
      return "Email already registered";
    case "auth/invalid-email":
      return "Invalid email adress";
    
    default:
      return "Something went wrong";
  }

}

export default Login;