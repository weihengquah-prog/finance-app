# My Money

A simple phone-friendly finance tracker. Log expenses by category, income, and savings toward several goals with a forecast of when each is ready, see what you can spend today with a tip or two about spending and saving, get AI advice on spending and investing, inside the app with your own free Groq key or by copying your figures into Gemini, set budgets by category, keep wallet balances and move money between them, see each day on a calendar, look back on a year, see how each total was worked out, hide amounts when someone is near, remember who owes who, see when loans are paid off, read a review of each month, add up Malaysian tax relief, keep track of repeating bills, track investments (US stocks and ETFs with search, live prices and a price graph each, fixed deposits with interest and a calendar reminder, bank savings, each in its own currency and converted for the total) with a chart of their worth over time, see monthly totals and a pie chart of where the money went, and search all of it from one box.

No build step: `index.html` is the whole app. `manifest.webmanifest`, `sw.js` and the icons make it installable and let it work offline. Data is stored in the browser's localStorage, on that device only.

Use the Backup card in Settings to download or copy your data as JSON, and to restore it here or on another device. Restoring replaces what is there. The same card exports every entry, and money moved between wallets, as CSV for a spreadsheet; that file can't be restored.

When installed, press and hold the app icon for shortcuts to add an expense, income or saving (Android).

## Run it on GitHub Pages

1. On GitHub, open the repo's **Settings → General**, scroll to **Danger Zone** and choose **Change visibility → Public**. (Pages on a free account needs a public repo. Your entries and your keys are not in the repo.)
2. Open **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
3. After a minute or two the app is at `https://weihengquah-prog.github.io/finance-app/`.
4. On your phone, open that address and use **Add to Home Screen** (Safari Share menu, or Chrome's menu → Install app).
5. Move your entries over: in the old copy, Settings → Copy backup as text; in the new one, Settings → Restore from backup.
6. For live prices, paste your Finnhub key in Settings → Live prices. Each device needs the key once.
7. For AI advice on Home, paste your own free Groq key in Settings → AI advice.

The key is stored only in that device's browser and sent only to Finnhub. The price graph of a stock or ETF comes from TradingView, in a sealed frame that can't read the app's data or the key. TradingView gets the ticker, the page's address and your IP address. The Groq key is stored the same way and sent only to Groq. Amounts go to Groq as units of a usual month, never as real money, and without names, notes, people or wallets. Groq's terms don't let it train AI on that text. Browser storage is shared by everything at `weihengquah-prog.github.io`, so don't publish other people's code as another Pages site on the same account.

## Releasing a new version

Raise `APP_VERSION` in `index.html` **and** `CACHE` in `sw.js` to the same number, add an entry to CHANGELOG.md, commit, tag `vX.Y.Z` and push. Installed copies pick up the new version the next time they open online.

## Font

`nunito.woff2` is Nunito, under the SIL Open Font License ([nunito-OFL.txt](nunito-OFL.txt)). It is loaded from this repo, not from Google.

## Versions
See [CHANGELOG.md](CHANGELOG.md). Each version is tagged in git. To look at an old one, run `git checkout v1.1.0`, then `git checkout main` to come back.
