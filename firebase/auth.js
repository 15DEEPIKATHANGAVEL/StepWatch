import { getAuth, signInAnonymously } from "firebase/auth";
import firebaseApp from "./config";

const auth = getAuth(firebaseApp);

export const signInAnonymouslyUser = async () => {
  try {
    const userCredential = await signInAnonymously(auth);
    console.log("Anonymous user signed in:", userCredential.user);
  } catch (error) {
    console.error("Error signing in anonymously:", error.message);
  }
};
