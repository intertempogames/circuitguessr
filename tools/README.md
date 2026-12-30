How the satellite squares in `tiles/` and `images/shapes.json` were made, kept so they can be made again. They were run once from a scratch folder (`/tmp/eg`), so the paths inside need changing first.

1. Unpack `cache.tar.gz` from Earth Genome's `sentinel2-temporal-mosaics` into `raw/`.
2. `get22.py`: fetches small copies of the 2022 mosaics, used to fill gaps and cloud in 2023. `want.json` is the list of grid squares to fetch.
3. `comp.py`: matches the colours to NASA's Blue Marble, cuts the coast along Natural Earth's coastline, lightens towns and cuts the squares.
4. `index.py tiles`: lists the squares that exist.

`shapes.cjs` makes the finer coastlines from `world-atlas`.
