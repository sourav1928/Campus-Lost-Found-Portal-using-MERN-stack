// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBIJN1Qj6qG17EqKIUDKW6EHCxJbqCfziU",
  authDomain: "clafp-9b8d6.firebaseapp.com",
  projectId: "clafp-9b8d6",
  storageBucket: "clafp-9b8d6.firebasestorage.app",
  messagingSenderId: "465828392201",
  appId: "1:465828392201:web:3b7fb44937c6943037f7d8",
  measurementId: "G-34RCSQ7S10"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
