# Changelog

Every update gets a version number, an entry here and a git tag (`v1.2.0`). The app shows its version at the bottom of the screen. Raise `CACHE` in `sw.js` to the same number.

## 1.27.0
- AI advice on Home: up to three things worth doing about your spending and investing, each with the figures it rests on and what it saves. Turn it on in Settings with your own free Groq key. It uses GPT-OSS 120B, an open model
- It can write once a day when you first open the app, or only when you ask. You can also ask a question of your own
- Your real amounts stay on your device. They are sent as units, with a usual month as 1,000, and turned back into money here. Names, notes, people and wallets are never sent, health spending only shows as Private, and Settings shows the text sent last
- Points without one of your figures behind them, or with an amount the AI made up, are left out. So is any that says to buy or sell shares you hold in one company
- The key and the last advice stay on the device and are never part of a backup
- Copying your figures for the Gemini app still works, with or without a key
- With very large text on a small phone, the status next to each part of Settings moves to its own line instead of squeezing into single letters

## 1.26.0
- Ask Gemini, on Home and in Invest: copies your real figures with a strict set of questions, then opens Gemini for you to paste them. It works with the Gemini plan you already have, no key needed
- Choose spending, investing or both, and add a question of your own. The questions ask for the figure behind each point, one thing to do and what it saves, and tell Gemini to say so when nothing is worth changing
- Spending covers each category against your usual by the same day, your largest entries, bills and what is left. Investing covers each holding's share, gain and dividends, your target mix and currencies, next to your savings, goals and loans
- You see the text before it is copied. The app itself sends nothing to Google. Names of bills, goals, loans and holdings, and notes on entries, only go in if you turn them on. People and wallets never do, and health spending only shows as Private
- With amounts hidden, the text on screen is hidden too. The copy still has the amounts

## 1.25.0
- Home opens with what you can spend today. It starts from your income, sets aside what you saved and this month's bills, and shares the rest over the days left. Tap it to see the sum
- Paid late in the month? Until this month's income is higher, it plans with the lowest of your last three months, and says so. Gifts and refunds aren't counted in those, and nothing is assumed after a month without income
- Marking a bill of this month paid doesn't change today's figure, because it was already set aside
- Without income, it uses your budgets. Without either, it shows what you spent today
- Under it: spent and saved this month, what is left after bills, and yesterday next to a usual day. Tap Yesterday to see its entries. This card takes the place of Left to spend, and the comparison with last month is now behind the i next to Spent this month. Other months look as before
- Worth knowing: up to two tips a day, one about spending and one about saving or investing, such as a budget about to run over, a fixed deposit about to mature or a share of investments away from your target. Tap one to open its page, or Got it to hide it for a week. They are worked out on your device, nothing is sent, and none says what to buy or sell
- Home moves on to the new day when it is left open past midnight

## 1.24.1
- On phones with a home bar, the Save button no longer covers the button below it: Add dividend, Mark paid, Skip this time, Mark settled and the Delete buttons
- Add dividend is easier to find: under the price on the page of a stock, and above Save in Edit holding
- Tapping Add dividend in Edit holding saves what you changed there first

## 1.24.0
- The save button stays at the bottom of every form, so it is on screen on small phones and with many categories
- Text follows the text size set in the browser or, where the browser passes it on, the phone, up to twice as big. Rows, buttons and fields make room for it
- Home shows bills due right after the shortcuts, and one reminder at a time: a backup first, then the look back on the year, then the month
- Activity is shorter: one list with a small heading for each day, the chart beside its names, and one search, the one at the top
- Take out has its own icon, a piggy bank with an arrow. The old one looked like Share on an iPhone
- When the graph of a stock can't load, it says so and offers Try again
- One name for each thing: Owed, My year, Invest and Income
- A new app starts in the currency of where the phone is, from its time zone, then its language. Saved data keeps its currency
- What is missing in a form is said under the field, for all fields at once, and no longer in the browser's own bubble
- Buttons no longer stay darker after a tap. Switches and calendar days are easier to tap
- Target mix only turns red above 100%
- Search results are shorter: the year only when it isn't this one, the wallet only when that is what matched
- Calendar shades compare each day with the other days, so one large day such as rent doesn't make the rest look alike
- An empty Goals page says what goals do
- On a wide screen, Home, Activity, Goals and Invest use two columns

