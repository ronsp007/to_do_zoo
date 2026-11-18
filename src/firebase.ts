import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCtYKUSaVSQPI-b3vFFIv-m1VTrBDh80As",
  authDomain: "to-do-zoo.firebaseapp.com",
  databaseURL: "https://to-do-zoo-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "to-do-zoo",
  storageBucket: "to-do-zoo.firebasestorage.app",
  messagingSenderId: "497555183395",
  appId: "1:497555183395:web:ae770182e3b9ecf9821e96"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
