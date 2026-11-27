# world-news-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/kacky000/world-news-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/kacky000/world-news-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One front page for Friday 27 November 2026: 52 dated stories from seven regions, each with a
certainty tag (CONFIRMED, OFFICIAL, REPORTED, CLAIM or FORECAST) and its source, a UTC timeline,
a numbered pin map, and a DATE CHECK table of stories left out because they belong to another day.

- `art/dispatches.mjs` holds the stories: headline, place, coordinates, region, field, certainty, source, UTC time.
- `art/quill.mjs` writes SVG and estimates text widths; `art/emblems.mjs` draws the pictures;
  `art/landmass.mjs` draws the map and spreads the pins.
- `art/frontpage.mjs` lays the page out; `art/capture.sh` photographs it into `entry.png` with headless Chrome.
- `main.ts` copies `entry.png` to the output folder. The grader runs offline, so the image is committed.

This is the first edition, filed in the first hour of the UTC day. Events later in the day are
shown as scheduled (FORECAST), never as having happened.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

To rebuild the image (needs Chrome): `bash art/capture.sh`

---

<sub>Entered on [make.fun](https://make.fun/?ref=9ykrm1qx&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
