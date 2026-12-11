<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 📝 Changelog | 修正記錄

> **Language policy:** English (UK) is authoritative. Both sections record the same corrections and exclusions.

<a id="zh-hant"></a>

## 繁體中文

### 已修正／覆蓋

- Bus 6A：以 M147 取代表現錯誤的 M150／M145/2 醫院段，輸出 41 站方向。
- Bus 6B：名稱改為「凱泉灣 - 山頂醫院」，醫院段改用 M150 及 M145/1，輸出 24 站。
- Bus MT2：目的地改為澳門機場，服務時段更新為 06:50–23:40。
- Bus 25AX：修正為循環線，並移除 stale reverse geometry。
- Bus 36：從修正後 catalogue 移除。
- Platform IDs：解析為實際 platform／berth。

### 已分拆／加入

- 將 14,220 筆 LRT 班次分拆為 15 個 station JSON。
- 主 README 及大型文件對齊 OneDirect Open Source 格式。
- 主 README、Bus、LRT、Timetables 及 Station 索引改為繁中／English (UK) 獨立版本。
- 加入每個 data／config／verification／asset file 的中英雙語 companion README。
- 加入 Android app logo light／dark variants 及 offline SVG banners。
- 加入中英雙語 `AGENTS.md`，規定 English (UK) 為權威版本。
- 以核准的 Teal／米白／珊瑚色 PNG banner 取代舊版 SVG banner，加入兩個圓形 avatar。

### 已過濾

- LRT sourceImage、抓取頁面及 generation metadata。
- Mock routes、mock ETA、live vehicle positions。
- Account、contact、credential、internal endpoint 及 server configuration。

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative.

### Corrected or overwritten

- Bus 6A: replaced the incorrect M150/M145/2 hospital sequence with M147, producing a 41-stop direction.
- Bus 6B: corrected the name to 凱泉灣–山頂醫院 and replaced the hospital sequence with M150 and M145/1, producing 24 stops.
- Bus MT2: corrected the destination to Macau Airport and updated the service pattern to 06:50–23:40.
- Bus 25AX: corrected to a circular route and removed stale reverse geometry.
- Bus 36: removed from the corrected catalogue.
- Platform IDs: resolved to the exact platform or berth.

### Split or added

- Split all 14,220 LRT departures into 15 station JSON files.
- Aligned the main README and large documents with the OneDirect Open Source structure.
- Split the main, Bus, LRT, Timetables, and Station-index READMEs into separate Traditional Chinese and English (UK) versions.
- Added bilingual companion READMEs for every data, configuration, verification, and asset file.
- Added light and dark Android app-logo variants and offline SVG banners.
- Added a bilingual `AGENTS.md` that designates English (UK) as authoritative.
- Replaced the former SVG banner with the approved teal, cream, and coral PNG banner, including two circular avatars.

### Filtered out

- LRT source-image paths, capture pages, and generation metadata.
- Mock routes, mock ETA records, and live vehicle positions.
- Accounts, contacts, credentials, internal endpoints, and server configuration.

---

<p align="center"><a href="#">Back to top</a></p>
