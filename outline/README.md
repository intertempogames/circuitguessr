# TrackMap outline game

Name the circuit from its outline, against the clock. A trial, separate from the globe game at the root. Open `index.html`; there's nothing to build.

- Q1: five rounds for everyone, on current circuits. Q2: a mix of current and famous circuits. Q3: rarer circuits with lookalike answers. Each opens with a good score in the one before.
- `index.html`: the game. The `RULES` block at the top of the script holds the points, times, penalty, opening scores, the rounds and circuit lists for each stage, and the `famous` list.
- `tracks.js`: `TRACKS` (Q1, 27 circuits raced in 2026 or on the 2027 calendar) and `EXTRA` (36 others). Each lap starts at the start line and runs the way it's raced.

Start lines: `TRACKS` read from the official circuit maps; `EXTRA` from OpenStreetMap, using the middle of the pit lane where no start line is mapped.

Circuit shapes © OpenStreetMap contributors (ODbL). Archivo font under the SIL Open Font License (`fonts/OFL.txt`).
