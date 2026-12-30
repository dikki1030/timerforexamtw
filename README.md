# Timer for Exam · Taiwan

[Open the classroom timer](https://timerforexamtw.pages.dev/)

A projector-friendly exam countdown with Taiwan scenery, adjustable durations, spoken reminders in English and Mandarin, and optional audio for the final minute.

## Run an exam

1. Choose a duration or enter hours, minutes and seconds.
2. Set the wallpaper rotation under **Scenery** and test your reminders under **Audio**.
3. Open **Projector mode** and select **Start exam**. Keep the computer awake and the tab open.

## Run locally

Open [site/index.html](site/index.html) in a browser or run `python3 -m http.server 8000 --directory site` from this folder and open http://localhost:8000. The wallpapers and fonts are local. Spoken reminders use voices available on the device.

For a Cloudflare Pages direct upload, use the **contents** of `site/` so that `index.html` is at the root.

## Version history

The starting point is the Horizon release at the link above, with 16 built-in wallpapers. This repository tracks the public website files. Changes here do not automatically deploy to Cloudflare.

Photos and fonts retain their original credits and terms. The [wallpaper source list](site/wallpaper_sources.json) identifies each photo and its source.

The local fonts use the SIL Open Font License 1.1. See [DM Sans](site/OFL-DMSans.txt), [Barlow Condensed](site/OFL-BarlowCondensed.txt) and [Playfair Display](site/OFL-PlayfairDisplay.txt).
