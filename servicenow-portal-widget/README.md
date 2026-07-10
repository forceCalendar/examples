# ServiceNow Service Portal widget

A Service Portal widget rendering `<forcecal-main>` over ServiceNow table data. Service Portal's script sandbox tolerates no dynamic code — forceCalendar uses none.

## Use

1. Upload the UMD builds of `@forcecalendar/core` and `@forcecalendar/interface` (from the npm packages / unpkg) as widget JS dependencies.
2. Create a widget with the three files here: HTML template, client script, server script.
3. Point the server script's GlideRecord at your table and map fields to `{id, title, start, end}`.
