<div align="center">

# 🕒 YouTube Chronological Playlist

**Watch any channel from any video onward, in the order it was uploaded. One click.**

[![Install](https://img.shields.io/badge/Install-Tampermonkey-00485B?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/Matelz/yt-chrono-playlist/main/yt-chrono-playlist.user.js)

[![Version](https://img.shields.io/github/v/release/Matelz/yt-chrono-playlist?label=version&color=8ab4f8)](https://github.com/Matelz/yt-chrono-playlist/releases)
[![CI](https://github.com/Matelz/yt-chrono-playlist/actions/workflows/ci.yml/badge.svg)](https://github.com/Matelz/yt-chrono-playlist/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
![No permissions](https://img.shields.io/badge/@grant-none-lightgrey)

<img src="assets/preview.svg" alt="Preview of the Chrono button next to the Subscribe button" width="760">

</div>

---

## ✨ What it does

YouTube can build an auto-generated playlist of a channel's uploads in **chronological order**, starting from a given video. You get it by adding `&list=ULcxqQ59vzyTk` to the video URL, but nobody wants to type that.

This userscript adds a discreet **Chrono** button next to **Subscribe**. Click it and the video reopens inside that playlist:

```diff
- https://www.youtube.com/watch?v=VIDEO_ID
+ https://www.youtube.com/watch?v=VIDEO_ID&list=ULcxqQ59vzyTk
```

It's useful for series, courses, devlogs, or catching up on a creator's back catalogue in order, without hunting for a playlist that may not exist.

## 📦 Install

1. Install **[Tampermonkey](https://www.tampermonkey.net/)** for Chrome, Firefox, Edge, Safari or Opera. Violentmonkey also works.
2. Click **[Install the script](https://raw.githubusercontent.com/Matelz/yt-chrono-playlist/main/yt-chrono-playlist.user.js)**. Tampermonkey opens an install prompt.
3. Open any YouTube video. The **🕒 Chrono** button sits right after **Subscribe**.

Updates install automatically through Tampermonkey's update check.

## 🖱️ Usage

| State | Button | Click |
| --- | --- | --- |
| Regular video | Faded pill, brightens on hover | Reloads the video in the chronological playlist |
| Chronological list already active | Outlined pill | Does nothing |

- Any existing `list=` / `index=` parameters are replaced.
- A timestamp (`&t=`) is kept.

## ⚙️ How it works

- **SPA-aware.** YouTube changes pages without full reloads, so the script listens to `yt-navigate-finish` / `yt-page-data-updated` and uses a throttled `MutationObserver` to re-inject the button whenever YouTube re-renders.
- **Trusted Types–safe.** YouTube blocks `innerHTML`, so the icon is built with `createElementNS` and causes no console errors.
- **Theme-aware.** It's styled with YouTube's own CSS variables, so it matches light and dark mode.
- **Private by design.** It runs with `@grant none`, makes no network requests and collects nothing.

## 🛠️ Customising

Edit the script in the Tampermonkey dashboard:

| What | Where |
| --- | --- |
| Button position | `anchor` selector in `inject()` (e.g. `#top-level-buttons-computed` puts it next to Like/Share) |
| Label | `'Chrono'` in `createButton()` |
| Playlist ID | `LIST_ID` at the top |

> [!NOTE]
> Local edits are overwritten when an update installs. To keep your changes, turn off updates for the script in Tampermonkey's settings.

## 🤝 Contributing

Issues and PRs are welcome. YouTube changes its markup often, so if the button disappears, please [open a bug report](https://github.com/Matelz/yt-chrono-playlist/issues/new?template=bug_report.yml).

When changing the script, **bump `@version`** in the header and add an entry to [CHANGELOG.md](CHANGELOG.md). CI checks the version bump on PRs, and a release is published automatically when the new version lands on `main`.

## 📄 License

[MIT](LICENSE) © 2026 Matt
