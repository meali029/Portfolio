/**
 * GitHub's Open Graph image (repo card with name, description and stars)
 */
export const getGitHubRepoPreviewUrl = (githubUrl) => {
  const match = githubUrl?.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) return null;

  const [, username, repo] = match;
  return `https://opengraph.githubassets.com/1/${username}/${repo}`;
};

/**
 * Preview image for a project: its own thumbnail (see public/projects) if set,
 * otherwise the GitHub repo card.
 */
export const getThumbnailUrl = (project) =>
  project.thumbnail || getGitHubRepoPreviewUrl(project.source);
