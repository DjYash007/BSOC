// Code to retrive data from the collection userStats-2026

import { collection, onSnapshot, getDocs } from "firebase/firestore";
import { db } from '../context/Firebase';

const showLeaderboard = (callback) => {
    // Points to the collection userStats-2026 in firestore
    const leaderboardRef = collection(db, "userStats-2026");

    // listens to any change in the collection
    const leaderboardListener = onSnapshot(leaderboardRef, (snapshot) => {

        const leaderboardData = snapshot.docs.map((doc) => {

            return {
                id: doc.id,
                ...doc.data(),
            };

        });

        // Array of objects
        // Each object as a firebaseid : one document per user

        // LeadearboardData = [ {
        //   id: doc.id
        //   displayName: data.displayName,
        //   githubUsername: data.githubUsername,
        //   score: data.score,
        //   numberOfPRs: data.numberOfPRs,
        //   uid: data.uid,
        //   time: data.time,
        //  } ];

        // pass the data to the callback function
        callback(leaderboardData);

        console.log(leaderboardData);

    });

    // return the leaderboard listener so you can stop listening to the data when its not needed
    return leaderboardListener;
};

// Function to get rank of a user based on his uid 
const getUserRank = async (uid) => {
    // Points to the collection userStats-2026 in firestore
    const leaderboardRef = collection(db, "userStats-2026");

    // gets all the documents from the collection
    const snapshot = await getDocs(leaderboardRef);

    // maps the documents to an array of objects
    const leaderboardData = snapshot.docs.map(doc => doc.data());

    // sorts the array of objects based on the score in descending order
    leaderboardData.sort((a, b) => b.score - a.score);

    // Finds the index of the user based on his uid
    const index = leaderboardData.findIndex(user => user.uid === uid);
    return index !== -1 ? index + 1 : "-";
};

export { showLeaderboard, getUserRank };