## 1.23.0
- One icon for each idea, used everywhere it appears and always next to its name: categories, kinds of entry, wallets, holdings, pages and settings
- Home has eight shortcut buttons, each a picture and a word: Bills, Budgets, Wallets, Calendar, Owed, Loans, Tax relief and My year. Bills shows how many are due this week. They replace the More list and the empty bills and goals cards. What friends owe you and what is left on loans is now on those pages, not on Home
- Without Malaysian tax relief or any entries yet, Calculator and Backup take the spare places
- Add entry: pick a category by its picture, and the kinds of entry have icons too
- Your own categories get a picture from their name, such as a cup for Coffee or a paw for Pets. Others get a tag
- Settings is five lines that say what each is set to. Tap one to open it. What Live prices sends, and to whom, is under its own line
- Shorter text on Left to spend, the review cards and Month in review. Tap the small i to see what came in, was spent and was saved
- Settings now has a gear, and Activity a list

## 1.22.0
- Hide amounts: tap the eye at the top and every figure turns into dots, for when someone is next to you. It stays that way on this device until you tap it again. Percentages, bars and public share prices still show. In a form, a saved amount is blurred until you tap it. Backups and CSV files are not affected
- Move money between wallets, such as a Touch 'n Go top-up or a cash withdrawal. It changes both balances and doesn't count as spending. Moves show in Recent, Activity, search and the CSV. Edit wallet now shows how the balance was worked out
- Calendar in Activity, next to the chart: what each day cost, deeper green for more, with marks for bills due and money in. Tap a day to see only its entries, or to add one for it
- Year in review: a few cards to swipe through, with the months side by side, where the money went, your best month for saving, and how investments did. Home offers it from the middle of December to the end of January, and it is always under More
- Explain a number: tap a total with the small i, such as Spent this month, Left to spend, Safety cushion or Total worth, to see the lines it adds up from and what isn't counted
- Fixed: changing only the name of a wallet whose balance was below zero set its balance to zero
- On a phone, pages with a back arrow no longer show the Settings button beside it. Settings is on the four main pages
- Older versions of the app leave moves out of a backup, so wallet balances there would not include them

## 1.21.0
- A short opening when the app starts: its icon writes its lines, then the page arrives and the month's total counts up. It takes under a second before the page shows, a tap skips it, and it is left out on a reload and from the icon shortcuts. Dark mode no longer flashes light at the start
- Pages move the way you go: a page further in comes from the right, going back from the left, tabs rise gently, and months slide in from their side
- Sheets slide up from the bottom and away again. On a phone, pull one down to close it; anything typed can still be picked up with Keep editing
- The marker in a switch, such as Expense and Income, slides to your choice
- Totals count to their new amount. Bars fill, the pie sweeps round and the worth line draws itself when a page or month opens
- The top bar stays in place, and it and the tab bar are frosted glass over what scrolls behind. Tapping the tab you are on goes back to the top
- Buttons give a little when pressed, saving shows a tick, and the price graph shimmers while it loads
- With "reduce motion" on in the phone's settings, none of this moves

## 1.20.1
- Left to spend and Month in review no longer say you spent more than came in when it was saving that took more than was left
- The budget hint says a category is already over its budget, instead of blaming an entry with no amount yet. The tax relief hint does the same
- Month in review only explains "usual" where it compares with it
- The phone's back button closes an open sheet, then goes back a page, and only leaves the app from Home. Something typed but not saved can still be picked up with Keep editing
- Bills, Who owes who, Loans, Tax relief and Settings have a back arrow on a phone, and the tab they were opened from stays marked. Going back returns to the same place on the page
- A shorter Add entry form: wallet, tax relief and repeats are under More options, which shows what is chosen
- Amounts show commas while you type, such as 300,000.00, and sit in the middle
- Tax relief names are shown in full, the Target mix numbers line up, and Settled is now Mark settled
- Large totals and Who owes who fit small phones

