# forceCalendar Examples

Runnable starters showing [forceCalendar](https://forcecalendar.org) inside the enterprise platforms most calendar libraries can't enter — sandboxed runtimes with strict CSP, no `eval`, no dynamic code, and dependency audits.

forceCalendar was built for the most hostile of them all (Salesforce Lightning Locker Service — see the first-class [salesforce](https://github.com/forceCalendar/salesforce) distribution). The same constraints make it run everywhere below.

| Example | Platform | What it shows |
|---|---|---|
| [`vanilla-vite`](vanilla-vite/) | Any browser | The 60-second starter - [open it in StackBlitz](https://stackblitz.com/github/forceCalendar/examples/tree/main/vanilla-vite) and drag events around immediately |
| [`cloudflare-worker-scheduling`](cloudflare-worker-scheduling/) | Cloudflare Workers | `@forcecalendar/core` as a server-side scheduling engine at the edge: RRULE expansion, conflict detection, ICS export — in a runtime that bans `eval` |
| [`chrome-extension-mv3`](chrome-extension-mv3/) | Chrome Extensions (Manifest V3) | The `<forcecal-main>` Web Component under MV3's strict CSP: no remote code, no eval, everything bundled |
| [`sharepoint-spfx-webpart`](sharepoint-spfx-webpart/) | SharePoint / Microsoft Teams (SPFx) | A calendar web part for Microsoft 365 pages and Teams tabs |
| [`servicenow-portal-widget`](servicenow-portal-widget/) | ServiceNow Service Portal | A scheduling widget over ServiceNow table data |
| [`atlassian-forge-app`](atlassian-forge-app/) | Atlassian Forge (Jira) | A sprint calendar as a Forge Custom UI app inside Forge's CSP'd iframe |

Each example pins the published npm packages (`@forcecalendar/core`, `@forcecalendar/interface`) and includes a README that gets you running in minutes.

## Graduation rule

These are intentionally minimal starters, not supported products. When an example accumulates real-world traction — issues, questions, adoption from that ecosystem — it graduates into a first-class packaged distribution with its own repo, release pipeline, and support, exactly like [`salesforce`](https://github.com/forceCalendar/salesforce) did. Showing up here with issues and PRs is how you vote.

## Contributing & security

Org-wide [contributing guide](https://github.com/forceCalendar/.github/blob/main/CONTRIBUTING.md) · [security policy](https://github.com/forceCalendar/.github/blob/main/SECURITY.md)

## License

[MIT](LICENSE)
