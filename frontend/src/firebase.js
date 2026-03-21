// e:\Zoom-main\frontend\src\firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDg4uRrYtRWjKwZPVgUhGUzBRyFs6I0f78",
  authDomain: "zoompeer-51182.firebaseapp.com",
  projectId: "zoompeer-51182",
  storageBucket: "zoompeer-51182.firebasestorage.app",
  messagingSenderId: "742829834160",
  appId: "1:742829834160:web:44e5712b07fb1150dc6075",
  measurementId: "G-CK40M80EEP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider, signInWithPopup, signOut, analytics };
