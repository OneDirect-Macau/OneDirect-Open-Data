# 🚉 LRT Stations

<p align="right"><strong>繁體中文</strong> · <a href="../README.md">專案首頁</a> · <a href="README.md">LRT Data</a></p>

<p><kbd>JSON</kbd>
<kbd>15 Stations</kbd>
<kbd>WGS 84</kbd></p>

> **LRT station 名稱、座標及 line membership。**

## 🧭 目錄

- [用途](#purpose)
- [資料一覽](#glance)
- [檔案結構](#structure)
- [來源與修正](#source)
- [使用方式](#usage)
- [驗證與安全](#verification)
- [License](#license)

<a id="purpose"></a>

## 🌐 用途

地圖 station marker、line stop lookup 及 station timetable lookup。

<a id="glance"></a>

## 📊 資料一覽

| 項目 | 值 |
| --- | --- |
| Rows | 15 |
| Shared stations | Lotus, Union Hospital |
| Key | `stopId` |

<a id="structure"></a>

## 🧩 檔案結構

| 屬性 | 值 |
| --- | --- |
| JSON file | [stations.json](stations.json) |
| Root type | Array of station objects |
| Primary key | `stopId` |

| 欄位 | 類型 | 說明 |
| --- | --- | --- |
| stopId | string | Station ID |
| nameZh / nameEn / namePt | string | Station names |
| mode | string | Fixed value lrt |
| coordinates | object | latitude and longitude |
| lineIds | string[] | Serving lines |

<a id="relationships"></a>

## 🔗 關聯

| 關聯 | Key |
| --- | --- |
| stopId | line-stops, station timetables |
| lineIds | lines |


<a id="source"></a>

## 🗂️ 來源與修正

由現行 LRT station catalog 產生。

保留 source 名稱、葡文名稱及座標，沒有推測合併 station。

<a id="usage"></a>

## 🚀 使用方式

```js
const airport = stations.find((station) => station.stopId === "Airport");
```

<a id="verification"></a>

## ✅ 驗證與安全

驗證 unique station IDs、line references 及 WGS 84 coordinate ranges。

此檔案由 `verify.mjs` 納入 JSON parse、reference、coordinate、checksum 及敏感資料驗證。完整結果見 [verification.json](../verification.json)。

<a id="license"></a>

## 📄 License

Apache-2.0，詳見 [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>
