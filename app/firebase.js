import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBvt5Hinnm4ekjONNFbotfBUBpA7thvzCs",
  authDomain: "prizydoc.firebaseapp.com",
  projectId: "prizydoc",
  storageBucket: "prizydoc.firebasestorage.app",
  messagingSenderId: "438594296038",
  appId: "1:438594296038:web:72a50b9034d70e04bb4327"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };