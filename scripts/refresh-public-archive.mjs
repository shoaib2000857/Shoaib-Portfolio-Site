import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

function api(...args) {
  return JSON.parse(
    execFileSync("gh", ["api", ...args], { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 })
  );
}

const username = "shoaib2000857";
const affiliated = api(
  "--paginate",
  "--slurp",
  "user/repos?affiliation=owner,collaborator,organization_member&per_page=100"
).flat();
const oldArchive = JSON.parse(
  readFileSync(new URL("../github_inventory/github_inventory.json", import.meta.url), "utf8")
);
const query =
  "query($endCursor:String){viewer{repositoriesContributedTo(first:100,after:$endCursor,includeUserRepositories:false,privacy:PUBLIC){nodes{nameWithOwner} pageInfo{hasNextPage endCursor}}}}";
const contributionPages = api("graphql", "--paginate", "--slurp", "-f", "query=" + query);
const known = new Set(oldArchive.map((item) => item.full_name));
for (const page of contributionPages) {
  for (const node of page.data.viewer.repositoriesContributedTo.nodes)
    known.add(node.nameWithOwner);
}

const byName = new Map(affiliated.map((item) => [item.full_name.toLowerCase(), item]));
for (const name of known) {
  if (byName.has(name.toLowerCase())) continue;
  try {
    const repo = api("repos/" + name);
    byName.set(name.toLowerCase(), repo);
  } catch (error) {
    if (!String(error.stderr).includes("404")) throw error;
  }
}
const approvedExternal = new Set([...known].map((name) => name.toLowerCase()));
const entries = new Map();
for (const repo of byName.values()) {
  if (repo.visibility !== "public" || repo.private !== false) continue;
  const personal = repo.owner.login.toLowerCase() === username;
  if (!personal && !approvedExternal.has(repo.full_name.toLowerCase())) continue;
  entries.set(repo.id, {
    name: repo.name,
    fullName: repo.full_name,
    githubUrl: repo.html_url,
    language: repo.language,
    owner: repo.owner.login,
    source: personal ? "Personal" : "Team",
    kind: repo.fork ? "Fork" : "Original",
    year: repo.created_at.slice(0, 4),
  });
}
const output = [...entries.values()].sort((a, b) => a.fullName.localeCompare(b.fullName, "en"));
writeFileSync(
  new URL("../app/data/public-repositories.json", import.meta.url),
  JSON.stringify(output, null, 2) + "\n"
);
console.log(
  `Reviewed ${affiliated.length} affiliated repositories, including ${affiliated.filter((repo) => repo.private).length} private. Catalogued ${output.length} verified public repositories.`
);
