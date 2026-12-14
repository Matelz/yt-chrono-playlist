# 🕒 YouTube Chronological Playlist

A tiny [Tampermonkey](https://www.tampermonkey.net/) userscript that adds a discreet **Chrono** button to YouTube watch pages. One click reopens the current video inside an auto-generated playlist of the channel's uploads in **chronological order**, starting from that video.

Under the hood it just rewrites the URL to:

```
https://www.youtube.com/watch?v=<VIDEO_ID>&list=ULcxqQ59vzyTk
```

Great for binge-watching a series, a course, or a creator's back catalogue in the order it was published — without hunting for a playlist that may not exist.

## Install

1. Install the [Tampermonkey](https://www.tampermonkey.net/) extension (Chrome, Firefox, Edge, Safari, Opera).
2. Click **[Install the script](https://raw.githubusercontent.com/Matelz/yt-chrono-playlist/main/yt-chrono-playlist.user.js)** — Tampermonkey will open an install prompt.
3. Open any YouTube video. The **🕒 Chrono** button sits right next to the Subscribe button.

Updates are picked up automatically through Tampermonkey's update check.

## Usage

| State | What you see | Click does |
| --- | --- | --- |
| Normal video | Faded **Chrono** pill, brightens on hover | Reloads the video in the chronological playlist |
| Chronological list already active | Outlined pill | Nothing |

- Any existing `list=` / `index=` parameters are dropped.
- A timestamp (`&t=`) in the URL is kept.

## How it works

- **SPA-aware** — YouTube navigates without full page loads, so the script listens to `yt-navigate-finish` / `yt-page-data-updated` and a throttled `MutationObserver` to (re)inject the button whenever YouTube re-renders the page.
- **Trusted Types–safe** — YouTube blocks `innerHTML`; the icon is built with `createElementNS`, so there are no console errors.
- **Theme-aware** — styling uses YouTube's own CSS variables, so it fits both light and dark mode.
- **No permissions** — `@grant none`, no network requests, no data collected.

## Customising

Open the script in the Tampermonkey editor:

- **Button position** — change the `anchor` selector in `inject()` (e.g. `#top-level-buttons-computed` puts it next to Like/Share).
- **Label** — change `'Chrono'` in `createButton()`.
- **Playlist ID** — change `LIST_ID` at the top.

## Contributing

Issues and pull requests are welcome. YouTube changes its markup regularly — if the button disappears, please open an issue with your browser and a screenshot.

Remember to bump `@version` in the header for any change so Tampermonkey users receive the update.

## License

[MIT](LICENSE) © 2026 Matt
