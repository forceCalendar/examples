# SharePoint Framework (SPFx) web part

A calendar web part for SharePoint pages and Microsoft Teams tabs. SPFx bundles are security-reviewed and size-audited — forceCalendar adds zero transitive dependencies to that review.

## Use

1. Scaffold a web part project: `yo @microsoft/sharepoint` (framework: **No framework**)
2. `npm install @forcecalendar/core @forcecalendar/interface`
3. Replace the generated web part class with `CalendarWebPart.ts`
4. `gulp serve` to test in the workbench; `gulp bundle --ship && gulp package-solution --ship` to package

Fetch events from a SharePoint list with `this.context.spHttpClient` and pass them to the component via the `StateManager` API — see the [interface docs](https://docs.forcecalendar.org/interface/web-components).
