const output = document.getElementById("output");
const input = document.getElementById("commandInput");
const explanations = {

  /* ======================
     BASICS
  ====================== */
  "git init":
    "Initializes a NEW Git repository in the current directory.\nCreates a hidden .git folder which stores all Git data.\nUse this when starting a new project.",

  "git status":
    "Shows the current state of the working directory.\nTells you which files are:\n• Untracked\n• Modified\n• Staged\nRun this command very often.",

  "git add":
    "Stages files so Git starts tracking changes.\nExample: git add file.txt\nRequired before committing.",

  "git add .":
    "Stages ALL modified and new files in the current directory.\nUse carefully to avoid staging unwanted files.",

  "git commit":
    "Creates a snapshot of staged changes and saves it to history.\nCommits are permanent records.",

  "git commit -m":
    "Commits staged changes with a message.\nExample: git commit -m \"Fix login bug\"",

  "git commit --amend":
    "Edits the most recent commit.\nUsed to change commit message or add forgotten files.\n⚠ Avoid if commit is already pushed.",

  /* ======================
     HISTORY & DIFF
  ====================== */
  "git log":
    "Displays commit history in reverse chronological order.\nShows commit hash, author, date, and message.",

  "git log --oneline":
    "Shows compact commit history (one line per commit).\nUseful for quick overview.",

  "git show":
    "Displays details of a specific commit including changes.\nExample: git show <commit-hash>",

  "git diff":
    "Shows differences between working directory and last commit.\nHelps review changes before staging.",

  "git diff --staged":
    "Shows differences between staged files and last commit.",

  /* ======================
     BRANCHING
  ====================== */
  "git branch":
    "Lists all local branches.\nThe current branch is marked with *.",

  "git branch -a":
    "Lists ALL branches (local + remote).",

  "git branch -d":
    "Deletes a local branch.\nExample: git branch -d feature-x\nFails if branch has unmerged changes.",

  "git checkout":
    "Switches between branches or restores files.\nOlder but powerful command.",

  "git checkout -b":
    "Creates a new branch AND switches to it.\nExample: git checkout -b new-feature",

  "git switch":
    "Modern and safer alternative to checkout for switching branches.",

  "git switch -c":
    "Creates a new branch and switches to it.\nEquivalent to checkout -b.",

  "git merge":
    "Merges another branch into the current branch.\nCombines histories.",

  "git merge --no-ff":
    "Forces a merge commit even if fast-forward is possible.\nKeeps history explicit.",

  /* ======================
     REMOTE / GITHUB
  ====================== */
  "git remote":
    "Manages remote repositories (like GitHub).",

  "git remote -v":
    "Shows remote URLs for fetch and push.",

  "git remote add origin":
    "Links local repo to a remote repository.\nExample: git remote add origin <url>",

  "git clone":
    "Downloads a repository from a remote URL.\nCreates a full local copy.",

  "git fetch":
    "Downloads changes from remote WITHOUT merging.\nSafe way to inspect updates.",

  "git pull":
    "Fetches changes from remote AND merges into current branch.\nEquivalent to fetch + merge.",

  "git pull --rebase":
    "Pulls changes and rebases local commits on top.\nKeeps history clean.",

  "git push":
    "Uploads local commits to remote repository.",

  "git push -u origin main":
    "Pushes branch and sets upstream.\nAllows future git push without arguments.",

  "git push --force":
    "Forces push by overwriting remote history.\n⚠ Dangerous – avoid on shared branches.",

  /* ======================
     STASH & CLEAN
  ====================== */
  "git stash":
    "Temporarily saves uncommitted changes.\nUseful when switching branches quickly.",

  "git stash list":
    "Shows all stashed changes.",

  "git stash apply":
    "Restores stashed changes but keeps them in stash.",

  "git stash pop":
    "Restores and removes latest stash.",

  "git clean -f":
    "Deletes untracked files permanently.\n⚠ Cannot be undone.",

  /* ======================
     RESET / UNDO
  ====================== */
  "git reset":
    "Moves HEAD to another commit.\nCan undo commits depending on mode.",

  "git reset --soft":
    "Undo commit but keep changes staged.",

  "git reset --mixed":
    "Undo commit and unstage changes (default).",

  "git reset --hard":
    "Completely removes commits and changes.\n⚠ Dangerous – data loss possible.",

  "git revert":
    "Creates a new commit that undoes a previous commit.\nSafe for shared repositories.",

  /* ======================
     TAGS & RELEASES
  ====================== */
  "git tag":
    "Lists or creates tags.\nUsed for versioning releases.",

  "git tag v1.0":
    "Creates a lightweight tag named v1.0.",

  "git tag -a":
    "Creates an annotated tag with message and metadata.",

  /* ======================
     CONFIG & HELP
  ====================== */
  "git config":
    "Sets Git configuration options.",

  "git config --global user.name":
    "Sets your global Git username.",

  "git config --global user.email":
    "Sets your global Git email.",

  "git help":
    "Opens Git help documentation.",

  "git help commit":
    "Shows help for a specific command.",

  /* ======================
     ADVANCED / PRO
  ====================== */
  "git rebase":
    "Reapplies commits on top of another base commit.\nCreates linear history.\nUsed by professionals.",

  "git cherry-pick":
    "Applies a specific commit from another branch.\nUseful for hotfixes.",

  "git blame":
    "Shows who last modified each line of a file.",

  "git bisect":
    "Helps find the commit that introduced a bug.\nBinary search through history.",

  "git archive":
    "Creates a zip or tar of repository files.\nUsed for releases.",

};

input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    const cmd = input.value.trim();
    output.innerHTML += `\nstudent@hello-git:~$ ${cmd}\n`;

    let found = false;

    for (let key in explanations) {
      if (cmd.startsWith(key)) {
        output.innerHTML += `<span class="explain">${explanations[key]}</span>\n\n`;
        found = true;
        break;
      }
    }

    if (!found) {
      output.innerHTML += `<span class="error">Unknown or unsupported command.\nTry: git status, git commit, git push</span>\n\n`;
    }

    input.value = "";
    output.scrollTop = output.scrollHeight;
  }
});