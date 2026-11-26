import rawInventory from "../../github_inventory/github_inventory.json";

export type ProjectArchiveItem = {
  name: string;
  fullName: string;
  githubUrl: string;
  language: string | null;
  owner: string;
  source: "Team" | "Personal";
  kind: "Fork" | "Original";
  year: string;
};

export const projectArchiveItems: ProjectArchiveItem[] = rawInventory
  .filter((repo) => repo.private === false && /^[\w.-]+\/[\w.-]+$/.test(repo.full_name))
  .sort((left, right) => right.pushed_at.localeCompare(left.pushed_at))
  .map((repo) => ({
    name: repo.name,
    fullName: repo.full_name,
    githubUrl: `https://github.com/${repo.full_name}`,
    language: repo.primary_language,
    owner: repo.full_name.split("/")[0],
    source: repo.source_type === "org" ? "Team" : "Personal",
    kind: repo.fork ? "Fork" : "Original",
    year: repo.created_at.slice(0, 4),
  }));
