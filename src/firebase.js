import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0r65dJObwiTh4uhnquPFvSKu7msoYDnI",
  authDomain: "projeto-final1-32497.firebaseapp.com",
  projectId: "projeto-final1-32497",
  storageBucket: "projeto-final1-32497.firebasestorage.app",
  messagingSenderId: "346707480508",
  appId: "1:346707480508:web:9c8a4bec05827df75f65b9",
  measurementId: "G-M9ZWB08VX7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
