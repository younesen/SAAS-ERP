'use client';

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase"; // Assurez-vous que ce fichier est correctement configuré
import { useRouter } from "next/navigation";
import { FC } from "react";
import styles from './OAuth.module.scss';

const OAuth: FC = () => {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      localStorage.setItem("USER_INFO", JSON.stringify(userCredential.user)); // Stocke uniquement les informations nécessaires
      console.log("User Signed In:", userCredential.user);
      router.push("/contact"); 
    } catch (error) {
      console.error("Google Sign-in Error:", error); 
    }
  };

  return (
    <button onClick={handleGoogleSignIn} className={styles.googleSigninButton}>
      <img 
        src="/medias/google.png" 
        alt="Google logo" 
        className={styles.googleIcon} 
      />
      <span>Sign in with Google</span>
    </button>
  );
};

export default OAuth;
