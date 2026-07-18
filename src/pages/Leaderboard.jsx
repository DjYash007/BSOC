import React, { useEffect, useState } from 'react';
import { showLeaderboard } from '../services/leaderboard';
import { ChevronDown, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const Leaderboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  // Stores the current value of the search input field
  const [searchQuery, setSearchQuery] = useState('');

  const [leaderboardData, setLeaderboardData] = useState([]);

  useEffect(() => {

    const stopListening = showLeaderboard((data) => {
      setLeaderboardData(data);
    });
    // Fetch data only when leadearboard page renderes
    // After fetching the data stop listening to firestore
    return () => stopListening();

  }, []);

  const data = [...leaderboardData]
    // sort the data in descending order based on score
    .sort((a, b) => b.score - a.score)

    // Map all users // .map() function return a new array
    .map((user, index) => {
      return {
        rank: index + 1,
        name: user.displayName || user.githubUsername,
        score: user.score,
        prs: user.numberOfPRs,
        lastUpdated: user.time ? formatDistanceToNow(user.time.toDate()) + " ago" : "-",
      };
    });

  // Example of data array -- dummy data

  // const data = [
  //   { rank: 1, name: "Jack Wilson", score: 150, prs: 12, lastUpdated: "1 hour ago" },
  //   { rank: 2, name: "Victor Lee", score: 145, prs: 11, lastUpdated: "2 hours ago" },
  //   { rank: 3, name: "Jane Smith", score: 140, prs: 10, lastUpdated: "4 hours ago" },
  //   { rank: 4, name: "John Doe", score: 135, prs: 10, lastUpdated: "5 hours ago" },
  //   { rank: 5, name: "Alice Johnson", score: 130, prs: 9, lastUpdated: "6 hours ago" },
  //   { rank: 6, name: "Bob Williams", score: 125, prs: 9, lastUpdated: "12 hours ago" },
  //   { rank: 7, name: "Charlie Brown", score: 120, prs: 8, lastUpdated: "14 hours ago" },
  //   { rank: 8, name: "David Miller", score: 115, prs: 8, lastUpdated: "1 day ago" },
  //   { rank: 9, name: "Eva Davis", score: 110, prs: 7, lastUpdated: "1 day ago" },
  //   { rank: 10, name: "Frank Wilson", score: 105, prs: 7, lastUpdated: "2 days ago" },
  //   { rank: 11, name: "Grace Moore", score: 100, prs: 6, lastUpdated: "2 days ago" },
  //   { rank: 12, name: "Henry Taylor", score: 95, prs: 6, lastUpdated: "2 days ago" },
  //   { rank: 13, name: "Ivy Anderson", score: 90, prs: 5, lastUpdated: "3 days ago" },
  //   { rank: 14, name: "Jack Thomas", score: 85, prs: 5, lastUpdated: "3 days ago" },
  //   { rank: 15, name: "Karen Jackson", score: 80, prs: 5, lastUpdated: "4 days ago" },
  //   { rank: 16, name: "Liam White", score: 75, prs: 4, lastUpdated: "4 days ago" },
  //   { rank: 17, name: "Mia Harris", score: 70, prs: 4, lastUpdated: "5 days ago" },
  //   { rank: 18, name: "Noah Martin", score: 65, prs: 4, lastUpdated: "5 days ago" },
  //   { rank: 19, name: "Olivia Thompson", score: 60, prs: 3, lastUpdated: "1 week ago" },
  //   { rank: 20, name: "Paul Garcia", score: 55, prs: 3, lastUpdated: "1 week ago" },
  //   { rank: 21, name: "Quinn Martinez", score: 50, prs: 3, lastUpdated: "1 week ago" },
  //   { rank: 22, name: "Rachel Robinson", score: 45, prs: 2, lastUpdated: "1 week ago" },
  //   { rank: 23, name: "Sam Clark", score: 40, prs: 2, lastUpdated: "2 weeks ago" },
  //   { rank: 24, name: "Tina Rodriguez", score: 35, prs: 2, lastUpdated: "2 weeks ago" },
  //   { rank: 25, name: "Uma Lewis", score: 30, prs: 1, lastUpdated: "2 weeks ago" },
  //   { rank: 26, name: "Victor Lee", score: 25, prs: 1, lastUpdated: "3 weeks ago" },
  //   { rank: 27, name: "Wendy Walker", score: 20, prs: 1, lastUpdated: "3 weeks ago" },
  //   { rank: 28, name: "Xavier Hall", score: 15, prs: 1, lastUpdated: "3 weeks ago" },
  //   { rank: 29, name: "Yara Allen", score: 10, prs: 1, lastUpdated: "1 month ago" },
  //   { rank: 30, name: "Zack Young", score: 5, prs: 1, lastUpdated: "1 month ago" },
  // ];

  // filter data based on search query
  const filteredData = data.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // No of users per page
  const itemsPerPage = 15;

  // Total pages based on filtered data
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1; // Fallback to 1 page if empty
  //  data which is sliced for the current page
  const currentData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="w-full min-h-screen flex flex-col pt-32 px-10 md:px-20 pb-20  text-white bg-black">


      <div className='w-full  pb-10 mb-10'>
        <h1 className='text-6xl font-semibold'>Leaderboard</h1>
      </div>

      <div className="w-full flex flex-col items-center">
        {/* 1. Header */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 mb-10">

          {/* Dropdown */}
          <button className="flex items-center gap-2 border-2 border-zinc-500 px-6 py-3 rounded-full font-medium transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black">
            BSoC 2026
            <ChevronDown size={20} />
          </button>

          {/* Search input field */}
          <div className="relative w-full md:w-1/2 lg:w-1/3">
            <div className="flex items-center absolute inset-y-0 left-0 pl-4 pointer-events-none">
              <Search size={20} className="text-zinc-400" />
            </div>
            <input
              type="text"
              placeholder="Search name..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-transparent border-2 border-zinc-500 text-white placeholder-zinc-400 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-white transition-colors"
            />
          </div>
        </div>

        {/* 2. Table */}
        <div className="w-full overflow-x-auto mb-12">
          <table className="w-full text-center border-collapse">
            {/* Table header rows  */}

            <thead>
              <tr className="border-b-2 border-zinc-600 text-zinc-300">
                <th className="py-5 px-4 font-medium w-24">Rank</th>
                <th className="py-5 px-4 font-medium text-left">Name</th>
                <th className="py-5 px-4 font-medium">Score</th>
                <th className="py-5 px-4 font-medium">No of PRs</th>
                <th className="py-5 px-4 font-medium">Last Updated</th>
              </tr>
            </thead>

            {/* Table body rows */}
            <tbody>
              {currentData.map((user, index) => (
                <tr key={index} className="border-b border-zinc-800 hover:bg-zinc-900 transition-colors">
                  <td className=" flex justify-center items-center gap-2 py-6 px-4 text-lg">

                    {user.rank}
                  </td>
                  <td className="py-6 px-4 text-left font-medium text-lg">{user.name}</td>
                  <td className="py-6 px-4">{user.score}</td>
                  <td className="py-6 px-4">{user.prs}</td>
                  <td className="py-6 px-4 text-zinc-400">{user.lastUpdated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 3. Pagination */}
        <div className="flex items-center justify-center gap-4">
          {/* Previous arrow button */}
          <button
            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-zinc-500 transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-white disabled:hover:border-zinc-500 disabled:cursor-not-allowed"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Page number button */}
          <div className="flex gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg transition-colors 

                  ${currentPage === pageNum
                    ? 'bg-amber-200 text-black'
                    : 'border-2 border-zinc-500 text-white hover:bg-zinc-800'
                  }`}
              >
                {pageNum}
              </button>
            ))}
          </div>

          {/* Next arrow button */}
          <button
            className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-zinc-500 transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-white disabled:hover:border-zinc-500 disabled:cursor-not-allowed"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default Leaderboard;