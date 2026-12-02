import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBH6nmzuBNJOIXtMI9haHIZuJQRIcqRLjo",
  authDomain: "carrito-compras-2026-1f570.firebaseapp.com",
  projectId: "carrito-compras-2026-1f570",
  storageBucket: "carrito-compras-2026-1f570.firebasestorage.app",
  messagingSenderId: "452937702246",
  appId: "1:452937702246:web:fbec797f198210a29206a7",
  measurementId: "G-26NB1YCEGY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);