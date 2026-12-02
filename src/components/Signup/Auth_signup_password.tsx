import { useState } from "react";
import React from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";
import {auth, db} from "../../firebase";
import { ref,set} from "firebase/database";
import { FirebaseError } from "firebase/app";

import styles from "./Auth_styles.module.css";
import { Link,useNavigate } from "react-router";
import { createDefaultUserData } from "./UserData";

import stylesLogin from "../Login.module.css";
import stylesGeneral from "../GeneralStyles.module.css";

function Register(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setErrorMessage] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    console.log("REGISTER START");
    e.preventDefault();

    if(isRegistering){
      return;
    }
    setIsRegistering(true);

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        console.log("User created: ", userCredential.user);

        const newUser = createDefaultUserData(email);

        await set(
          ref(db, "users/" + userCredential.user.uid),
          newUser
        );

        navigate("/home");

    } catch (error) {
      console.log("Fel!  ", error);

      if(error instanceof FirebaseError){
        setErrorMessage(getFirebaseErrorMessage(error.code));
      }
      
    } finally{
      setIsRegistering(false);
    }
  };

  return ( 
    <div className={stylesGeneral.mainContainer}>
      <div className={stylesGeneral.whiteBoxContainer}>
         <form className={styles.formContainer} onSubmit={handleRegister}>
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
            <button className={stylesLogin.loginButton} type="submit"> Register</button>
          </form>
            <p className={styles.errorMessage}>{error}</p>

            <Link to="/">
              <p>Back</p>
          </Link>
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

export default Register;