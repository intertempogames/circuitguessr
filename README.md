# TrackMap

A daily motorsport map game. Five places, one globe, 1,000 points. Plain HTML and JavaScript, with nothing to build.

Cloudflare puts it online from the `main` branch, using `wrangler.jsonc`. `.assetsignore` lists the files it leaves out.

## Files
- `index.html`: the game
- `config.js`: the settings: start date, database address and key
- `questions.js`: places and questions
- `walks.js`: track walks, the longer stories
- `data.js`: country shapes and circuit outlines
- `leagues.js`: leagues, nicknames and the private progress link
- `images/earth.webp`: the satellite map's picture
- `supabase/schema.sql`: the league database. Paste it into Supabase's SQL Editor and press Run
- `zoom-out.html`, `circuits.json`, `corners.json`: the earlier satellite game, parked

## Switching leagues on
1. Make a free Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Put the project's address and publishable key in `config.js`. Both are meant to be public. Never put the secret (service role) key there.

Until then the League tab shows a sample league with made-up mates.

## Starting the test
Set `first` in `config.js` to the date the test starts. That day becomes daily #1 and the questions are dealt from a fresh pack.

## Credits
Circuit shapes © OpenStreetMap contributors (ODbL). Country shapes from Natural Earth. Home screen globe and satellite map from NASA's Blue Marble (brightened). Archivo font under the SIL Open Font License (`fonts/OFL.txt`). Maps drawn with D3.

TrackMap is unofficial and is not associated in any way with the Formula 1 companies. F1, FORMULA 1, GRAND PRIX and related marks are trade marks of Formula One Licensing B.V.
