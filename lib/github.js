import "server-only";

const owner = process.env.GITHUB_OWNER;
const repo = process.env.GITHUB_REPO;
const branch = process.env.GITHUB_BRANCH || "main";

export async function readGithubJson(path, fallback) {
  if (!owner || !repo || !process.env.GITHUB_TOKEN) return fallback;
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    },
    next: { revalidate: 60 }
  });
  if (!response.ok) throw new Error(`GitHub content unavailable (${response.status})`);
  const data = await response.json();
  return JSON.parse(Buffer.from(data.content, "base64").toString("utf8"));
}

export async function writeGithubJson(path, value) {
  if (!owner || !repo || !process.env.GITHUB_TOKEN) {
    throw new Error("GitHub integration is not configured.");
  }
  const getResponse = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28"
      },
      cache: "no-store"
    }
  );
  if (!getResponse.ok && getResponse.status !== 404) {
    throw new Error(`Unable to read existing content (${getResponse.status})`);
  }
  const existing = getResponse.ok ? await getResponse.json() : null;
  const response = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: `Update ${path}`,
        content: Buffer.from(JSON.stringify(value, null, 2)).toString("base64"),
        branch,
        ...(existing?.sha ? { sha: existing.sha } : {})
      }),
      cache: "no-store"
    }
  );
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`GitHub update failed (${response.status}): ${detail}`);
  }
  return response.json();
}
