<p align="right"><a href="./README.md">繁體中文</a> · <a href="./README.en.md"><strong>English (UK)</strong></a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../../assets/readme/onedirect-logo-dark.png" />
    <img src="../../../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

# 🚉 Station Timetables

> **English (UK) is the authoritative version.** Every LRT station has its own timetable JSON and bilingual README.

| Station | Chinese | Lines | Rows | Documentation |
| --- | --- | --- | --- | --- |
| [Airport](Airport.json) | 機場 | taipa | 994 | [README](Airport.README.md) |
| [Barra](Barra.json) | 媽閣 | taipa | 537 | [README](Barra.README.md) |
| [Cotai East](Cotai_East.json) | 路氹東 | taipa | 1024 | [README](Cotai_East.README.md) |
| [Cotai West](Cotai_West.json) | 路氹西 | taipa | 1024 | [README](Cotai_West.README.md) |
| [East Asian Games](East_Asian_Games.json) | 東亞運 | taipa | 1013 | [README](East_Asian_Games.README.md) |
| [Hengqin](Hengqin.json) | 橫琴 | hengqin | 502 | [README](Hengqin.README.md) |
| [Jockey Club](Jockey_Club.json) | 馬會 | taipa | 1027 | [README](Jockey_Club.README.md) |
| [Lotus](Lotus.json) | 蓮花 | hengqin, taipa | 1512 | [README](Lotus.README.md) |
| [MUST](MUST.json) | 科大 | taipa | 999 | [README](MUST.README.md) |
| [Ocean](Ocean.json) | 海洋 | taipa | 1031 | [README](Ocean.README.md) |
| [Pai Kok](Pai_Kok.json) | 排角 | taipa | 1028 | [README](Pai_Kok.README.md) |
| [Seac Pai Van](Seac_Pai_Van.json) | 石排灣 | seac_pai_van | 469 | [README](Seac_Pai_Van.README.md) |
| [Stadium](Stadium.json) | 運動場 | taipa | 1028 | [README](Stadium.README.md) |
| [Taipa Ferry Terminal](Taipa_Ferry_Terminal.json) | 氹仔碼頭 | taipa | 517 | [README](Taipa_Ferry_Terminal.README.md) |
| [Union Hospital](Union_Hospital.json) | 協和醫院 | seac_pai_van, taipa | 1515 | [README](Union_Hospital.README.md) |

## 🧭 Usage rules

1. Read `stationId` and `file` from the timetable index.
2. Load only the target station file.
3. Filter departures by `lineId + directionIndex + serviceType`.
4. Keep all serving lines in the same station file when a station is shared.

## ✅ Verification

The 15 files contain 14,220 departures in total, matching the source timetable row set exactly. Missing and extra rows are both zero.

## 📄 Licence

Apache-2.0. See [LICENSE](../../../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>
