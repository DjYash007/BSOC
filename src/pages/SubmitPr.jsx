import React, { useState, useEffect } from 'react';
import { ChevronDown, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import PrConfirmModal from '../components/PrConfirmModal';
import { fetchMergedPRs, getPRMetadata } from '../services/submitPr';
import { submitPR, subscribeToSubmittedLinks } from '../services/dashboard';
import { useFirebase } from '../context/Firebase';
import { userInfo } from '../services/user';

const SubmitPr = () => {
  const { user } = useFirebase();

  const [selectedRepo, setSelectedRepo] = useState('bsoc-bitbyte/BSoC-Website');
  const [searchQuery, setSearchQuery] = useState('');

  const [mergedPrs, setMergedPrs] = useState([]);
  const [submittedLinks, setSubmittedLinks] = useState([]);
  const [prs, setPrs] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [fetchErr, setFetchErr] = useState(null);

  const [selectedPR, setSelectedPR] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [metadataLoading, setMetadataLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [currentUsername, setCurrentUsername] = useState(null);
  const [usernameLoading, setUsernameLoading] = useState(true);

  const repos = ['bsoc-bitbyte/BSoC-Website', 'bsoc-bitbyte/YDO_26', 'bsoc-bitbyte/Nudj', 'bsoc-bitbyte/rustats', 'bsoc-bitbyte/Splitt', 'bsoc-bitbyte/Summer-of-ML-26', 'BattleGround-Mobile-jabalpur'];

  // Refetch from GitHub whenever the selected repo changes
  useEffect(() => {
    setFetchLoading(true);
    setFetchErr(null);
    fetchMergedPRs(selectedRepo)
      .then(setMergedPrs)
      .catch((err) => {
        console.error(err);
        setFetchErr('Could not fetch PRs. Rate limit may have been exceeded - try again later.');
      })
      .finally(() => setFetchLoading(false));
  }, [selectedRepo]);

    useEffect(() => {
    if (!user?.uid) return;
    userInfo(user.uid).then((data) => {
      setCurrentUsername(data?.githubUsername ?? null);
      setUsernameLoading(false);
    });
  }, [user]);
  // Live subscription to dashboard-2026 — fires on mount, and on every change from any user
  useEffect(() => {
    const unsubscribe = subscribeToSubmittedLinks(setSubmittedLinks);
    return () => unsubscribe();
  }, []);

  // Recompute visible list whenever either the fetched PRs or live submissions change
  useEffect(() => {
    const available = mergedPrs.filter((pr) => {
      const timesSubmitted = submittedLinks.filter((link) => link === pr.html_url).length;
      const assigneeCount = pr.assignees?.length || 0;
      return timesSubmitted < assigneeCount || !submittedLinks.includes(pr.html_url);
    });
    setPrs(available);
  }, [mergedPrs, submittedLinks]);

  const filteredPrs = prs.filter((pr) =>
    pr.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openModal = async (pr) => {
    setSelectedPR(pr);
    setShowModal(true);
    setMetadata(null);
    setMetadataLoading(false);

    const result = await getPRMetadata(selectedRepo, pr);
    setMetadata(result);
    setMetadataLoading(false);
  };


  
  useEffect(() => {
    if (!selectedPR || usernameLoading) return;

    const isOwnPR = selectedPR.user?.login === currentUsername;
    if (!isOwnPR) return; // no need to hit GitHub for labels — it's blocked either way

    setMetadataLoading(true);
    getPRMetadata(selectedRepo, selectedPR).then((result) => {
      setMetadata(result);
      setMetadataLoading(false);
    });
  }, [selectedPR, currentUsername, usernameLoading]);

  const closeModal = () => {
    setShowModal(false);
    setSelectedPR(null);
    setMetadata(null);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await submitPR({ pr: selectedPR, difficulty: metadata.difficulty, currentUser: user, repoFullName: selectedRepo, });
      closeModal();
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col pt-32 px-10 md:px-20 pb-20  text-white bg-black">

      <div className='w-full pb-10 mb-6'>
        <h1 className='text-6xl font-semibold text-center'>Select The Repository</h1>
      </div>

      <div className="w-full flex flex-col items-center">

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

        <div className="w-full flex justify-end mb-10">
          <div className="relative w-full md:w-1/2 lg:w-1/3">
            <div className="flex items-center absolute inset-y-0 left-0 pl-4 pointer-events-none">
              <Search size={20} className="text-zinc-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PR..."
              className="w-full bg-transparent border-2 border-zinc-500 text-white placeholder-zinc-400 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-white transition-colors"
            />
          </div>
        </div>

        <div className="w-full flex flex-col mb-12">
          <div className="border-b-2 border-zinc-600 pb-4 mb-2">
            <h2 className="text-zinc-300 font-medium text-lg px-4">Pull Requests:</h2>
          </div>

          <div className="flex flex-col">
            {fetchLoading ? (
              <div className="py-16 text-center text-zinc-400 text-lg">Loading PRs...</div>
            ) : fetchErr ? (
              <div className="py-16 text-center text-red-400 text-lg">{fetchErr}</div>
            ) : filteredPrs.length === 0 ? (
              <div className="py-16 text-center text-zinc-400 text-lg">No PRs found matching your search.</div>
            ) : (
              filteredPrs.map(pr => (
                <div
                  key={pr.id}
                  onClick={() => openModal(pr)}
                  className="flex flex-col md:flex-row md:items-center justify-between py-6 px-4 border-b border-zinc-800 hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  <div className="flex flex-col gap-2 mb-4 md:mb-0">
                    <span className="text-lg font-medium text-white">{pr.title}</span>
                    <div className="flex items-center gap-3 mt-1">
                      <p className="text-sm font-medium text-zinc-500">
                        by <span className="text-zinc-300">{pr.user.login}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="w-full flex flex-col gap-6 items-center">
          <p className="text-zinc-400 text-sm">
            Showing {filteredPrs.length} of {prs.length} Pull Requests
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-zinc-500 transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-white disabled:hover:border-zinc-500 disabled:cursor-not-allowed" disabled>
              <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full bg-amber-200 text-black font-bold text-lg">1</button>
            <button className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-zinc-500 transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

      </div>

      {showModal && (
        <PrConfirmModal
          pr={selectedPR}
          metadata={metadata}
          loading={metadataLoading}
          submitting={submitting}
          currentUsername={currentUsername}
          usernameLoading={usernameLoading}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
};

export default SubmitPr;