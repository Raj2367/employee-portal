# Employee Portal — Team Onboarding Guide

## 1. How we work

We use one shared GitHub repository. Everyone, including the repository owner, works on a feature branch and opens a pull request (PR) into `main`. Start a fresh branch for each issue. Ask another teammate to review your PR.

- GitHub Issues track tasks and acceptance criteria.
- Microsoft Teams is for discussions and daily updates.
- ChatGPT helps us understand and plan tasks.
- Kilo Code in VS Code helps implement and test the agreed task.
- Review all generated code yourself before committing it.

## 2. One-time setup

Install Git, VS Code, Node.js with npm, and the Kilo Code VS Code extension. Use the Node version specified in the repository README when available. Accept the GitHub collaborator invitation sent by the repository owner.

In the VS Code terminal, check your tools.

```bash
git --version
node --version
npm --version
```

Set your own Git identity if it is not already configured.

```bash
git config --global user.name "Your Name"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

Use an email associated with your GitHub account or your GitHub-provided noreply address.

Clone the shared repository once. Replace `OWNER` with the repository owner's GitHub username.

```bash
git clone https://github.com/OWNER/employee-portal.git
cd employee-portal
code .
git remote -v
```

If `code` is unavailable, open the folder from VS Code. Read `README.md` and follow its setup instructions. If the project has not been scaffolded yet, wait for the setup issue to be merged. Do not create a separate app inside the repository.

## 3. Start an assigned issue

1. Read the GitHub issue, acceptance criteria and any linked architecture or API documents.
2. Confirm the expected behavior with the team if anything is unclear.
3. Start from the latest `main` with a clean working tree.

```bash
git status
git switch main
git pull --ff-only origin main
git switch -c feature/7-employee-directory
```

Replace the example issue number and name with your assigned task. If you have uncommitted changes, commit them on the appropriate branch or safely stash them before switching.

## 4. Plan with ChatGPT

Paste the issue and relevant non-sensitive project context into ChatGPT. Do not paste passwords, tokens, real employee records or private production data.

Example prompt

> We are building the Employee Portal with React, Node.js, Express and PostgreSQL. My assigned issue is [issue title and acceptance criteria]. Here are the relevant API contracts and folder structure. Explain the task in simple terms, list the files likely to change, suggest implementation steps and tests, and flag any questions. Keep the plan within this issue.

Review the plan with the existing code and team conventions. Confirm API field names and response formats with the teammate owning the other side of the integration. Do not invent endpoints independently.

## 5. Implement with Kilo Code

Open the repository in VS Code and open Kilo Code. Provide the issue, relevant files and reviewed plan.

Example prompt

> Implement GitHub issue #7: Employee directory and filters. Read the repository README and relevant existing code first. Follow the agreed API contract. Implement only this issue, add tests for loading, empty, error and filter states, and run the applicable checks. Summarize changed files and any unresolved problems. Do not commit or push.

For another feature, replace the issue and requirements. Break large tasks into smaller prompts. Choose an available coding model for routine components and a stronger reasoning model for complex SQL, validation or debugging when available.

Inspect the diff in VS Code. Check that the code follows the plan, handles failures and has no unrelated changes. Ask Kilo to explain unfamiliar code. Never accept a command or edit you do not understand.

## 6. Test locally

Follow the README for environment variables, database setup and commands. Copy `.env.example` to the documented local environment file if required and fill in local values. Keep the real file out of Git.

Run the checks available for the affected app. For example, if the repository uses separate packages and includes these scripts

```bash
cd client
npm ci
npm run lint
npm test
npm run build
cd ..
```

For server work, use the documented commands in `server` and run the relevant API tests. If scripts differ, use the README and `package.json` scripts. Test the feature manually where possible. Report checks that could not run and why.

## 7. Commit and push

Return to the repository root. Inspect changes and stage only the files for your issue.

```bash
git status
git diff
git add path/to/changed-file
git commit -m "Add employee directory and filters"
git push -u origin feature/7-employee-directory
```

Replace the file path, message and branch name with your own. Repeat `git add` for each intended file or directory. Check staged changes with `git diff --cached` before committing.

Never commit `.env` files, credentials, database dumps, real employee data or `node_modules`. Use synthetic data for samples and tests.

## 8. Open a pull request

1. Open the repository on GitHub and select **Compare & pull request**, or go to **Pull requests → New pull request**.
2. Set **base** to `main` and **compare** to your feature branch.
3. Use a clear title, such as `Add employee directory and filters`.
4. Include the description below, replacing the placeholders.
5. Request a teammate's review. Add screenshots for UI changes.

```markdown
## Changes
- Describe what was implemented.

## Testing
- List commands and manual checks performed.
- Mention any checks that could not run.

## Issue
Closes #7
```

If the issue is only partly completed, use `Refs #7` and explain what remains. Do not merge until review and required checks are complete.

## 9. Respond to review

Make changes on the same feature branch, test again, commit and push. The existing PR updates automatically.

```bash
git add path/to/changed-file
git commit -m "Address directory review feedback"
git push
```

If your branch needs updates from `main`, coordinate with the reviewer and merge the latest main into your branch.

```bash
git fetch origin
git merge origin/main
```

Resolve conflicts carefully, rerun checks and push. Ask for help if a conflict is unclear. Avoid force pushing shared branches.

## 10. After merge

Delete the merged branch on GitHub if it was not deleted automatically. Then update your local `main` and start the next issue on a new branch.

```bash
git switch main
git pull --ff-only origin main
git branch -d feature/7-employee-directory
```

If Git says the local branch is not fully merged, confirm the PR was merged and no work remains before deleting it. Squash merges can trigger this warning.

## 11. Daily Teams update

```text
Name:
Issue:
Completed:
Working on:
Blockers:
Next:
```

## 12. Team checklist

- [ ] I worked on the assigned issue in a feature branch.
- [ ] I checked the generated code and followed the agreed API contract.
- [ ] I ran relevant tests or documented why they could not run.
- [ ] I checked for secrets and real employee data.
- [ ] I opened a PR into `main` and requested review.

The repository owner manages settings and coordinates merges. The owner also uses feature branches and requests review from another teammate.
