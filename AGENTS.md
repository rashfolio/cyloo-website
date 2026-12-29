# Cyloo website workflow

## Repository and scope
- Work only in this repository, `rashfolio/cyloo-website`, on `main` unless a task explicitly requests another branch.
- Preserve existing user changes. Never force-push or discard work.
- Confirm `pwd`, `git status -sb`, `git log -5 --oneline`, and `git remote -v` before edits. Confirm `origin` is the Cyloo GitHub repository.

## Local validation
- Run `npm run typecheck`, `npm run lint`, relevant Playwright tests, and `npm run build` before publishing.
- Use Chrome browser inspection for visual or interaction changes. For animation, inspect multiple frames over time and check reduced-motion behavior, not only computed CSS or automated tests.
- Keep screenshots and test artifacts outside tracked source unless requested.

## GitHub and Vercel release
- Use normal native Git operations. Stage only intended files, review `git diff --cached`, then make a normal commit on `main`.
- Push with `git push origin main`. The configured Vercel Git integration deploys successful pushes to the production project. Do not create duplicate CI or deployment systems.
- Git HTTPS credentials use the system credential helper when configured. Never print, copy into files, or commit secrets. If authentication is missing, stop and guide the user through GitHub Desktop or Git Credential Manager browser sign-in, then retry native Git.
- Verify the GitHub remote branch contains the commit. Check Vercel status for that commit, then inspect the production URL in Chrome before reporting deployment success.
- Do not claim production success based only on a local build or a queued deployment.
