# TrackMap outline game

Name the circuit from its outline, against the clock. A trial, separate from the globe game at the root. Open `index.html`; there's nothing to build.

- Q1: five rounds for everyone, on current circuits. Q2: five harder rounds on former and never-F1 circuits, opened by a good Q1 score.
- `index.html`: the game. The `RULES` block at the top of the script holds the points, times, penalty, Q2 score and the rounds in each stage.
- `tracks.js`: `TRACKS` (Q1, 27 circuits raced in 2026 or on the 2027 calendar) and `EXTRA` (Q2, 36 circuits). Each lap starts at the start line and runs the way it's raced.

Start lines: Q1 read from the official circuit maps; Q2 from OpenStreetMap, using the middle of the pit lane where no start line is mapped.

Circuit shapes © OpenStreetMap contributors (ODbL). Archivo font under the SIL Open Font License (`fonts/OFL.txt`).
