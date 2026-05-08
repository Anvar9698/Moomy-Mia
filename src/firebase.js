import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBvuykVVYC3zM3OWrGLBmYjTrMvxiZ4cCU",
  authDomain: "moomy-mia.firebaseapp.com",
  projectId: "moomy-mia",
  storageBucket: "moomy-mia.firebasestorage.app",
  messagingSenderId: "321033055104",
  appId: "1:321033055104:web:f11afba1d2941f182aef65",
  measurementId: "G-H5LNXXD06S"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
