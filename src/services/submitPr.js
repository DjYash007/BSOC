// This code is to resolve difficulty from the selected PR
import axios from 'axios';

const difficultyOptions = {
  Easy: '15',
  Medium: '30',
  Hard: '50',
};

const fetchMergedPRs = async (repoFullName) => {
  const response = await axios.get(
    `https://api.github.com/repos/${repoFullName}/pulls?state=closed`
  );
  return response.data.filter((pr) => pr.merged_at != null);
};

const parseLinkedIssueNumber = (bodyText) => {
  if (!bodyText) return null;
  const patterns = [
    /\b(?:close|closes|closed)\s*:?\s*#(\d+)\b/i,
    /\b(?:fix|fixes|fixed)\s*:?\s*#(\d+)\b/i,
    /\b(?:resolve|resolves|resolved)\s*:?\s*#(\d+)\b/i,
    /\b(?:fix|fixes|fixed)\s+part\s+of\s+#(\d+)/i,
  ];
  for (const pattern of patterns) {
    const match = bodyText.match(pattern);
    if (match) return Number(match[1]);
  }
  return null;
};

const getLinkedIssue = (pr) => {
  return parseLinkedIssueNumber(pr.body);
};

const getIssueLabels = async (repoFullName, issueNumber) => {
  if (!issueNumber) return [];
  try {
    const response = await axios.get(
      `https://api.github.com/repos/${repoFullName}/issues/${issueNumber}`
    );
    return response.data.labels || [];
  } catch (error) {
    console.error(`Failed to fetch labels for issue #${issueNumber}:`, error);
    return [];
  }
};

const resolveLabels = async (repoFullName, pr) => {
  if (pr.labels?.length) return pr.labels;
  const issueNumber = getLinkedIssue(pr);
  if (!issueNumber) return [];
  return await getIssueLabels(repoFullName, issueNumber);
};

const containsName = (labels, name) =>
  labels.some((item) => item.name.toLowerCase().includes(name.toLowerCase()));

const resolveDifficulty = (labels) => {
  if (containsName(labels, 'easy')) return 'Easy';
  if (containsName(labels, 'medium')) return 'Medium';
  if (containsName(labels, 'hard')) return 'Hard';
  return null;
};

const resolveBSoCLabel = (labels) => containsName(labels, "BSoC'26");

const getPRMetadata = async (repoFullName, pr) => {
  const labels = await resolveLabels(repoFullName, pr);
  return {
    labels,
    difficulty: resolveDifficulty(labels),
    isBsoc26: resolveBSoCLabel(labels),
  };
};

export {
  difficultyOptions,
  fetchMergedPRs,
  parseLinkedIssueNumber,
  getLinkedIssue,
  getIssueLabels,
  resolveLabels,
  resolveDifficulty,
  resolveBSoCLabel,
  getPRMetadata,
};

