import React, { useState } from 'react';
import { ChevronDown, Search, ChevronLeft, ChevronRight } from 'lucide-react';

const SubmitPr = () => {
  const [selectedRepo, setSelectedRepo] = useState('bsoc-bitbyte/BSoC-Website');
  const [filterDifficulty, setFilterDifficulty] = useState('All');

  const repos = ['bsoc-bitbyte/BSoC-Website', 'bsoc-bitbyte/YDO', 'bsoc-bitbyte/MindShift', 'bsoc-bitbyte/Nudj'];

  const mockPrs = [
    { id: 1, title: "Add Leaderboard UI component and styles", username: "yogee", status: "merged", difficulty: "medium", points: "+50", date: "2 hours ago" },
    { id: 2, title: "Fix Navbar padding on mobile screens", username: "john_doe", status: "open", difficulty: "easy", points: "+20", date: "5 hours ago" },
    { id: 3, title: "Implement complex OAuth 2.0 Flow", username: "alice_smith", status: "closed", difficulty: "hard", points: "0", date: "1 day ago" },
    { id: 4, title: "Update README instructions for local setup", username: "bob_j", status: "open", difficulty: "untagged", points: "0", date: "2 days ago" },
    { id: 5, title: "Refactor API endpoints for efficiency", username: "dev_guru", status: "merged", difficulty: "hard", points: "+100", date: "1 week ago" }
  ];

  const filteredPrs = mockPrs.filter(pr => filterDifficulty === 'All' || pr.difficulty === filterDifficulty.toLowerCase());


  return (
    <div className="w-full min-h-screen flex flex-col pt-32 px-10 md:px-20 pb-20  text-white bg-black">

      {/* Title */}
      <div className='w-full pb-10 mb-6'>
        <h1 className='text-6xl font-semibold text-center'>Select The Repository</h1>
      </div>

      <div className="w-full flex flex-col items-center">

        {/* Repo Dropdown */}
        <div className="relative w-full max-w-md mb-12">

          <select
            value={selectedRepo}
            onChange={(e) => setSelectedRepo(e.target.value)}
            className="w-full appearance-none bg-transparent border-2 border-zinc-500 text-white font-medium py-3 pl-6 pr-12 rounded-full focus:outline-none focus:border-white cursor-pointer transition-all"
          >
            {repos.map(repo => (
              <option key={repo} value={repo} className="bg-zinc-900 text-white">{repo}</option>
            ))}
          </select>

          <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
            <ChevronDown size={20} className="text-white" />
          </div>

        </div>

        {/* Toolbar Row */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 mb-10">

          {/* Difficulty Filter */}
          <div className="relative w-full md:w-auto">

            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="w-full appearance-none bg-transparent border-2 border-zinc-500 text-white font-medium py-3 pl-6 pr-12 rounded-full focus:outline-none focus:border-white transition-colors cursor-pointer"
            >
              <option value="All" className="bg-zinc-900 text-white">Filter by Difficulty</option>
              <option value="Easy" className="bg-zinc-900 text-white">Easy</option>
              <option value="Medium" className="bg-zinc-900 text-white">Medium</option>
              <option value="Hard" className="bg-zinc-900 text-white">Hard</option>
              <option value="Untagged" className="bg-zinc-900 text-white">Untagged</option>
            </select>

            <div className="absolute flex items-center inset-y-0 right-0  px-4 pointer-events-none">
              <ChevronDown size={20} className="text-zinc-400" />
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-1/2 lg:w-1/3">
            <div className="flex items-center absolute inset-y-0 left-0 pl-4 pointer-events-none">
              <Search size={20} className="text-zinc-400" />
            </div>
            <input
              type="text"
              placeholder="Search PR..."
              className="w-full bg-transparent border-2 border-zinc-500 text-white placeholder-zinc-400 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-white transition-colors"
            />
          </div>

        </div>

        {/* PR List Section */}
        <div className="w-full flex flex-col mb-12">

          <div className="border-b-2 border-zinc-600 pb-4 mb-2">
            <h2 className="text-zinc-300 font-medium text-lg px-4">Pull Requests:</h2>
          </div>

          <div className="flex flex-col">

            {filteredPrs.length === 0 ? (
              <div className="py-16 text-center text-zinc-400 text-lg">No PRs found matching your filters.</div>
            ) : (

              filteredPrs.map(pr => (
                <div key={pr.id} className="flex flex-col md:flex-row md:items-center justify-between py-6 px-4 border-b border-zinc-800 hover:bg-zinc-900 transition-colors">

                  {/* Left: PR Info */}
                  <div className="flex flex-col gap-2 mb-4 md:mb-0">

                    <a href="#" className="text-lg font-medium text-white hover: transition-colors">{pr.title}</a>

                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm font-medium text-zinc-500">
                        by <span className="text-zinc-300">{pr.username}</span>
                      </p>
                    </div>

                  </div>

                  {/* Right: Points & Date */}

                  <div className="flex items-center gap-6">
                    <span className="text-lg font-medium">{pr.points} pts</span>
                    <span className="text-sm text-zinc-400">{pr.date}</span>
                  </div>

                </div>
              ))
            )}
          </div>
        </div>

        {/* Pagination & Total Count */}
        <div className="w-full flex flex-col gap-6 items-center">
          <p className="text-zinc-400 text-sm">
            Showing {filteredPrs.length} of {mockPrs.length} Pull Requests
          </p>

          <div className="flex items-center justify-center gap-4">

            <button className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-zinc-500 transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-white disabled:hover:border-zinc-500 disabled:cursor-not-allowed" disabled>
              <ChevronLeft size={24} />
            </button>

            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-amber-200 text-black font-bold text-lg">
              1
            </button>

            <button className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-zinc-500 transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50">
              <ChevronRight size={24} />
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SubmitPr;
