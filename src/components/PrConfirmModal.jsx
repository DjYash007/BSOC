import React, {useState, useEffect} from 'react';
import { X, MoveUpRight } from 'lucide-react';

const PrConfirmModal = ({ pr, metadata, loading, submitting, currentUsername, usernameLoading, onClose, onSubmit }) => {
  if (!pr) return null;

  const [showOwnershipWarning, setShowOwnershipWarning] = useState(false);

  const isOwnPR = (pr?.user?.login || pr.author)=== currentUsername;

  useEffect(() => {
    setShowOwnershipWarning(false);

    if (usernameLoading || isOwnPR) return; 

    const timer = setTimeout(() => {
      setShowOwnershipWarning(true);
    }, 600); // adjust delay to taste

    return () => clearTimeout(timer); 
  }, [pr, usernameLoading, isOwnPR]);

  const { difficulty, isBsoc26 } = metadata || {};
  const canSubmit = !usernameLoading && isOwnPR && !loading && difficulty && isBsoc26;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-lg bg-black border-2 border-zinc-600 rounded-3xl p-8 relative">

        <button
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full border-2 border-zinc-500 p-2 cursor-pointer transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black"
        >
          <X size={18} />
        </button>

        <h2 className="text-3xl font-semibold text-white pr-10 mb-2">{pr.title}</h2>
        <a
        
          href={pr.html_url}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-zinc-400 hover:text-white flex items-center gap-1 mb-8 w-fit"
        >
          View on GitHub <MoveUpRight size={14} />
        </a>

       {usernameLoading ? (
          <p className="text-sm text-zinc-500 mb-4">Verifying your identity...</p>
        ) : !isOwnPR ? (
          showOwnershipWarning && (
            <p className="text-sm text-red-400 mb-4">
              You can only submit PRs you authored yourself.
            </p>
          )
        ) : (
          <>
            <div className="flex flex-col gap-4 mb-8">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <span className="text-zinc-400 text-sm uppercase tracking-wide">Difficulty</span>
                {loading ? (
                  <span className="text-zinc-500 text-sm">Resolving...</span>
                ) : difficulty ? (
                  <span className="bg-amber-200 text-black px-4 py-1 rounded-full text-sm font-bold">
                    {difficulty}
                  </span>
                ) : (
                  <span className="text-zinc-500 text-sm">Not assigned</span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span className="text-zinc-400 text-sm uppercase tracking-wide">BSoC'26 tag</span>
                {loading ? (
                  <span className="text-zinc-500 text-sm">Resolving...</span>
                ) : (
                  <span className={isBsoc26 ? "text-amber-200 font-semibold text-sm" : "text-zinc-500 text-sm"}>
                    {isBsoc26 ? "Confirmed" : "Missing"}
                  </span>
                )}
              </div>
            </div>

            {!loading && (!difficulty || !isBsoc26) && (
              <p className="text-sm text-red-400 mb-4">
                Ask a maintainer to assign a difficulty and the BSoC'26 tag before submitting.
              </p>
            )}
          </>
        )}

        <button
          onClick={onSubmit}
          disabled={!canSubmit || submitting}
          className="w-full border-2 border-zinc-500 px-8 py-3 rounded-full font-medium cursor-pointer transition-colors duration-200 ease-[0.76,0,0.24,1] hover:bg-white hover:text-black hover:border-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-white disabled:hover:border-zinc-500"
        >
          {submitting ? "Submitting..." : "Submit PR"}
        </button>

      </div>
    </div>
  );
};

export default PrConfirmModal;