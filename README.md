# Timer for Exam · Taiwan

[Open the classroom timer](https://timerforexamtw.pages.dev/)

A projector-friendly exam countdown with Taiwan scenery, adjustable durations, spoken reminders in English and Mandarin, and optional audio for the final minute.

## Run an exam

1. Choose a duration or enter hours, minutes and seconds.
2. Set the wallpaper rotation under **Scenery** and test your reminders under **Audio**.
3. Open **Projector mode** and select **Start exam**. Keep the computer awake and the tab open.

During an exam, use **Pause** to freeze the clock and silence the audio. **Resume** continues from the same remaining time. In projector mode, move the pointer or tap the wallpaper to show the controls.

Choose **Add time** for 1, 5, 10 or a custom number of whole minutes. The countdown continues while the menu is open. Extending a paused exam keeps it paused. The clock shows cumulative extra minutes. Remaining-time reminders can sound again when the new deadline crosses the threshold. Elapsed time and wallpaper rotation keep their place.

**Reset** asks for confirmation during an active or paused exam and returns to the original duration. Refreshing the same tab recovers the current session when browser session storage is available. After reloading a running exam, click the clock to re-enable audio.

## Sky effects

Open **Scenery → Sky effects** to choose a theme, switch effects off or return to **Automatic**. The selection stays on this device. Wallpaper rotation is independent. The **Pause sky effects during exams** setting hides these effects while the exam runs. System reduced motion and the Decorative motion switch under More display options are respected.

Automatic mode follows Taiwan time. It uses sky lanterns on ordinary days and these display windows around festivals.

| Effect | Display window |
| --- | --- |
| New Year fireworks | December 31 to January 2 |
| Chinese New Year | Seven days before Lunar New Year through lunar day 12 |
| Lantern Festival | First lunar month, days 13–17 |
| Dragon Boat Festival | Four days either side of lunar 5/5, including the festival |
| Mid-Autumn Festival | Five days either side of lunar 8/15, including the festival |
| Double Ten fireworks | October 8–12, taking priority during overlaps |
| Christmas | December 18–26 |

The calendar uses [published lunar conversions](https://www.hko.gov.hk/en/gts/time/conversion.htm) from 2025 through 2036 and the browser's Chinese calendar for other years where available. The date windows are visual design choices, not school holiday dates.

Preview [Chinese New Year](https://timerforexamtw.pages.dev/?festival=spring), [Dragon Boat](https://timerforexamtw.pages.dev/?festival=dragon) or [Mid-Autumn](https://timerforexamtw.pages.dev/?festival=moon) without overwriting the saved preference.

## Run locally

Open [site/index.html](site/index.html) in a browser or run `python3 -m http.server 8000 --directory site` from this folder and open http://localhost:8000. The wallpapers and fonts are local. Spoken reminders use voices available on the device.

For a Cloudflare Pages direct upload, use the **contents** of `site/` so that `index.html` is at the root.

## Implementation

The static HTML loads one stylesheet and separate scripts for the deadline clock, interface, gallery, audio, bear and festival sky. Only the selected full-size wallpaper loads initially. The gallery uses a local contact sheet for all 23 built-in photos. User-added photos stay in IndexedDB on that device.

Run `npm install --no-save playwright-core@1.56.1` and `node tests/gallery.cjs` from the repository root with Chrome installed. Tests cover the clock rules and exercise the site offline at desktop and mobile widths.

Photos and fonts retain their original credits and terms. The [wallpaper source list](site/wallpaper_sources.json) identifies each photo and its source.

The interface uses DM Sans. The bundled fonts use the SIL Open Font License 1.1. See [DM Sans](site/OFL-DMSans.txt), [Barlow Condensed](site/OFL-BarlowCondensed.txt) and [Playfair Display](site/OFL-PlayfairDisplay.txt).

## Taiwan scenery update

The site includes 23 local wallpapers. The new photographs come from Wikimedia Commons. Each has been resized to 2200 pixels wide and JPEG-compressed. Each resized version is available under the license shown for its source.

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

The photo list in `site/wallpaper_sources.json` is also embedded in `site/gallery.js` for offline use.
