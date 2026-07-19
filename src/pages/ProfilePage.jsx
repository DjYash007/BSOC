import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle,
  Clock,
  XCircle,
  LogOut
} from 'lucide-react';
import { Github } from '../assets/Github';
import { Linkedin } from '../assets/Linkedin';
import { Twitter } from '../assets/Twitter';
import { useFirebase } from '../context/Firebase';
import { useNavigate } from 'react-router-dom';
import { userInfo, userContributionStats, getUserPRs } from '../services/user';
import { getUserRank } from '../services/leaderboard';
import { fetchUserPendingPRs, fetchUserMergedPRs, fetchUserClosedPRs } from '../services/githubuser';

const ProfilePage = () => {
  const firebase = useFirebase();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await firebase.signout();
    navigate('/');
  };

  // once the user is loggged in -- github returns the logged in users details 
  // users uid is fetched from that 
  const userUid = firebase.user ? firebase.user.uid : null;

  // State variables
  const [userData, setUserData] = useState(null);
  const [userContriStats, setUserContriStats] = useState(null);
  const [userRank, setUserRank] = useState("-");
  const [userPRs, setUserPRs] = useState([]);
  const [openPRs, setOpenPRs] = useState([]);
  const [mergedGithubPRs, setMergedGithubPRs] = useState([]);
  const [closedPRs, setClosedPRs] = useState([]);

  useEffect(() => {
    // if the uid is not found then return
    if (!userUid) return;

    // fetch user details using his uid
    const fetchUserDetails = async () => {
      try {
        const data = await userInfo(userUid);
        setUserData(data);
        console.log("User details fetched successfully:", data);
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };

    // fetch user's contri stats using his uid
    const fetchUserContriStats = async () => {
      try {
        const stats = await userContributionStats(userUid);
        setUserContriStats(stats);
        console.log("User contribution stats fetched successfully:", stats);
      } catch (error) {
        console.error("Error fetching user contribution stats:", error);
      }
    };

    // fetch user's rank using his uid
    const fetchUserRank = async () => {
      try {
        const rank = await getUserRank(userUid);
        setUserRank(rank);
      } catch (error) {
        console.error("Error fetching user rank:", error);
      }
    };

    // fetch user's PRs using his uid
    const fetchUserPRs = async () => {
      try {
        const prs = await getUserPRs(userUid);
        setUserPRs(prs);
      } catch (error) {
        console.error("Error fetching user PRs:", error);
      }
    };

    fetchUserDetails();
    fetchUserContriStats();
    fetchUserRank();
    fetchUserPRs();

  }, [userUid]);

  // Single fetch pass for GitHub sourced open + merged PRs - raw results kept
  // separate so both the stats and Recent Activity can derive what they need
  // without re-fetching.
  useEffect(() => {
    if (!userData?.githubUsername) return;

    const fetchGithubPRs = async () => {
      try {
        const [open, merged, closed] = await Promise.all([
          fetchUserPendingPRs(userData.githubUsername),
          fetchUserMergedPRs(userData.githubUsername),
          fetchUserClosedPRs(userData.githubUsername),
        ]);
        setOpenPRs(open);
        setMergedGithubPRs(merged);
        setClosedPRs(closed)
      } catch (error) {
        console.error("Error fetching GitHub PRs:", error);
      }
    };

    fetchGithubPRs();
  }, [userData]);

  // Derived, not fetched - links already submitted, for the merged/unsubmitted diff
  const submittedLinks = userPRs.map((pr) => pr.link);
  const unsubmittedMergedPRs = mergedGithubPRs.filter(
      (pr) => !submittedLinks.includes(pr.html_url)
    );
  const pendingCount = openPRs.length + unsubmittedMergedPRs.length;

  // if the user is not logged in --- redirect the user to the login page 

  useEffect(() => {
    if (!firebase.isLoggedIn) {
      navigate('/github-login');
    }
  }, [firebase.isLoggedIn]);


  //  User details
  const user = {

    name: userData?.displayName || "Developer",
    handle: userData?.githubUsername || "@dev",
    bio: "Full-stack engineer passionate about open source and building communities.",
    joinDate: "JOINED MAY 2026",
    avatar: userData?.photoURL || "https://cdn.jsdelivr.net/gh/alohe/avatars/png/vibrent_6.png",
    socials: {
      github: "#",
      linkedin: "#",
      twitter: "#"
    },

    stats: {
      totalPrs: ((userContriStats?.numberOfPRs || 0) + pendingCount) > 0 ? ((userContriStats?.numberOfPRs || 0) + pendingCount) : "-",
      mergedPrs: userContriStats?.numberOfPRs || "-",
      openPrs: pendingCount > 0 ? pendingCount : "-",
      points: userContriStats?.score || "-",
      rank: userRank || "-",
      level: userContriStats?.numberOfPRs > 10 ? "ELITE CONTRIBUTOR" : "CONTRIBUTOR"
    }
  };

   // Recent Activity — three real sources, normalized into one shape and sorted
  const normalizedSubmitted = userPRs.map((pr) => ({
    title: pr.message,
    link: pr.link,
    repo: pr.repo || "—",
    status: 'merged',
    submitted: true,
    date: pr.time ? pr.time.toDate() : new Date(0),
  }));

  const normalizedOpen = openPRs.map((pr) => ({
    title: pr.title,
    link: pr.html_url,
    repo: pr.repo,
    status: 'open',
    submitted: false,
    date: new Date(pr.created_at),
  }));

  const normalizedUnsubmittedMerged = unsubmittedMergedPRs.map((pr) => ({
    title: pr.title,
    link: pr.html_url,
    repo: pr.repo,
    status: 'merged',
    submitted: false,
    date: new Date(pr.created_at),
  }));

  const normalizedClosed = closedPRs.map((pr) => ({
    title: pr.title,
    link: pr.html_url,
    repo: pr.repo,
    status: 'closed',
    submitted: false, // not applicable — closed-without-merge can never be submitted
    date: new Date(pr.created_at),
  }));

  const recentActivity = [...normalizedSubmitted, ...normalizedOpen, ...normalizedUnsubmittedMerged, ...normalizedClosed]
    .sort((a, b) => b.date - a.date)
    .slice(0, 10);


  // Number of prs submitted by the user
  const prCount = userContriStats?.numberOfPRs || 0;
  // percentage of merged prs -- target is 10 prs for elite contributer
  const progressPercentage = Math.min((prCount / 10) * 100, 100);

  // Contribution section
  const renderContributionGraph = () => {

    // 90 cells are added to this array
    const cells = [];

    // Get current date -
    // 90 days from current date get all the prs submitted by the user
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const prsByDate = {};

    userPRs.forEach(pr => {

      if (pr.time) {
        const d = pr.time.toDate();
        d.setHours(0, 0, 0, 0);
        const timeKey = d.getTime();
        prsByDate[timeKey] = (prsByDate[timeKey] || 0) + 1;
      }

    });

    // Loop for 90 days
    for (let i = 89; i >= 0; i--) {

      const cellDate = new Date(today);
      cellDate.setDate(today.getDate() - i);

      const count = prsByDate[cellDate.getTime()] || 0;

      // Determine intensity based on PR count
      let intensity = 0;

      if (count > 0 && count <= 2) intensity = 1;
      else if (count > 2 && count <= 5) intensity = 2;
      else if (count > 5 && count <= 10) intensity = 3;
      else if (count > 10) intensity = 4;

      // Based on intensity assign colors
      let colorClass = "bg-zinc-900"; // Level 0
      if (intensity === 1) colorClass = "bg-amber-900/40";
      else if (intensity === 2) colorClass = "bg-amber-700/60";
      else if (intensity === 3) colorClass = "bg-amber-500/80";
      else if (intensity === 4) colorClass = "bg-amber-400";

      cells.push(
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: (89 - i) * 0.005, duration: 0.2 }}
          className={`w-full aspect-square rounded-sm ${colorClass} hover:border cursor-pointer transition-all`}
          title={`${count} Contributions on ${cellDate.toLocaleDateString()}`}
        />
      );
    }

    return cells;
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-20 px-10 md:px-20 text-white bg-black ">
      {/* Title */}
      <div className="flex justify-between items-end border-b-2 border-zinc-600 pb-10 mb-10">
        <div className="masker">
          <h1 className="flex items-end font-bold text-[8vw] md:text-[6vw] tracking-tighter leading-[0.8] uppercase ">
            DEVELOPER
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "6vw" }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              className="ml-4 md:ml-6 rounded-md h-[5vw] md:h-[4vw] bg-amber-200 mb-[0.5vw]"
            />
          </h1>
          <h1 className="font-bold text-[8vw] md:text-[6vw] tracking-tighter leading-[0.8] uppercase mt-2">
            PROFILE
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-5 md:px-6 py-3 bg-black text-white border-2 border-white rounded-full text-sm font-bold tracking-widest hover:bg-white hover:text-black hover:border-black transition-colors duration-200 ease-[0.76,0,0.24,1] cursor-pointer md:mb-2"
          title="Log out"
        >
          <LogOut className="w-5 h-5" />
          <span className="hidden md:inline">LOG OUT</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">

        {/* Left Column: Profile */}
        <div className="lg:col-span-4 flex flex-col gap-10">

          {/* Profile Card */}
          <div className="border-2 border-zinc-600 rounded-4xl p-8 flex flex-col gap-6 items-center md:items-start text-center md:text-left">

            <div className="w-48 md:w-full aspect-square border-2 border-zinc-600 rounded-full p-2 bg-zinc-900 flex items-center justify-center overflow-hidden mx-auto md:mx-0">

              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover grayscale opacity-90 contrast-125 hover:grayscale-0 transition-all duration-500 rounded-full" />

            </div>

            <div className="w-full flex flex-col items-center md:items-start gap-4">

              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-none uppercase">{user.name}</h2>

              <div className="flex flex-wrap justify-center md:justify-start items-center gap-3">

                <span className="inline-block bg-amber-200 text-black px-3 py-1 rounded-full text-xs font-bold tracking-widest">
                  {user.handle}
                </span>

                <span className="text-xs font-bold tracking-widest opacity-50 hidden sm:block">•</span>

                <span className="text-xs font-bold tracking-widest opacity-60">
                  {user.joinDate}
                </span>

              </div>

            </div>

            <div className="w-full py-6 border-y-2 border-zinc-800">
              <p className="text-lg font-semibold opacity-80 leading-relaxed text-center md:text-left">
                {user.bio}
              </p>
            </div>

            <div className="w-full flex flex-col">

              <div className="flex items-center justify-between py-4 border-b border-zinc-800/80">
                <span className="text-xs font-bold tracking-widest opacity-50">RANK</span>
                <span className="text-base font-bold text-amber-200">#{user.stats.rank}</span>
              </div>

              <div className="flex items-center justify-between py-4">
                <span className="text-xs font-bold tracking-widest opacity-50">LEVEL</span>
                <span className="text-sm font-bold text-white">{user.stats.level}</span>
              </div>

            </div>

            <div className="w-full flex justify-center md:justify-start gap-4 mt-2">
              {[
                { icon: Github, link: user.socials.github },
                { icon: Linkedin, link: user.socials.linkedin },
                { icon: Twitter, link: user.socials.twitter }
              ].map((social, i) => (
                <a key={i} href={social.link} className="p-3 border-2 border-zinc-500 rounded-full hover:bg-white hover:text-black transition-colors duration-200 ease-[0.76,0,0.24,1]">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>


          </div>
        </div>

        {/* Right Column: Stats */}
        <div className="lg:col-span-8 flex flex-col gap-10">

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "TOTAL PRS", value: user.stats.totalPrs },
              { label: "SUBMITTED", value: user.stats.mergedPrs },
              { label: "PENDING", value: user.stats.openPrs },
              { label: "POINTS", value: user.stats.points }
            ].map((stat, i) => (
              <div key={i} className="border-2 border-zinc-600 rounded-2xl p-6 flex flex-col justify-center items-center gap-2 hover:bg-white hover:text-black transition-colors duration-200 ease-[0.76,0,0.24,1] cursor-default group">
                <div className="text-5xl font-bold tracking-tighter text-white group-hover:text-black">{stat.value}</div>
                <div className="text-xs font-semibold tracking-widest opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Goal Progress */}
          <div className=" p-8">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-3xl font-bold tracking-tight">
                  {prCount >= 10 ? "MILESTONE REACHED" : "NEXT MILESTONE"}
                </h3>
                <p className="text-xs tracking-widest opacity-60 mt-2">
                  {prCount >= 10 ? "YOU ARE AN ELITE CONTRIBUTOR" : "REACH 10 MERGED PRS TO UNLOCK ELITE CONTRIBUTOR"}
                </p>
              </div>
              <div className="text-3xl font-bold text-amber-200">{Math.round(progressPercentage)}%</div>
            </div>

            {/* Progress bar */}
            <div className="w-full h-6 border-2 border-zinc-600 rounded-full bg-black p-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
                className="h-full bg-amber-200 rounded-full"
              />
            </div>
          </div>

          {/* Contribution Graph */}
          <div className="border-2 border-zinc-600 rounded-4xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-bold tracking-tight">CONTRIBUTIONS</h3>


              <div className="text-xs font-semibold tracking-widest opacity-60 border-2 border-zinc-800 rounded-full px-4 py-1.5">PAST 90 DAYS</div>
            </div>

            <div className="grid grid-rows-3 grid-cols-[repeat(30,minmax(0,1fr))] grid-flow-col gap-1 md:gap-1.5 w-full p-4 md:p-6 border-2 border-zinc-800 bg-zinc-950/30 rounded-2xl">
              {renderContributionGraph()}
            </div>

            <div className="flex justify-end items-center gap-2 mt-4 text-xs font-bold tracking-widest opacity-60">
              <span>LESS</span>
              <div className="w-3 h-3 rounded-sm bg-zinc-900 border border-zinc-800"></div>
              <div className="w-3 h-3 rounded-sm bg-amber-900/40 border border-zinc-800"></div>
              <div className="w-3 h-3 rounded-sm bg-amber-700/60 border border-zinc-800"></div>
              <div className="w-3 h-3 rounded-sm bg-amber-500/80 border border-zinc-800"></div>
              <div className="w-3 h-3 rounded-sm bg-amber-400 border border-zinc-800"></div>
              <span>MORE</span>
            </div>

          </div>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="w-full flex flex-col mb-12">
        <div className=" pb-4 mb-2">
          <h2 className="text-white font-semibold text-5xl px-4 ">Recent Activity</h2>
        </div>

        <div className="w-full overflow-x-auto">

          {/* Table for recent Activity */}

          <table className="w-full text-left border-collapse min-w-150 normal-case">
            <thead>
              <tr className="border-b-2 border-zinc-600 text-zinc-300">
                <th className="py-5 px-4 font-medium w-20 text-center">State</th>
                <th className="py-5 px-4 font-medium text-left">Pull Request</th>
                <th className="py-5 px-4 font-medium text-left">Repo</th>
                <th className="py-5 px-4 font-medium text-left">Date</th>
                <th className="py-5 px-4 font-medium text-right">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentActivity.map((pr, index) => (
                <tr key={pr.link} className={`border-b border-zinc-800 hover:bg-zinc-900 transition-colors group cursor-pointer ${index === recentActivity.length - 1 ? 'border-none' : ''}`}>

                  <td className="py-6 px-4 flex justify-center items-center">
                    {pr.status === 'merged' && <CheckCircle className="w-7 h-7 text-amber-200 " />}
                    {pr.status === 'open' && <Clock className="w-7 h-7 text-zinc-400" />}
                    {pr.status === 'closed' && <XCircle className="w-7 h-7 text-red-500" />}
                  </td>

                  <td className="py-6 px-4">
                    <div className="font-medium text-lg flex items-center gap-2 text-white">
                      {pr.title}

                    </div>
                  </td>

                  <td className="py-6 px-4 font-medium text-zinc-400">
                    {pr.repo}
                  </td>

                  <td className="py-6 px-4 font-medium text-zinc-400">
                    {pr.date.toLocaleDateString()}
                  </td>

                  <td className="py-6 px-4 text-right">
                    <span className="inline-flex items-center justify-center px-4 py-1.5 border border-zinc-600 rounded-full text-xs font-medium capitalize">
                      {pr.status}
                    </span>
                    {pr.status === 'merged' && (
                        <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-medium ${
                          pr.submitted ? 'bg-amber-200 text-black' : 'border border-zinc-600 text-zinc-400'
                        }`}>
                          {pr.submitted ? 'Submitted' : 'Not Submitted'}
                        </span>
                      )}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
};

export default ProfilePage;
