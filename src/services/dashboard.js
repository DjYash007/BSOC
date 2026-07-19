// Code to retrive data about submitted Prs and adding score to user profile

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { difficultyOptions } from './submitPr';

const db = getFirestore()

const getGithubUsername = async (uid) => {
  const userSnap = await getDoc(doc(db, 'Users', uid));
  return userSnap.exists() ? userSnap.data().githubUsername ?? null : null;
};

const submitPR = async ({ pr, difficulty, currentUser, repoFullName }) => {
  const uid = currentUser.uid;
  const githubUsername = await getGithubUsername(uid);
  const displayName = currentUser.displayName || githubUsername || 'Anonymous';
  const points = difficultyOptions[difficulty];

  const prDoc = {
    message: pr.title,
    link: pr.html_url,
    repo: repoFullName,
    difficulty: points,
    displayName,
    githubUsername,
    time: serverTimestamp(),
    uid,
  };

  // dashboard-2026 - auto-generated ID, matches OG's addDoc/.add()
  await addDoc(collection(db, 'dashboard-2026'), prDoc);

  // userStats-2026/{uid} - replicates OG's exact behavior, including the
  // string vs number score type inconsistency on first write vs. later writes
  const statsRef = doc(db, 'userStats-2026', uid);
  const existingStats = await getDoc(statsRef);

  if (!existingStats.exists()) {
    await setDoc(
      statsRef,
      {
        uid,
        score: points, // string on first write 
        displayName,
        githubUsername: githubUsername || null,
        numberOfPRs: 1,
        time: prDoc.time,
      },
      { merge: true }
    );
  } else {
    const existingScore = existingStats.data().score;
    const updatedScore = parseInt(existingScore) + parseInt(points);
    const updatedPRs = parseInt(existingStats.data().numberOfPRs) + 1;

    await setDoc(
      statsRef,
      {
        uid,
        score: updatedScore, // number from here on — matches OG
        displayName,
        githubUsername: githubUsername || existingStats.data().githubUsername || null,
        time: prDoc.time,
        numberOfPRs: updatedPRs,
      },
      { merge: true }
    );
  }
};

// Live subscription to all dashboard-2026 links, fires immediately on
// mount, and again whenever any submission is added, by any user/session
const subscribeToSubmittedLinks = (callback) => {
  return onSnapshot(collection(db, 'dashboard-2026'), (snapshot) => {
    const links = snapshot.docs.map((d) => d.data().link);
    callback(links);
  });
};

export { getGithubUsername, submitPR, subscribeToSubmittedLinks };