import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCpjuy2ZEzCpvADgC1UP7fG6p48mMa6swY",
  authDomain: "farmer-a534e.firebaseapp.com",
  projectId: "farmer-a534e",
  storageBucket: "farmer-a534e.firebasestorage.app",
  messagingSenderId: "261496144072",
  appId: "1:261496144072:web:a1ddd705dff55fdde965fd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence);
export const db = getFirestore(app);