// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { AsyncStorage } from "@react-native-async-storage/async-storage";
import { getFirestore, collection } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBt-CqeaQI3jCotvI-pKoaBq9t1PUpHymg",
  authDomain: "doorlight-b580b.firebaseapp.com",
  projectId: "doorlight-b580b",
  storageBucket: "doorlight-b580b.firebasestorage.app",
  messagingSenderId: "995395051631",
  appId: "1:995395051631:web:86fb8d5dd2942bc03c2d9a",
  measurementId: "G-0YDSF4KSQW",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);

export const usersRef = collection(db, "users");
