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

## Cyloo motion and brand system
- Use the CSS variables in app/motion.css. The motion durations in milliseconds are instant 100, micro 120, button 180, standard 240, reveal 450, section 650, hero 750 and step 65. Ambient waves use 12s. Use --ease-incoming and --ease-outgoing for transitions.
- Prefer opacity, translate and small masks. Use data-reveal for one-time entrances and data-ambient for decorative waves. PageMotion handles viewport and document visibility. Keep content visible in server HTML. Keep native scrolling, history, hash targets, accessible focus and reduced-motion fallbacks. Preserve the circuit paths and directional energy animation.
- Preserve public/brand/cyloo-primary.svg and cyloo-reverse.svg. The approved transparent 1115 × 314 Starline PNGs are public/brands/starline/starline-logo.png for light and starline-logo-white.png for dark. Switch by theme, reserve the same space, and never recolour, crop or distort either mark.
- Use “One connected ecosystem”, “Our ecosystem” and “Together with Starline Group.” Keep #collaboration and ordinary partnership enquiry categories. Avoid claims of ownership, merger or subsidiary status.
- Before publishing, compare Chrome screenshots for desktop and mobile in both themes, inspect multiple timestamps, keyboard focus, menu dismissal, reduced motion and the seven routes at 320–1920px. Compare LCP and CLS on the same URL and settings. Distinguish lab samples from field metrics. Avoid extra dependencies and per-frame React renders.
- Follow the Git and Vercel checks above. Verify both cyloo-website and cyloo-website-kcg4 deployment statuses for the pushed SHA and check the actual lockup, original asset bytes, theme changes and live navigation on https://cyloo-website-kcg4.vercel.app/#collaboration as well.

## UAE E-Invoicing
- Check docs/uae-e-invoicing-research.md and recheck MoF legislation and FTA guidance before publishing date or scope changes. Update lib/uae-e-invoicing-regulations.ts, evidence dates and Dubai boundary tests together. Never infer a universal deadline or an exact filing hour.
- The provider relationship is confidential. Cyloo supplies business software. Never imply Cyloo accreditation or publish provider identities, endpoints or unverified product capabilities. Keep examples explicitly illustrative.
- Include /e-invoicing in the eight-route checks. Exercise private readiness results, the guide, both countdown states and /e-invoicing#demo on mobile and desktop. Verify draft routing without sending test mail or collecting assessment answers. Inspect both directional diagrams over time and with reduced motion.

## Visual system
- Use Geist and the shared paper, soft, text, muted, line and accent tokens. Reserve Cyloo blue #2f40cf for brand and action, green #3ece90 for positive states and data movement. Use existing design tokens for theme-aware text contrast.
- Keep examples clearly labelled. Reuse the invoice values across field mapping, workflow and module views. Keep manual selection accessible, pause demonstrations offscreen and provide reduced-motion alternatives. Inspect both themes at 320–1920px with a separate mobile layout. Confirm the five-corner paths, provider responsibilities and branch timing independently of the protected technology diagram.

## Trust and visual evidence
- Review docs/trust.md and lib/trust.ts before changing regulatory attribution, geography, customer evidence, provider copy or co-brand assets. Keep evidence private. Require current evidence, exact approved wording and explicit publication status. Logo rights are a separate gate. Use text links by default.
- Keep Cyloo in the supplier business-system context. Preserve the five successful transmission paths, parallel reporting and separate status-message disclaimer. Keep the globe conceptual with only the confirmed Dubai base. Test animation pause, reduced motion, light and dark logos, all seven module tabs and both onboarding links.
- Use the existing illustration library and motion tokens. Archive screenshots outside the working tree and verify the published SHA on both Vercel projects.
- In the regulatory directory keep the three invoicing sources and readable endorsement disclosure. Any TDRA reference belongs only in the separate digital-government context. See docs/trust.md for mark permissions. Verify all four external links and the city-level projection on the globe.
- In the software row check the entire logo artboard through a loop boundary. Keep the speed, start offset and observer inset consistent. Never apply a gradient to the strip or claim a vendor relationship from a logo.
