# TrackMap outline game

Name the circuit from its outline, against the clock. This folder is what Cloudflare puts online (see `wrangler.jsonc` at the root); there's nothing to build. The globe game at the root is parked: its code stays there, but Cloudflare no longer serves it.

- Three stages of five rounds, all on current circuits. Q1: four usual views and a flying lap. Q2: flying laps. Q3: zoom outs and single sectors with lookalike answers. Each opens with a good score in the one before.
- The other circuits (`EXTRA` and the `famous` list) aren't in use. They're ready for separate, harder challenges.
- `index.html`: the game. The `RULES` block at the top of the script holds the points, times, penalty, opening scores, the rounds and circuit lists for each stage, and the `famous` list.
- `tracks.js`: `TRACKS` (Q1, 27 circuits raced in 2026 or on the 2027 calendar) and `EXTRA` (36 others). Each lap starts at the start line and runs the way it's raced.

Start lines: `TRACKS` read from the official circuit maps; `EXTRA` from OpenStreetMap, using the middle of the pit lane where no start line is mapped.

Circuit shapes © OpenStreetMap contributors (ODbL). Barlow Condensed font under the SIL Open Font License (`fonts/OFL.txt`).

## Pop-ups
Short pop-ups appear and go by themselves: a quick answer (`quick`, `quickLap`), and at the end of a stage up to two of five out of five, days in a row (`runs`) and a new personal best. Nothing is collected or shown as a list; the phone only remembers the best score for each stage and the run of days.

## Testing switch
`testing: true` in `RULES` shows a "Play the daily again (testing)" button that deals the next set of circuits any time and counts each one as a new day. **Set it to `false` before anyone else plays.** Testing scores are kept apart, so nothing carries over.

## Lap times
With `scoring:'lap'`, a stage's result is one lap time: the five answer times added up, plus penalties: `penalty` is 5 seconds for a first wrong answer and 10 for each one after it, starting again with each circuit (`perStage: true` counts across the whole stage instead). A round ends after `limit` seconds, with a `timeUp` penalty. Each stage has a `cutoff`; beating it opens the next stage. The cutoffs were set by simulating players of different abilities so they are about as hard as 700 points was. `scoring:'points'` brings back the score out of 1,000.

## Flags and facts
`facts.js` holds the flag, place, last winner and race lap record for each current circuit. Update it after each race. `bank.js` holds the wider facts, about 13 a circuit. A round shows one fact, and the phone counts how often a circuit has come up so it brings a different one next time. When a new winner goes into `facts.js`, add the old one to `bank.js`, and check the facts marked with a 1. The flags in `flags/` are from flag-icons (MIT, see `flags/LICENSE`).

## How it works
A one-screen explanation shows the first time someone plays, then only from the "How it works" link on the home screen. The phone remembers it has been seen under `trackmap-outline-intro`.

## Speeds
`drawOut` and `zoomOut` are how long a flying lap or zoom out takes to finish. A stage can set its own: Q1's flying lap takes 8 s, Q2's take 7, 5.5, 4, 5 and 5 s (a list, one for each round) (rounds 4 and 5 are `back`, in reverse) and Q3's zoom outs take 8 s.

## Pole time
Q3 has `pole: true`, so its `cutoff` is shown as the pole time. To use the day's fastest real time later, change `cut()`, and the places that show `cutoff` as whole seconds.

## Reloads

The page notes where the player is (`trackmap-outline-spot`), so if it reloads by itself it goes straight back to the same names, round, answer or result, in practice too. Updating the artifact reloads every open page, so save changes up and update once. The clock keeps running through a reload, apart from one gap of up to `RULES.slip` seconds a stage. After 30 seconds away mid-round (30 minutes on an answer or result) it opens on the home screen instead. Test this over http, not `file://`, where Chromium can lose storage on reload.

## Logo and play counter

`logo/` holds AB's chosen symbol, "Hot lap" (31 December 2026), from the brand kit. The home screen draws it once, when the game opens. `share-preview.png` is the picture on shared links. If the address changes, update the `og:` tags in `index.html`.

`count.js` is a copy of `stats/count.js` on branch `claude/project-thread-7d2po0`, whose README explains the counting. It does nothing, and its notice on "How it works" stays hidden, until `RULES.testing` is false and the game is online. `RULES.first` must equal `FIRST` in `wrangler.jsonc`.

## Extra sectors

In single-sector rounds a stuck player can tap "Show another sector" for `RULES.sector` seconds, up to twice. It isn't a wrong answer, so it doesn't raise the penalties. The count is saved as `more` on the round, shown in the result and the shared message, and sent to the play counter as a sixth value for each round.

## Bonus round

Everyone who finishes Q3 is offered one (`RULES.bonus.unlock`: `'q3'`, `'pole'` or `''` for none). The themes are in `RULES.bonus.themes`, one a day in order. It's played as a stage called `b` and saved on its own, so it never touches the three stages. Beating a theme's `target` (seconds) wins the gold stopwatch for that day only. The targets are estimates, meant for about one good player in three: tune them from the daily report. The day's bonus is saved with `target` and `hit`, so a league table can show the symbol later. The offer, result, hit and thumb vote go to the play counter. The home screen has buttons to try each theme while `RULES.testing` is true.

## Your best today, and the stories

When a player's run ends, `bestCard` shows their fastest clean answer, using today's answers only. Its button opens the circuit's story from `stories.js`, which holds the 27 current circuits and is fetched when first needed. Recheck the stories once a season.

## The grid

One table for the day (`gridCard`, `board`), kept by `../server/grid.js`. Furthest stage first, then the quickest time there; the fastest Q3 is on pole. The gold stopwatch shows beside a name and never changes the order. Nickname only, asked for when someone joins; the phone keeps a secret key under `trackmap-grid`, and the server stores only a scrambled form of it. Nothing is sent for the grid until the player joins.

The phone sends each answer's time, wrong answers, extra sectors and time-outs, and the server works out the totals, so `RULE` in `grid.js` must match `RULES` here: `node server/tests/grid.mjs` checks that. Results that break the rules or are too quick to be real are refused, and a stage can't be sent again with a better time. Someone determined could still send a believable made-up time. While `testing` is true every replay has a grid of its own, away from the real days.

To add separate groups of mates later, keep the results as they are and add a list of who is in each group. The grid hides itself where there's no server, such as inside Claude.

## The shared message

Three lines (`shareDay`, and `bonusEnd` for the bonus round): how it went, a time for each stage, and the link. AB asked for it to be as short as MapTap's.
