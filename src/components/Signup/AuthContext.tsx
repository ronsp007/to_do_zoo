

import {createContext, useContext, useEffect, useState} from "react";

import { onAuthStateChanged, signOut,} from "firebase/auth";
import type {User} from "firebase/auth";

import {auth} from "../../firebase";

type AuthContextType = {
    user: User | null;
    loading: boolean;
    logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({children}: {children: React.ReactNode}) 
{
  console.log("Authprovider renderd");


  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
      const unsubscribe = onAuthStateChanged(
          auth,
          (firebaseUser) => {
              setUser(firebaseUser);
              setLoading(false);
          }
      );

      return unsubscribe;
  }, []);

  async function logout() {
      await signOut(auth);
  }

  return (
      <AuthContext.Provider
          value={{
              user,
              loading,
              logout,
          }}>
          {children}
      </AuthContext.Provider>
  );

}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}