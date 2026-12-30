# Circuit Guesser

A daily motorsport guessing game. Five tracks a day, seen from above by satellite. Each one starts zoomed in, and every wrong guess zooms out and lowers the points.

Satellite imagery © Mapbox © Maxar. Track data in `circuits.json`.

## Tap the Track

`tap.html` is a second daily game. Five rounds, answered by tapping a globe: an easy circuit (×1), a question about people or factories (×1), a medium circuit (×2), a harder trivia question (×3), then an obscure circuit or a second trivia question on alternate days (×3). The maximum is 1,000. Afterwards there's an optional bonus: tap a named corner on a drawn circuit, for a separate score out of 100.

- `tap-questions.js`: the places, questions, facts and category tags. Only questions marked `daily` (F1 from 2015 onwards) come up in the daily; the rest wait for a categories board.
- `tap-walks.js`: the longer "track walk" stories, one per place.
- `tap-data.js`: country shapes (Natural Earth, public domain), and circuit laps and corners (© OpenStreetMap contributors, ODbL).
- `THEMES` in `tap.html` gives a date its own title and questions.

The corner round draws the circuit from the OpenStreetMap shapes, so this game needs no map service.
