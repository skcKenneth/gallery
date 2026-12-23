# ManimGX Gallery

[繁體中文](https://skckenneth.github.io/gallery/zh/) · [English](https://skckenneth.github.io/gallery/) · [Kenneth Cheng](https://skckenneth.github.io/)

在研究動畫、數學課題與澳門學界比賽之間找一條片。每套作品有獨立播放網址。從片單開啟影片專頁，兩個畫面共用同一個播放器。

Find a film by topic, research question or competition year. Open the film page from the inline player to keep your place, or share the film's permanent link. New visits to a standard link start at the beginning.

## 維護片單 · Updating the catalogue

研究動畫專頁沿用原有網址。新版以 `episode` 登記，由同一網域嘅 Research Blog 載入互動播放器、聲音、字幕同實驗。已經有 MP4 嘅作品保留原來嘅 `id` 同完整舊資料，放喺 `alternate`。例如 [新版](https://skckenneth.github.io/gallery/zh/watch/window-bias/) 同 [初版](https://skckenneth.github.io/gallery/zh/watch/window-bias/?edition=original) 共用一個專頁。

For a narrated research release, verify the public article and both transcripts first. Run `tools/sync_gallery.py` from the animation workspace, review its local catalogue preview and use `--apply` to update `src/data/videos.json`. Match each article by its existing permalink, retain any original edition and use the article slug for a new film. Check the embedded player in both languages, including its chapter selector, caption switch, experiment and return to the catalogue. Keep source files and private uploads outside the site.

1. 先確認作品可公開，準備片源、字幕、原文或題目網址。使用 [片單](src/data/videos.json) 中同類作品作範例。保留已發佈嘅 `id`，以免分享連結失效。

   Check release rights and use an existing record of the same kind in [videos.json](src/data/videos.json). Keep each published `id` stable.
2. 每條影片只登記一次。填寫 `title`、`summary`、`topic` 同 `source` 嘅 `zh`、`en`，核對互動版嘅 `episode` 或 MP4 嘅 `src`，以及 `seconds`、`audio` 同字幕。新增合輯時按秒標記章節，各題嘅 `start` 同合輯時間一致。適合教學嘅單題加 `"teaching": true`。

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
