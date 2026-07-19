
import {
  getFirestore,
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore';

const db = getFirestore();

// get user details using his uid
const userInfo = async (uid) => {

  const userSnap = await getDoc(doc(db, 'Users', uid));
  return userSnap.exists() ? userSnap.data() : null;

};

// get user's contri details by using his uid 
const userContributionStats = async (uid) => {

  const statsSnap = await getDoc(doc(db, 'userStats-2026', uid));
  const data = statsSnap.exists() ? statsSnap.data() : null;

  return data

};

// get all prs submitted by the user from the collection dashboard-2026
const getUserPRs = async (uid) => {

  const prsRef = collection(db, 'dashboard-2026');

  // create a query to get all prs submitted by the user
  const q = query(prsRef, where('uid', '==', uid));
  const snapshot = await getDocs(q);

  // return an array of prs
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export { userInfo, userContributionStats, getUserPRs };