# Atlassian Forge app (Jira)

A sprint calendar as a Forge **Custom UI** project page. Forge serves static assets inside a strictly CSP'd iframe — no remote scripts, no eval. forceCalendar vendors in cleanly (same pattern as the Chrome MV3 example: copy the published packages into `static/vendor/`).

## Use

1. `forge create` (Custom UI template), replace `manifest.yml` and `static/` with these files
2. Vendor the packages: copy `@forcecalendar/core/core` → `static/vendor/core` and `@forcecalendar/interface/dist` → `static/vendor/interface`
3. `forge deploy && forge install`
4. Load issues via `@forge/bridge`'s `requestJira()` and map them to calendar events
