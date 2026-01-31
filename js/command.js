const data = [
/* ================= COMMON ================= */
{level:"common",cmd:"git init",desc:"Create a new repository",exp:"Initializes a Git repository by creating a .git directory.",ex:"git init",keys:"init start repo"},
{level:"common",cmd:"git status",desc:"Check repo status",exp:"Shows modified, staged and untracked files.",ex:"git status",keys:"status state"},
{level:"common",cmd:"git add .",desc:"Stage all files",exp:"Adds all changes to staging area.",ex:"git add .",keys:"add stage"},
{level:"common",cmd:"git add file",desc:"Stage specific file",exp:"Stages a single file.",ex:"git add index.html",keys:"add file"},
{level:"common",cmd:"git commit -m",desc:"Save changes",exp:"Creates a commit with message.",ex:"git commit -m \"msg\"",keys:"commit save"},
{level:"common",cmd:"git log",desc:"View history",exp:"Shows commit history.",ex:"git log",keys:"log history"},
{level:"common",cmd:"git log --oneline",desc:"Short history",exp:"Displays compact commit history.",ex:"git log --oneline",keys:"log short"},
{level:"common",cmd:"git clone",desc:"Copy repo",exp:"Clones a remote repository.",ex:"git clone URL",keys:"clone copy"},
{level:"common",cmd:"git pull",desc:"Fetch + merge",exp:"Downloads and merges changes.",ex:"git pull",keys:"pull update"},
{level:"common",cmd:"git push",desc:"Upload changes",exp:"Uploads commits to remote.",ex:"git push",keys:"push upload"},
{level:"common",cmd:"git branch",desc:"List branches",exp:"Shows all branches.",ex:"git branch",keys:"branch list"},
{level:"common",cmd:"git checkout",desc:"Switch branch",exp:"Moves HEAD to another branch.",ex:"git checkout dev",keys:"checkout switch"},
{level:"common",cmd:"git switch",desc:"Switch branch",exp:"Modern alternative to checkout.",ex:"git switch main",keys:"switch"},
{level:"common",cmd:"git rm",desc:"Delete file",exp:"Removes file from repo.",ex:"git rm file.txt",keys:"remove delete"},
{level:"common",cmd:"git mv",desc:"Rename file",exp:"Moves or renames file.",ex:"git mv a b",keys:"move rename"},
{level:"common",cmd:"git show",desc:"Show commit",exp:"Displays commit details.",ex:"git show HEAD",keys:"show commit"},
{level:"common",cmd:"git help",desc:"Help manual",exp:"Shows Git help pages.",ex:"git help log",keys:"help manual"},
{level:"common",cmd:"git --version",desc:"Check version",exp:"Displays Git version.",ex:"git --version",keys:"version"},
{level:"common",cmd:"git config user.name",desc:"Set name",exp:"Sets Git username.",ex:"git config --global user.name \"Athul\"",keys:"config name"},
{level:"common",cmd:"git config user.email",desc:"Set email",exp:"Sets Git email.",ex:"git config --global user.email \"a@b.com\"",keys:"config email"},

/* ================= GOOD ================= */
{level:"good",cmd:"git diff",desc:"Compare changes",exp:"Shows differences between commits/files.",ex:"git diff",keys:"diff compare"},
{level:"good",cmd:"git diff --staged",desc:"Compare staged",exp:"Shows staged differences.",ex:"git diff --staged",keys:"diff staged"},
{level:"good",cmd:"git restore",desc:"Restore file",exp:"Restores file from commit.",ex:"git restore file",keys:"restore undo"},
{level:"good",cmd:"git fetch",desc:"Download objects",exp:"Fetches data without merging.",ex:"git fetch",keys:"fetch remote"},
{level:"good",cmd:"git remote -v",desc:"List remotes",exp:"Shows remote URLs.",ex:"git remote -v",keys:"remote"},
{level:"good",cmd:"git tag",desc:"Create tag",exp:"Marks commits.",ex:"git tag v1.0",keys:"tag version"},
{level:"good",cmd:"git blame",desc:"Line author",exp:"Shows who modified lines.",ex:"git blame file",keys:"blame author"},
{level:"good",cmd:"git grep",desc:"Search text",exp:"Searches content.",ex:"git grep hello",keys:"grep search"},
{level:"good",cmd:"git clean -f",desc:"Remove untracked",exp:"Deletes untracked files.",ex:"git clean -f",keys:"clean delete"},
{level:"good",cmd:"git revert",desc:"Undo commit",exp:"Creates new commit to undo.",ex:"git revert HEAD",keys:"revert undo"},
{level:"good",cmd:"git commit --amend",desc:"Edit commit",exp:"Modifies last commit.",ex:"git commit --amend",keys:"amend edit"},
{level:"good",cmd:"git shortlog",desc:"Commit summary",exp:"Shows author summary.",ex:"git shortlog",keys:"shortlog"},
{level:"good",cmd:"git archive",desc:"Export repo",exp:"Creates archive.",ex:"git archive HEAD",keys:"archive"},
{level:"good",cmd:"git describe",desc:"Describe commit",exp:"Shows nearest tag.",ex:"git describe",keys:"describe"},
{level:"good",cmd:"git notes",desc:"Add notes",exp:"Adds notes to commits.",ex:"git notes add",keys:"notes"},

/* ================= MASTER ================= */
{level:"master",cmd:"git merge",desc:"Merge branches",exp:"Combines branches.",ex:"git merge dev",keys:"merge"},
{level:"master",cmd:"git rebase",desc:"Rewrite history",exp:"Moves commits.",ex:"git rebase main",keys:"rebase"},
{level:"master",cmd:"git reset --hard",desc:"Danger reset",exp:"Deletes changes permanently.",ex:"git reset --hard",keys:"reset hard"},
{level:"master",cmd:"git stash",desc:"Save temp",exp:"Stores changes temporarily.",ex:"git stash",keys:"stash"},
{level:"master",cmd:"git stash pop",desc:"Apply stash",exp:"Applies and deletes stash.",ex:"git stash pop",keys:"stash pop"},
{level:"master",cmd:"git cherry-pick",desc:"Pick commit",exp:"Applies single commit.",ex:"git cherry-pick id",keys:"cherry pick"},
{level:"master",cmd:"git reflog",desc:"Recover commits",exp:"Shows reference log.",ex:"git reflog",keys:"reflog"},
{level:"master",cmd:"git gc",desc:"Cleanup repo",exp:"Optimizes repository.",ex:"git gc",keys:"gc cleanup"},
{level:"master",cmd:"git fsck",desc:"Check integrity",exp:"Checks repo health.",ex:"git fsck",keys:"fsck"},
{level:"master",cmd:"git prune",desc:"Delete objects",exp:"Removes unreachable objects.",ex:"git prune",keys:"prune"},

/* ================= INDUSTRY ================= */
{level:"industry",cmd:"git pull --rebase",desc:"Clean pull",exp:"Avoids merge commits.",ex:"git pull --rebase",keys:"pull rebase"},
{level:"industry",cmd:"git push --force-with-lease",desc:"Safe force push",exp:"Force push safely.",ex:"git push --force-with-lease",keys:"force push"},
{level:"industry",cmd:"git submodule add",desc:"Add submodule",exp:"Adds repo inside repo.",ex:"git submodule add URL",keys:"submodule"},
{level:"industry",cmd:"git worktree",desc:"Multiple dirs",exp:"Multiple working trees.",ex:"git worktree add",keys:"worktree"},
{level:"industry",cmd:"git lfs install",desc:"Large files",exp:"Enable Git LFS.",ex:"git lfs install",keys:"lfs"},
{level:"industry",cmd:"git maintenance",desc:"Repo care",exp:"Runs maintenance.",ex:"git maintenance run",keys:"maintenance"},

/* ================= MEGA PRO ================= */
{level:"megapro",cmd:"git filter-branch",desc:"Rewrite history",exp:"Rewrites entire history.",ex:"git filter-branch",keys:"filter"},
{level:"megapro",cmd:"git fast-export",desc:"Export history",exp:"Exports repo data.",ex:"git fast-export",keys:"export"},
{level:"megapro",cmd:"git fast-import",desc:"Import history",exp:"Imports repo data.",ex:"git fast-import",keys:"import"},
{level:"megapro",cmd:"git cat-file",desc:"Inspect object",exp:"Reads Git objects.",ex:"git cat-file -p",keys:"cat file"},
{level:"megapro",cmd:"git update-ref",desc:"Low-level ref",exp:"Updates references.",ex:"git update-ref",keys:"ref"}
];

const container = document.getElementById("commands");
const search = document.getElementById("search");

function render(filter="") {
  container.innerHTML = "";
  data.forEach(d => {
    const text = (d.cmd + d.desc + d.exp + d.keys).toLowerCase();
    if (!text.includes(filter)) return;

    const el = document.createElement("div");
    el.className = "command";
    el.onclick = () => el.classList.toggle("open");
    el.innerHTML = `
      <div class="level ${d.level}">${d.level.toUpperCase()}</div>
      <div class="command-title"><code>${d.cmd}</code></div>
      <div class="command-desc">${d.desc}</div>
      <div class="details notranslate">
<b>Explanation:</b> ${d.exp}<br><br>
<b>Example:</b><br>${d.ex}
      </div>
    `;
    container.appendChild(el);
  });
}

search.oninput = e => render(e.target.value.toLowerCase());
render();