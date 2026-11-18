import { useState } from "react";
import React from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";
import {auth, db} from "../../firebase";
import {doc,setDoc} from "firebase/firestore";
import { FirebaseError } from "firebase/app";
import type { UserData } from "./UserData";

import styles from "./Auth_styles.module.css";
import { Link,useNavigate } from "react-router";
import { createDefaultUserData } from "./UserData";

function Register(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setErrorMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        console.log("User created: ", userCredential.user);

        const newUser = createDefaultUserData(email);

        await setDoc(
          doc(db, "users", userCredential.user.uid),
          newUser
        );

        navigate("/home");

    } catch (error) {
      console.log("Fel!  ", error);

      if(error instanceof FirebaseError){
        setErrorMessage(getFirebaseErrorMessage(error.code));
      }
      
    }
  };

  return ( 
    <>
      <form onSubmit={handleRegister}>
        <input 
          type="email" 
          placeholder="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit"> Register</button>
      </form>
      <p className={styles.errorMessage}>{error}</p>

      <Link to="/">
        <p>Back</p>
      </Link>
    </>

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