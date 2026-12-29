# Cyloo website workflow

## Repository and scope
- Work only in this repository, `rashfolio/cyloo-website`, on `main` unless a task explicitly requests another branch.
- Preserve existing user changes. Never force-push or discard work.
- Confirm `pwd`, `git status -sb`, `git log -5 --oneline`, and `git remote -v` before edits. Confirm `origin` is the Cyloo GitHub repository.

## Local validation
- Run `npm run typecheck`, `npm run lint`, `npm run build`, then `npm test`. Playwright starts the production build on port 3187. Resolve failures before publishing.
- Use Chrome browser inspection for visual or interaction changes. For animation, inspect multiple frames over time and check reduced-motion behavior, not only computed CSS or automated tests.
- Keep screenshots and test artifacts outside tracked source unless requested.

## GitHub and Vercel release
- Use normal native Git operations. Stage only intended files, review `git diff --cached`, then make a normal commit on `main`.
- Push with `git push origin main`. The configured Vercel Git integration deploys successful pushes to the production project. Do not create duplicate CI or deployment systems.
- Check `git ls-remote origin refs/heads/main` and `git push --dry-run origin main` before a release. A public read alone cannot confirm write access. If the remote has diverged, inspect the changes before proceeding.
- This Mac uses a repository-local GitHub HTTPS helper from GitHub Desktop. Its app can stay closed. If sign-in is required, run `"/Applications/GitHub Desktop.app/Contents/Resources/app/git/libexec/git-core/git-credential-manager" github login --browser` and let the user complete GitHub authorization. Keep credentials in macOS Keychain. Never print or commit tokens.
- Compare `git rev-parse HEAD` with the remote main SHA after pushing. Check the Vercel status for that SHA and the cyloo-website project. Inspect https://cyloo-website.vercel.app/ in Chrome at desktop and mobile widths, including the circuit over a full cycle, /contact, the rendered map and the WhatsApp destination.
- Do not claim production success based only on a local build or a queued deployment.
