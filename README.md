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

## Taiwan scenery update

This branch includes 23 local wallpapers. The new photographs come from Wikimedia Commons. Each has been resized to 2200 pixels wide and JPEG-compressed. Each resized version is available under the license shown for its source.

| Place | Photographer | License |
| --- | --- | --- |
| [Rainbow Village, Taichung](https://commons.wikimedia.org/wiki/File:Rainbow_village_Taichung.jpg) | allanlau2000 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Alishan Forest Railway, Chiayi](https://commons.wikimedia.org/wiki/File:Alishan_Taiwan_Alishan-Forest-Railway-01.jpg) | CEphoto, Uwe Aranas | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Dragon and Tiger Pagodas, Kaohsiung](https://commons.wikimedia.org/wiki/File:Kaohsiung_Taiwan_Dragon-and-Tiger-Pagodas-01.jpg) | CEphoto, Uwe Aranas | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Qingshui Cliffs, Hualien](https://commons.wikimedia.org/wiki/File:Taiwan_Qingshui_Cliffs_1.jpg) | Zairon | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Fo Guang Shan Buddha Museum, Kaohsiung](https://commons.wikimedia.org/wiki/File:20190819_Fo_Guang_Shan_Buddha_Museum,_Kaohsiung,_Taiwan.jpg) | 毛貓大少爺 | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| [Chihkan Tower, Tainan](https://commons.wikimedia.org/wiki/File:Chihkan_Tower,_Tainan_at_dusk.jpg) | Kdm852 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Sanxiantai Bridge, Taitung](https://commons.wikimedia.org/wiki/File:Taitung-County_Taiwan_Sansiantai-Bridge-01.jpg) | CEphoto, Uwe Aranas | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Yehliu Geopark, New Taipei](https://commons.wikimedia.org/wiki/File:Yehliu_Geopark.jpg) | Andrewhaimerl | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

The photo list in `site/wallpaper_sources.json` is also embedded in `site/index.html` for offline use.
