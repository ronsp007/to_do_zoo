import {createContext, useContext, useEffect, useState, type ReactNode} from "react";
import {onAuthStateChanged, type User} from "firebase/auth";
import {doc,onSnapshot,setDoc,type DocumentData} from "firebase/firestore";
import { auth, db } from "../../firebase";
import type { UserData } from "./UserData";


//!!!!!OBS DETTA ÄR KOPIERAD KOD, INTE KLAR FÖR ATT ANVÄNDA
/**
 * För att komma åt detta ska man i början av komponenten skriva:
 * 
    * import {useAuth} from "../...";
    * 
    * funtion exempel() {
    * const {user, userData, loading, updateUserData} = useAuth();
    *  if (loading) {
        return <p>Laddar speldata...</p>;
        }

        if (!user || !userData) {
            return <p>Ingen användardata hittades.</p>;
        }}
 * 
 */



// Vad vår context ska innehålla
interface AuthContextType {
  user: User | null;
  userData: UserData | null;
  loading: boolean;
  updateUserData: (data: Partial<UserData>) => Promise<void>;
}

// Skapa context
const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

// Provider
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribeData: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => { //onAuthStateChanged upptäcker när någon loggar in
      // Avsluta eventuell tidigare datalyssnare
      unsubscribeData?.();
      unsubscribeData = undefined;

      setUser(currentUser);
      setUserData(null);
      setLoading(true);

      if (!currentUser) {
        setLoading(false);
        return;
      }

      // Lyssna på användarens dokument i Firestore
      const userRef = doc(db, "users", currentUser.uid);

      unsubscribeData = onSnapshot( //onSnapshot lyssnar på användares firestore-dokument och uppdaterar datan automatiskt när den ändrar 
        userRef,
        (snapshot) => {
          if (snapshot.exists()) {
            setUserData(snapshot.data() as UserData);
          } else {
            setUserData(null);
          }

          setLoading(false);
        },
        (error) => {
          console.error("Kunde inte hämta användardata:", error);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubscribeAuth();
      unsubscribeData?.();
    };
  }, []);

  // Funktion för att uppdatera användardata, låter vilken komponent som helst spara nya värden
  const updateUserData = async (data: Partial<UserData>) => {  //måste skriva await updateUserData({}) för att kunna kalla på den sen
    if (!auth.currentUser) {
      throw new Error("Ingen användare är inloggad");
    }

    const userRef = doc(db, "users", auth.currentUser.uid);

    await setDoc(userRef, data, { merge: true });
  };

  return (
    <AuthContext.Provider //måste jag här 
      value={{
        user,
        userData,
        loading,
        updateUserData
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Egen hook för att använda context
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth måste användas inuti AuthProvider");
  }

  return context;
}