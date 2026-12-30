# Circuit Guesser

A daily motorsport guessing game. Five tracks a day, seen from above by satellite. Each one starts zoomed in, and every wrong guess zooms out and lowers the points.

Satellite imagery © Mapbox © Maxar. Track data in `circuits.json`.

## Tap the Track

`tap.html` is a second daily game. Three rounds ask where a circuit is, one is a trivia question, and you answer by tapping a globe. The last round shows a circuit from above and asks for a named corner, for triple points. The maximum is 1,000.

- `tap-questions.js`: the places, questions, facts and category tags.
- `tap-data.js`: country shapes (Natural Earth, public domain), and circuit laps and corners (© OpenStreetMap contributors, ODbL).
- `THEMES` in `tap.html` gives a date its own title and questions.

The corner round draws the circuit from the OpenStreetMap shapes, so this game needs no map service.
