import { useState } from "react";
import {signInWithEmailAndPassword } from "firebase/auth";
import {auth} from "../../firebase";
import React from "react";
import { FirebaseError } from "firebase/app";
import styles from "./Auth_styles.module.css";
import { Link } from "react-router";
import { useNavigate } from "react-router";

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
        navigate("/home");

    } catch (error) {
      //console.error("Error with registratio: ", error);
      if(error instanceof FirebaseError){
        setErrorMessage(getFirebaseErrorMessage(error.code));
      }
      
    }
  };

  return ( 
    <>
      <form onSubmit={handleLogin}>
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

export default Login;