import { createContext, useContext, useState, useEffect, useRef } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, GithubAuthProvider, signInWithPopup, onAuthStateChanged, signOut, getAdditionalUserInfo  } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';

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
const db = getFirestore(app);


const useFirebase = () => useContext(FirebaseContext);

const FirebaseProvider = ({ children }) => {

	// User details saved in this useState variable 
	const [user, setUser] = useState(null)
	// User profile registered(ready) in db in this useState variable
	const [profileReady, setProfileReady] = useState(false);
	const githubUsernameRef = useRef(null);

	//helper function : this ensures that the user is written inside the db. Used by signinwithguthub and retrydoc
	const ensureUserDoc = async (firebaseUser, githubUsername = null) => {
		const userRef = doc(db, "Users", firebaseUser.uid);
		const userSnap = await getDoc(userRef);

		if (!userSnap.exists()) {
			await setDoc(userRef, {
				uid: firebaseUser.uid,
				displayName: firebaseUser.displayName ?? null,
				email: firebaseUser.email ?? null,
				photoURL: firebaseUser.photoURL ?? null,
				githubUsername: githubUsername ?? null,
			});
		}

		setProfileReady(true);
	};

	const signinwithgithub = async () => {
		try {
			// SignInWithPopup
			const result = await signInWithPopup(auth, provider);
			console.log("Login successful:", result.user);

			const additionalInfo = getAdditionalUserInfo(result);
    		const githubUsername = additionalInfo?.username ?? null;
			githubUsernameRef.current = githubUsername;  //stashing it for retry

			try {
				//creates User collection in the db
				await ensureUserDoc(result.user, githubUsername);
			} catch (docError) {
				console.error("Profile doc creation failed:", docError);
				setProfileReady(false);
				// user stays logged in — retry handles the doc write separately
			}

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

	// User authenticated but could not be written in db
	const retryProfileDoc = async () => {
		if (!auth.currentUser) {
			console.error("No authenticated user to retry for.");
			return;
		}
		try {
			await ensureUserDoc(auth.currentUser, githubUsernameRef.current);
		} catch (error) {
			console.error("Retry failed:", error);
			setProfileReady(false);
		}
	}

	return (
		<FirebaseContext.Provider value={{
			signinwithgithub,
			signout,
			retryProfileDoc,
			isLoggedIn,
			profileReady,
			user,

		}}>
			{children}
		</FirebaseContext.Provider>
	)
}

export { FirebaseProvider, useFirebase, db };