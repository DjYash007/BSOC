import { createContext, useContext, useState, useEffect } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "firebase/auth";

const FirebaseContext = createContext(null);

const firebaseConfig = {
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
	appId: import.meta.env.VITE_FIREBASE_APP_ID,
	measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

const app = initializeApp(firebaseConfig);
const auth = getAuth();
const provider = new GithubAuthProvider();


const useFirebase = () => useContext(FirebaseContext);

const FirebaseProvider = ({ children }) => {

	// User details saved in this useState variable 
	const [user, setUser] = useState(null)

	const signinwithgithub = async () => {
		try {
			// SignInWithPopup
			const result = await signInWithPopup(auth, provider);
			console.log("Login successful:", result.user);

		} catch (error) {
			console.error("Login error:", error);
		}
	}

	const signout = async () => {
		try {
			await signOut(auth);
		} catch (error) {
			console.error("Sign out error:", error);
		}
	}

	useEffect(() => {

		// After the login is successfull this page is rerendered again
		// so we need to check the login state
		const loginStateObserver = onAuthStateChanged(auth, (currentUser) => {

			if (currentUser) {
				console.log("Auth state changed -- user is logged in:", currentUser);
				// user details saved in stateVariable
				setUser(currentUser)

			} else {
				// when user is signed out
				setUser(null);
			}
		});

		return () => loginStateObserver();

	}, []);

	// variable passed to check if the user is logged in or not 
	const isLoggedIn = user ? true : false

	return (
		<FirebaseContext.Provider value={{
			signinwithgithub,
			signout,
			isLoggedIn,
			user,

		}}>
			{children}
		</FirebaseContext.Provider>
	)
}

export { FirebaseProvider, useFirebase };