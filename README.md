# INSANITHANICS

[Open the training demo](https://viju-dudia.github.io/insanetheincs-demo/)

Static HTML, CSS and JavaScript. Run locally with `python3 -m http.server 8080` and visit http://localhost:8080. GitHub Pages serves the root of main.

Use Start fresh below sample activity to remove example sessions and reset milestones. The profile button changes your name, weekly goal and rest timer. Training history, weight and active sessions use browser local storage. No accounts or cross-device sync. Clearing site data removes your records.

Exercise library adapted from the supplied prototype. [Hero photograph](https://images.unsplash.com/photo-1517963879433-6ad2b056d712) via Unsplash. Barlow Condensed and Lucide licenses are included.

## Phase 2

Train → New program supports ordered exercise lists with sets, reps or seconds, and load. Progress compares the current partial week with the previous full week. The shell works offline after the first successful cache installation. Bump cacheName in sw.js when shipping asset changes.

Guest mode remains the default. To enable accounts, apply schema.sql to a new Supabase project with email/password auth, allow https://viju-dudia.github.io/insanetheincs-demo/ as a redirect, configure projectURL and publishableKey in cloud.js and bump the cache version. Never publish privileged keys. Supabase JS 2.49.4 is bundled with its license.

Guest records stay separate. Each account uses one versioned profile snapshot. Changes sync on save, reconnect, focus and periodic refresh. When revisions diverge choose which entire version to keep. Sign out before sharing a device. Unsynced records remain in local storage.

With Chrome and playwright-core available, run python3 -m http.server 8180 and in another terminal run node tests/p2.cjs and node tests/mock.cjs. The latter intercepts backend requests and does not verify live authentication or database policies.