## 1.20.0
- Month in review: in the first week of a month, Home offers a look back at the month before. It shows what you spent against your usual month (the average of up to three months before), money in, saved, what was left over, the biggest category, what went up and down most, budgets kept and how investments moved. Activity has the same review for any month, and for the current one so far
- Shortcuts on the app icon: press and hold the installed app's icon for Add expense, Add income and Add saving. Android shows them; iPhone does not support them
- Export to CSV in Settings, Backup: every entry as a table for Excel or Google Sheets, with date, type, category, goal, wallet, holding, tax relief, note, amount and currency. It is not a backup and can't be restored
- Malaysian tax relief: turn it on in Settings or from More on Home. Expenses and savings then get a Tax relief choice, such as lifestyle, sports, medical, SSPN or PRS, with a hint of how much of the year's limit is used. The Tax relief page adds each one up by year against its limit. Limits are for the year of assessment 2026 from the PwC Malaysian Tax Booklet 2026/2027; check hasil.gov.my before filing
- Older versions of the app keep tax relief tags out of a backup

## 1.19.0
- Spread: the By type card on Investments is now one bar split by type, with the share and amount of each. With holdings in other currencies it can also show the split by currency
- Target mix: set how you would like your investments split, such as 80% shares and 20% safe. Each type then says how far it is from its aim, and the one furthest below says how much adding only there would take to reach it. Nothing is sold or bought for you
- Dividends: add one from a stock's graph, from a holding, or as income with the category Dividends. It counts as money in, and the stock shows dividends in the last 12 months, what that is as a share of what you put in, and the gain with all dividends. Investments shows the dividends of this year
- Deleting a holding keeps its dividends as income
- Older versions of the app ignore the target mix in a backup

## 1.18.0
- Who owes who: note money lent to friends or borrowed, with who, what for and when. Tap Settled when it is paid back, and it moves to a settled list you can open again. It is only a list and doesn't change your spending or wallets
- Loans: type the balance, rate and monthly payment to see when each loan is paid off and the interest still to pay. A slider shows how much sooner, and how much less interest, paying extra each month would mean. Flat-rate loans, common for cars, are counted without interest because it is already in the balance
- Loan balances go down by one payment each month after you type them. Update the balance when you get a statement
- Both are on Home under More, in Search everything, and in the side menu on a computer
- Converting to another currency also converts what is owed and loans
- Older versions of the app leave these out of a backup

## 1.17.0
- Income: a fourth kind of entry for salary, side income, dividends, gifts, refunds and other money coming in. It shows in green in your lists and has its own pie chart in Activity
- Left to spend: in a month with income, Home shows what is left after spending and saving, with a bar and about how much a day that leaves for the rest of the month
- Budgets: set the most to spend on each category in a month. Home shows how much of each is used, turning amber at 90% and red past it, always with the amount in words. Adding an expense says what is left of its budget
- Wallets: cash, cards and e-wallets such as Touch 'n Go, each with its balance. Pick one when adding an entry: spending and saving take from it, income and money taken out of savings go into it. If a balance doesn't match, type the right one and your entries stay as they are
- Budgets and wallets can be found from Search everything, and the new More card on Home shows what isn't set up yet
- Converting to another currency also converts budgets and wallet balances
- Older versions of the app can't read income entries in a backup made by this one, and leave them out

## 1.16.2
- Amounts are typed like a till, with no decimal point: 1234 reads 12.34, 5 reads 0.05, and deleting a digit moves it back. Phones show the number pad without the point
- Works in entries, goal targets, bills, and Amount you put in and Worth now of holdings. A pasted amount like 12.5 keeps its own point
- Saved data and backups are unchanged

## 1.16.1
- Fixed: some ETFs, such as VT, could be missing from the stock search. 198 popular ETFs are now built into the app with their full names, so "VT", "total world" and "sp500" all find them
- Any other US ticker typed in full is checked directly against Finnhub's prices, even when Finnhub's search leaves it out
- Search shows up to 20 results, up from 8
- Saved data and backups are unchanged

