<p align="right"><a href="./README.md"><strong>繁體中文</strong></a> · <a href="./README.en.md">English (UK)</a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../../assets/readme/onedirect-logo-dark.png" />
    <img src="../../../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

> **語言原則：** English (UK) is the authoritative version. The Traditional Chinese translation is maintained to the same scope, values, corrections, and safety rules.

# 🚉 Station Timetables

<p align="right"><strong>繁體中文</strong> · <a href="../../../README.md">專案首頁</a> · <a href="../../README.md">LRT Data</a> · <a href="../README.md">Timetables</a></p>

<p><kbd>15 Stations</kbd>
<kbd>14220 Departures</kbd>
<kbd>One JSON Per Station</kbd>
<kbd>Apache-2.0</kbd></p>

> **每個 LRT station 有自己的 timetable JSON 及 README。**

## 📊 Station Index

| Station | English | Lines | Rows | File README |
| --- | --- | --- | --- | --- |
| [機場](Airport.json) | Airport | taipa | 994 | [README](Airport.README.md) |
| [媽閣](Barra.json) | Barra | taipa | 537 | [README](Barra.README.md) |
| [路氹東](Cotai_East.json) | Cotai East | taipa | 1024 | [README](Cotai_East.README.md) |
| [路氹西](Cotai_West.json) | Cotai West | taipa | 1024 | [README](Cotai_West.README.md) |
| [東亞運](East_Asian_Games.json) | East Asian Games | taipa | 1013 | [README](East_Asian_Games.README.md) |
| [橫琴](Hengqin.json) | Hengqin | hengqin | 502 | [README](Hengqin.README.md) |
| [馬會](Jockey_Club.json) | Jockey Club | taipa | 1027 | [README](Jockey_Club.README.md) |
| [蓮花](Lotus.json) | Lotus | hengqin, taipa | 1512 | [README](Lotus.README.md) |
| [科大](MUST.json) | MUST | taipa | 999 | [README](MUST.README.md) |
| [海洋](Ocean.json) | Ocean | taipa | 1031 | [README](Ocean.README.md) |
| [排角](Pai_Kok.json) | Pai Kok | taipa | 1028 | [README](Pai_Kok.README.md) |
| [石排灣](Seac_Pai_Van.json) | Seac Pai Van | seac_pai_van | 469 | [README](Seac_Pai_Van.README.md) |
| [運動場](Stadium.json) | Stadium | taipa | 1028 | [README](Stadium.README.md) |
| [氹仔碼頭](Taipa_Ferry_Terminal.json) | Taipa Ferry Terminal | taipa | 517 | [README](Taipa_Ferry_Terminal.README.md) |
| [協和醫院](Union_Hospital.json) | Union Hospital | seac_pai_van, taipa | 1515 | [README](Union_Hospital.README.md) |

## 🧭 使用規則

1. 由 [index.json](../index.json) 取得 `stationId` 及 `file`。
2. 只載入目標 station JSON。
3. 使用 `lineId + directionIndex + serviceType` 篩選班次。
4. 跨線 station 會在單一檔案內保留所有 serving lines。

## ✅ 驗證

15 個 file 合計 14,220 筆，與 source timetable exact row set 完全一致。Missing／extra rows 均為 0。

## 📄 License

Apache-2.0，詳見 [LICENSE](../../../LICENSE)。

---

<p align="center"><a href="#">Back to top</a></p>
