// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDIHaujqQiGodK9Pd3SvhdsJv5ME5YAR3w",
  authDomain: "sportconnect-43b30.firebaseapp.com",
  projectId: "sportconnect-43b30",
  storageBucket: "sportconnect-43b30.firebasestorage.app",
  messagingSenderId: "407761098241",
  appId: "1:407761098241:web:83711220f9638ad825d200"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);