## 1.16.0
- Price graph for every stock and ETF: tap one in Investments or in search to see 1 day to all years, with its price and change since the last close, what you own and the gain so far. With a Finnhub key the price updates every 15 seconds while it is open
- Tapping a stock or ETF used to open its form. That is now the Edit holding button under the graph
- The graph comes from TradingView and works without a key, but can run behind the live price. It is shown in a sealed frame that can't read your data or key. TradingView gets the ticker, the page's address and your IP address
- Saved data and backups are unchanged

## 1.15.1
- Fixed: on shorter screens the Save button of an entry covered the date, so tapping the date could press Save. Save is now at the end of the form and covers nothing
- Date comes before Note, so it shows without scrolling on most phones

## 1.15.0
- Worth over time: a chart on Investments of what you put in against what it is worth, from the daily notes kept since 1.12.0. Drag or point to read a day, or open the list of numbers. Past three months it can show 3 months, 1 year or all
- The chart needs two days on which the app was opened. Other currencies use today's exchange rate for every day
- Fixed deposits have their own list with the days left and what comes back. Remind me creates a calendar file with alerts three days before and on the day
- Growth calculator: an example with your own starting amount, monthly amount, yearly rate and years, also shown for 2% less and 2% more. Nothing is saved from it
- Saved data and backups are unchanged

## 1.14.0
- Take out: record money taken out of a goal or of savings without one. It lowers the goal and the savings total, and you can't take out more than is there. It is not counted as spending
- Each goal shows when it would be ready at your usual monthly saving, the average of up to the last three whole months
- A slider in each goal tries other monthly amounts and says how that compares with the deadline. It changes nothing
- Safety cushion on Goals: how long your savings would cover your usual spending, from up to the last three whole months. Holdings in Invest aren't counted
- The amount to save a month for a deadline now counts calendar months, the same way as the forecast
- Savings for a month or in total are what you put in less what you took out. The saving pie chart shows only what you put in
- Older saved data and backups still open. Versions before this one leave out withdrawals when restoring a newer backup

## 1.13.0
- Repeating bills, weekly, monthly or yearly. Home shows what is overdue or due in the next 7 days. Mark paid adds the bill to your spending and moves it to its next date, with Undo
- A Bills page lists every bill and what they come to in an average month. Open a bill to change it, pay it early, skip it once or delete it
- A new expense can be set to repeat, which also makes it a bill
- A bill due on the 31st moves to the last day in shorter months, then back to the 31st
- Add entry shows up to four things you entered at least twice in the last 90 days. Tap one to fill in its amount, category or goal, and note
- Home compares spending with the same day last month, or a past month with the one before. It stays hidden until there is a full enough month to compare with
- On short screens the Save button of an entry stays in view
- Bills are part of backups, search and currency conversion. Older saved data and backups still open

## 1.12.0
- Tap any entry to edit it: amount, category or goal, note, date. Every add, edit and delete shows a short message with Undo, also for goals, holdings, categories, the main currency and a restore
- After adding an entry the app stays on the screen you were on
- Closing a half-typed form offers Keep editing, so a tap outside it no longer loses what you typed
- If saving fails, the app says so and offers a backup. Before, it failed silently
- Saved data that can't be read is kept aside instead of being overwritten, and the readable part still opens
- Two open tabs no longer overwrite each other's entries
- Changing the main currency asks whether to convert your amounts or only change the symbol. When converting, holdings keep their own currency
- A reminder on Home when there is no backup yet, or the last one is 30 days old
- Restoring skips entries it can't read and says how many, instead of refusing the whole backup
- Each day the app is opened, it notes what holdings cost and are worth, in each currency, for a chart in a later version. The notes are part of backups
- Opens from the saved copy on a very slow connection or when the site has an error, and opening another file of the site no longer replaces that copy
- The page may only contact its own site, Finnhub and frankfurter.dev
- Older saved data and backups still open

## 1.11.0
- Activity starts with a pie chart of the month: spending by category, or saving by goal, with a switch when the month has both
- Tap a slice, or its name below the chart, to see its amount and share and only its entries in the list. Tap again to see everything
- Each category keeps its own colour from month to month. Past seven, the smallest are joined into one grey slice
- Colours are checked for colour-blind readers in light and dark mode, and every amount is also written below the chart

