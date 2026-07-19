// Code to retrive pending/open prs of the user opened in bsoc-bitbyte repo

import axios from 'axios';

const fetchUserPendingPRs = async (githubUsername) => {
  const response = await axios.get(
    `https://api.github.com/search/issues?q=is:pr+is:open+author:${githubUsername}+org:bsoc-bitbyte`
  );

  return response.data.items.map((item) => ({
    title: item.title,
    html_url: item.html_url,
    repo: item.repository_url.split('/').slice(-2).join('/'), // extracts "org/repo" from the API URL
    created_at: item.created_at,
  }));
};

const fetchUserMergedPRs = async (githubUsername) => {
  const response = await axios.get(
    `https://api.github.com/search/issues?q=is:pr+is:merged+author:${githubUsername}+org:bsoc-bitbyte`
  );
  return response.data.items.map((item) => ({
    title: item.title,
    html_url: item.html_url,
    repo: item.repository_url.split('/').slice(-2).join('/'),
    created_at: item.created_at,
  }));
};

const fetchUserClosedPRs = async (githubUsername) => {
  const response = await axios.get(
    `https://api.github.com/search/issues?q=is:pr+is:closed+is:unmerged+author:${githubUsername}+org:bsoc-bitbyte`
  );
  return response.data.items.map((item) => ({
    title: item.title,
    html_url: item.html_url,
    repo: item.repository_url.split('/').slice(-2).join('/'),
    created_at: item.created_at,
  }));
};

export { fetchUserPendingPRs, fetchUserMergedPRs, fetchUserClosedPRs };
