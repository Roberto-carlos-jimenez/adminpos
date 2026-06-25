import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAY3o0CA0LVjQfNWjMZsmCJOS93BO3ET0o",
  authDomain: "adminpost-6120e.firebaseapp.com",
  projectId: "adminpost-6120e",
  storageBucket: "adminpost-6120e.firebasestorage.app",
  messagingSenderId: "601333432704",
  appId: "1:601333432704:web:3e63dc28677e8669ca0165"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);