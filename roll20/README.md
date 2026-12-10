# Roll20 integration

The supported prototype is now the **Native MVP** in [`mvp/README.md`](mvp/README.md). Use `mvp/sheet.html` and `mvp/sheet.css` in a fresh private test game. No Mod Script or website import is required. Regenerate using `node scripts/build-roll20-mvp.mjs` and test with `node scripts/test-roll20-mvp.mjs`.

The earlier root `sheet.html`, `sheet.css`, `importer.js` and generated alpha packets are retained only as legacy development references. Do not install those alongside the native MVP. No existing game mechanics changed.
