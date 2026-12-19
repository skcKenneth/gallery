# ManimGX Gallery

[繁體中文](https://skckenneth.github.io/gallery/zh/) · [English](https://skckenneth.github.io/gallery/) · [Kenneth Cheng](https://skckenneth.github.io/)

在研究動畫、數學課題與澳門學界比賽之間找一條片。每套作品有獨立播放網址。從片單開啟影片專頁，兩個畫面共用同一個播放器。

Find a film by topic, research question or competition year. Open the film page from the inline player to keep your place, or share the film's permanent link. New visits to a standard link start at the beginning.

## 維護片單 · Updating the catalogue

1. 先確認作品可公開，準備片源、字幕、原文或題目網址。使用 [片單](src/data/videos.json) 中同類作品作範例。保留已發佈嘅 `id`，以免分享連結失效。

   Check release rights and use an existing record of the same kind in [videos.json](src/data/videos.json). Keep each published `id` stable.
2. 每條影片只登記一次。填寫 `title`、`summary`、`topic` 同 `source` 嘅 `zh`、`en`，核對 `src`、`seconds`、`audio` 同字幕。新增合輯時按秒標記章節，各題嘅 `start` 同合輯時間一致。適合教學嘅單題加 `"teaching": true`。

   Give each film both languages, duration in seconds, the site's media path and its available text resources. Use `tracks` for WebVTT, `srt` for a download and `transcript` for a transcript. Use `alternate` for a different cut. Keep question IDs and chapter offsets in sync.
3. 更換首頁主打只需修改 `featured`。首頁各分類嘅精選片單見 [首頁](src/pages/%5B...route%5D.astro)，封面生成規則見 [art.mjs](scripts/art.mjs)。插畫用於選片，研究數值以原文同影片為準。

   Change `featured` to select a film. Adjust the featured shelf selections in the page template if needed. The artwork script draws original mathematical cover illustrations for discovery. For data and scientific qualifications, refer to the films and their linked articles.
4. 發佈前執行以下檢查。先試播放、跳播、切換語言同手機選單，再核對線上版本。研究網誌同競賽片由原分站提供，改動原站媒體路徑時亦要更新片單。

   Run the checks below. Test play, chapter jumps, language links and the mobile menu before release. The original research and olympiad files are served by their respective sites. Update the catalogue if those URLs change.

## 本機預覽同發佈 · Preview and release

Use Node 24 or a compatible Node 22 release (22.23.4+), and pnpm as pinned in `package.json`. The lockfile, workspace overrides and Astro remote-image cache patch follow the sibling sites.

```sh
pnpm install --frozen-lockfile
pnpm audit --audit-level low
pnpm run build
pnpm preview
```

Open `/gallery/` or `/gallery/zh/`. To test real video locally, serve `dist/` at `/gallery/` and map `/research-blog/` and `/math-olympiad/` to the respective public directories on the same test origin. Support HTTP byte ranges and `text/vtt`. A standalone preview serves the gallery pages but lacks the other sites' video files.

The [Pages workflow](.github/workflows/pages.yml) verifies builds on a pull request and publishes from `main`. Check `/gallery/release.json` against the commit and test live playback, caption links and deep links in both languages. To roll back, revert the relevant change and deploy a known working revision. Retain the previous media and direct URLs.

所有作品保留署名同原來嘅適用條件。文章、影片及題目嘅來源見各影片專頁。
