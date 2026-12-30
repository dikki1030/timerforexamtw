"""Fetch a fresh copy of the public Horizon timer. Never overwrite local work."""
import json
import re
import time
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.request import Request, urlopen
from urllib.error import URLError
from urllib.parse import quote

BASE = "https://timerforexamtw.pages.dev/"
EXPECTED = [
    "nchu.jpg",
    "taichung-station.jpg",
    "gaomei-sunset.jpg",
    "bubble-tea.jpg",
    "fengjia.jpg",
    "taichung-theater.jpg",
    "greenway.jpg",
    "nchu-library.jpg",
    "sun-moon-lake.jpg",
    "jiufen.jpg",
    "hello-kitty.jpg",
    "taichung-old-station.jpg",
    "nchu-lake.jpg",
    "fengjia-food.jpg",
    "taipei-skyline.jpg",
    "taiwan-city.jpg"
]
DEST = Path("site")


def fetch(path):
    if not re.fullmatch(r"(?:[\w-]+/)*[\w][\w .()-]*", path) or ".." in path:
        raise ValueError(f"Unexpected asset path {path!r}")
    url = BASE + ("" if path == "index.html" else quote(path))
    for attempt in range(3):
        try:
            req = Request(url, headers={"User-Agent": "TimerForExamTW/1.0"})
            with urlopen(req, timeout=40) as response:
                if not response.url.startswith(BASE):
                    raise ValueError("Unexpected origin")
                data = response.read(25_000_001)
            break
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)
    if not data or len(data) > 25_000_000:
        raise ValueError(f"Invalid file size for {path}")
    return data


def snapshot(folder):
    page = fetch("index.html")
    html = page.decode("utf-8-sig")
    if not all(marker in html for marker in ("Timer for Exam", "wallpaperManifest", "horizonPhoto")):
        raise ValueError("Unexpected timer version")
    (folder / "index.html").write_bytes(page)
    raw = fetch("wallpaper_sources.json")
    manifest = json.loads(raw.decode("utf-8-sig"))
    names = [entry["file"] for entry in manifest]
    if sorted(names) != sorted("wallpapers/" + name for name in EXPECTED):
        raise ValueError("Live wallpaper set has changed. Check before importing.")
    (folder / "wallpaper_sources.json").write_bytes(raw)
    (folder / "wallpapers").mkdir()
    for name in names:
        data = fetch(name)
        if not data.startswith((b"\xff\xd8\xff", b"\x89PNG", b"RIFF")):
            raise ValueError(f"Missing photo {name}")
        (folder / name).write_bytes(data)
        print(name, len(data))
    fonts = set(re.findall(r"""(?:url\(\s*|['"])(?:['"])?(?:\./|/)?((?:[\w-]+/)*[\w .()-]+\.(?:ttf|otf|woff2?))(?=[?#'")])""", html, re.I))
    if not fonts:
        raise ValueError("No local fonts found")
    for name in sorted(fonts):
        data = fetch(name)
        if not data.startswith((b"\x00\x01\x00\x00", b"OTTO", b"wOFF", b"wOF2")):
            raise ValueError(f"Missing font {name}")
        (folder / name).parent.mkdir(parents=True, exist_ok=True)
        (folder / name).write_bytes(data)
        print(name, len(data))
    for name in set(re.findall(r"""['"](?:\./|/)?((?:[\w-]+/)*[\w .()-]+\.txt)['"]""", html, re.I)):
        data = fetch(name)
        if b"<html" not in data[:500].lower():
            (folder / name).parent.mkdir(parents=True, exist_ok=True)
            (folder / name).write_bytes(data)
    print(f"Verified {len(names)} wallpaper files and {len(fonts)} fonts.")


if __name__ == "__main__":
    if DEST.exists():
        raise SystemExit("site already exists. No changes made.")
    with TemporaryDirectory(dir=".") as tmp:
        folder = Path(tmp) / "site"
        folder.mkdir()
        snapshot(folder)
        folder.rename(DEST)
