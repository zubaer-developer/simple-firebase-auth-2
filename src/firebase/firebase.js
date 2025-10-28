// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA0Qvs2r4ER2Xw6tx9t0gwu9ay2_5LbNSo",
  authDomain: "simple-firebase-auth-2-c36aa.firebaseapp.com",
  projectId: "simple-firebase-auth-2-c36aa",
  storageBucket: "simple-firebase-auth-2-c36aa.firebasestorage.app",
  messagingSenderId: "94154345969",
  appId: "1:94154345969:web:5efcde0f18ef65fe12c850",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