## 1.10.0
- Investments converts holdings in other currencies to your main one, so the total, gain and By type add up properly
- Fixed deposits, bank savings and other holdings can each have their own currency. Stocks and ETFs are always in US dollars, including what you put in
- Uses the European Central Bank's daily rates from frankfurter.dev (no key). They are fetched only when you own something in another currency, at most every 12 hours, and kept on the device for offline use. No amounts are sent
- The rate used and its date show at the bottom of the page. A holding with no rate yet is left out of the total, and the page says so
- Gain uses today's rate for both what you put in and what it is worth, so gains or losses from the currency itself are not shown

## 1.9.0
- Search on the Investments page now also finds real US stocks and ETFs by name or ticker, using your own Finnhub key. Tap one to add it with its name, ticker and latest price filled in
- The same search is in the Add holding box, which now starts with three choices: Stock or ETF, Bank, Other
- Fixed deposits: amount, yearly rate, start and maturity date. The worth grows by simple interest each day and stops at maturity
- Bank savings accounts and cash have their own short form; holdings saved as Cash open there
- Changing the units of a holding while offline now updates its worth from the last price
- Saved data and older backups carry over unchanged

## 1.8.1
- Uses the Nunito font from the design, stored with the app (39 KB) so it also works offline and nothing is loaded from Google

## 1.8.0
- New look: warm cream and deep green, one big number per screen, rounded cards, and a matching dark mode
- Tabs along the bottom (Home, Activity, +, Goals, Invest) replace the hidden menu; on a computer they sit down the side
- Search everything: one search across entries, goals, holdings, pages and settings, from every screen
- Search holdings on the Investments page by name, ticker, type or value
- Activity groups entries by day, and shows the note as the name with its category below
- Tap an entry to see its details or delete it (two taps), in place of the X on every row
- Add entry: a large amount box, and categories and goals as buttons to tap
- Saved entries, goals, holdings, settings and older backups carry over unchanged

## 1.7.0
- Ready for GitHub Pages: an app manifest and icon, so it can be added to the home screen and opens in its own window
- Works offline: the app's files are saved on the device, and new versions load the next time it opens online
- Asks the browser to keep your saved entries when space runs low
- README explains how to turn on GitHub Pages and move your entries over

## 1.6.2
- Inside the Claude artifact page, live prices are blocked (the page may not call other websites). The app now says so, hides the key box there and asks you to type the worth yourself, instead of failing
- A holding with a ticker but no price and no typed value shows "no value yet" and is left out of the totals, instead of showing $0.00 and a -100% loss

## 1.6.1
- After you save a Finnhub key, the app tells you to add a ticker and units to a holding if none has one yet

## 1.6.0
- Live prices for US stocks and ETFs: give a holding a ticker and the number of units, and its worth is price x units
- Uses Finnhub with your own free key, pasted in Settings. The key stays on the device and is not in backups
- Prices refresh when the app opens, when you open Investments (at most every 5 minutes) and with the Refresh prices button
- Each holding shows its price and when it was taken; if a lookup fails, the last value stays
- Holdings without a ticker (cash, funds without a US ticker) still work by hand

## 1.5.0
- Several savings goals, each with a target and an optional finish-by date, and a "save X a month" figure
- Each deposit can be tied to a goal; the old single goal becomes your first goal automatically
- Investments page: add holdings by hand (name, type, amount put in, worth now), see gain or loss, a breakdown by type, and a reminder when a value is over 30 days old
- Backups now include goals and holdings (backup format version 2; older backups still restore)
- Version 1.4.0 was skipped on purpose

## 1.3.0
- Sidebar with Overview, Transactions, Savings target, Investments (not built yet) and Settings
- Add your own categories
- Choose a currency symbol
- Search all entries
- Dark mode

## 1.2.0
- Redesigned in a passbook style: line icons instead of emoji, a plain header, lighter type and dotted lines between labels and amounts
- The savings goal is now the highlighted card
- The floating + button is now an Add entry bar, so it no longer covers entries
- Shows the version number

## 1.1.0
- Backup and restore, as a JSON file or text

## 1.0.0
- First draft: expenses by category, savings, month navigation, breakdown and savings goal
