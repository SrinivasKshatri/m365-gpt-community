# Publishing to GitHub and GitHub Pages

**This repository is prepared locally. The maintainer must publish it to a GitHub account they control.** No live GitHub repository is created by merely downloading this starter.

## One-time setup

1. Review the project name, licenses, trademark notices, contents and any personal information before making it public.
2. Create a **public** repository in your GitHub account (e.g. `m365-gpt-community`) without initializing a different README/license.
3. In the extracted repository folder, run:

```bash
git init
git branch -M main
git add .
git -c user.name="Your Name" -c user.email="your-public-git-email@example.com" commit -s -m "Initial community alpha"
git remote add origin https://github.com/USERNAME/m365-gpt-community.git
git push -u origin main
```

Replace the example username and identity with your own; GitHub authentication is required. Make sure the email attached to your signed-off commits is one you are comfortable publishing (GitHub offers a noreply address for privacy). If your Git configuration is already set, simply use `git commit -s`.

You can alternatively upload the files using GitHub's web interface, but then configure branch protection and DCO contributor instructions appropriately.

## Make the site public with GitHub Pages

In the GitHub repository, go to **Settings → Pages → Build and deployment**. Choose `Deploy from a branch`, `main`, and `/ (root)`, then save. Your site will be on a GitHub Pages URL like:

```text
https://USERNAME.github.io/m365-gpt-community/
```

The guided scenarios are available under `/guided/`. GitHub Pages is for **public static hosting only**. It does **not** provide secret storage or run Python backends. Never add your API keys to the repository or client-side JavaScript.

## Enable collaboration safely

- In **Settings → General**, review default permissions and features; enable Issues and Discussions if desired.
- In **Settings → Rules → Rulesets**, create a branch rule for `main`: require PRs and passing CI checks; prevent direct pushes as your workflow matures. Some ruleset enforcement capabilities depend on GitHub plan and repo type.
- Set up code-owner reviews once real maintainers exist (`.github/CODEOWNERS.example` is intentionally an example, not an active review rule).
- Under **Settings → Security**, enable private vulnerability reporting and secret scanning when available. Do not invite vulnerability disclosure through public issues.
- Register issue labels (`good first issue`, `documentation`, `content`, `security`, `bug`, `accessibility`).
- Review `GOVERNANCE.md` and publish maintainer contact information when a stable team exists.

## Cut a first release

Once the tests pass, the user experience has been manually checked, and the privacy/security controls are verified, create an annotated Git tag and GitHub release (e.g. `v0.2.0-alpha`). A GitHub release is **not** a claim of production support.

## If you cannot publish yet

The extracted folder still works as a standalone, local and self-hostable application. The downloadable ZIP is a GitHub-ready starting point, **not a hosted URL or connected repository**.
