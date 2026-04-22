// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD5RdyG-PlMJ-Sz5CGLa7pXygWqMWPhVnI",
  authDomain: "proctor-proctee.firebaseapp.com",
  databaseURL: "https://proctor-proctee-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "proctor-proctee",
  storageBucket: "proctor-proctee.firebasestorage.app",
  messagingSenderId: "612389502702",
  appId: "1:612389502702:web:c9a643df0bb38e5e353dff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);