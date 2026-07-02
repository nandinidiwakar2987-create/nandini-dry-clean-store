// Firebase SDK Import
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCytfS2GX5H1ES0WrMlRXqc55VWXcTLJ0s",
  authDomain: "nandini-dryclean-store.firebaseapp.com" ,
  projectId: "
nandini-dryclean-store",
  storageBucket: "nandini-dryclean-store.firebasestorage.app",
  messagingSenderId: "133713317839",
  appId: "1:133713317839:web:96e0648fcd84c576d4ccba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

console.log("Firebase Connected Successfully!");
