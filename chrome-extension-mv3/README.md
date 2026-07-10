# Chrome Extension (Manifest V3)

`<forcecal-main>` inside an MV3 popup. MV3's CSP forbids `eval`, `new Function`, and remote code — forceCalendar needs none of them.

## Run

```bash
npm install
npm run vendor        # copies the packages into vendor/ (no bundler needed)
```

Then open `chrome://extensions`, enable Developer mode, **Load unpacked**, and select this directory. Click the extension icon.

An import map in `popup.html` resolves the bare `@forcecalendar/core` specifier — no build step at all.
