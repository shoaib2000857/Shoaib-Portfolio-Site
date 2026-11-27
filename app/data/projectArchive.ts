import publicRepositories from "./public-repositories.json";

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

export const projectArchiveItems = publicRepositories as ProjectArchiveItem[];
