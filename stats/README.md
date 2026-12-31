# Counting plays and the daily report

- `count.js` runs in the game. It sends small counts (opened, stage started, stage finished, shared, bonus round and its vote, circuit story opened) for the daily only.
- `worker.js` runs on Cloudflare, stores them in a D1 database and shows the report. `report.js` works out the report.
- Nothing here is live. It starts counting only when the game has its own address, `RULES.testing` is false and the settings below are deployed.

## What is and isn't stored
No name, no player ID, no IP address, no device details. The phone remembers which dailies it played and says "my third daily, last one yesterday", which is how repeat players are counted. Rows are deleted after 395 days. Anyone can turn it off on the "How it works" screen.
UK rules (PECR, as changed by the Data (Use and Access) Act 2025) allow this without a consent banner if it's only for statistics to improve the service, people are told clearly, and there's a simple, free way to object. So don't use it for adverts, and keep the notice and the off switch.

## Going live
Add to `wrangler.jsonc` (`wrangler deploy` makes the database itself the first time, because no `database_id` is given; not yet tried with Cloudflare's own build from GitHub):

    "main": "stats/worker.js",
    "assets": { "directory": "." },          // keep as it is: game files are served without running the Worker
    "d1_databases": [{ "binding": "DB", "database_name": "trackmap-stats" }],
    "vars": {
      "FIRST": "2026-12-31",                 // must equal RULES.first in the game
      "REPORT_KEY_HASH": "5b2865edf5eedf04924ef582159b0728b93e1097ecc23c01db837889d936e8d8"
    }

Add `stats/worker.js`, `stats/report.js`, `stats/README.md`, `stats/tests` to `.assetsignore`.
The report is at `/stats/<key>`, or `/stats/<key>.txt` for the short morning message. `?day=12` picks a day. The key is not in this repository: only its SHA-256 fingerprint is.

## Changes to the game
The hooks are in `outline/index.html` on `claude/project-thread-mgjjnz`, with a copy of `count.js` beside it: keep the two copies the same. `tests/hooks.cjs` is the original list of edits, kept for reference. The stage's settings go with each result, so results from before and after a change to a cutoff or speed stay apart.

## Bonus rounds and votes
`COUNT.bonus(day, type, step, target, ms)`: `type` is the name shown in the report, spelled the same every time; `step` is offered, started, finished, hit, up or down. `target` (seconds) goes with finished and hit, so results for each target stay apart; `ms`, the player's own time, goes with finished and gives the time a third of finishers beat. Each counts once a day per phone, and only the first vote. The counter adds whether the player took pole in Q3 that day, so votes can be split. A sixth item on each round in `COUNT.end` is the number of extra sectors shown.

`COUNT.story(day, circuit)` counts a circuit's full story being opened, once a day per phone and circuit.

## Tests
`node stats/tests/bonus.cjs <address> <key>` plays Q3, the bonus round, the vote and a story in the real game. `node stats/tests/sums.mjs` checks the report against simulated players. `node stats/tests/play.cjs <address> <key>` plays the real game in a browser.

## Limits
One person on two devices, or who clears their browser, counts as two. Cloudflare's free plan allows 100,000 stored rows a day, and a player uses up to about 14 rows and index entries for each, so roughly 3,500 daily players if every one of them reached the bonus round, and more in practice. Past that, counting stops until midnight UTC and the game carries on. Someone determined could send false counts, so don't build a league on these numbers.
