<p align="right"><a href="#zh-hant"><strong>繁體中文</strong></a> · <a href="#en-gb">English (UK)</a></p>

# 🤖 AI Agent Instructions | AI Agent 指示

> **Language policy:** English (UK) is authoritative. The Traditional Chinese section documents the same boundaries.

<a id="zh-hant"></a>

## 繁體中文

### 邊界

- 此 folder 只放可公開的交通資料及文件。
- 受保護目錄為 read-only，不可修改 legacy Open Data 或其他 App 目錄。
- 錯誤資料直接覆蓋，不保留平行的過時版本。
- LRT timetable 必須保持一站一 JSON。

### 文件規則

- 大型 README 必須有繁中及 English (UK) 獨立版本，並在頂部互相切換。
- 細檔 README 必須在同一份文件包含中英兩節，英文為權威版本。
- 每個 data／config／verification／asset file 必須有 companion `.README.md`。
- 每個 directory 必須有 `README.md`。
- 修改資料時同步更新 manifest、相關 README、CHANGELOG 及 verification。

### 安全

- 不可加入帳戶、個人資料、聯絡資料、credential、internal endpoint、cookie、private header、server variable、capture metadata 或 live vehicle position。
- Public routes、stops、coordinates、service periods 及 published LRT departures 可以保留。

### 完成前

```bash
node verify.mjs
```

<a id="en-gb"></a>

## English (UK)

> **Canonical version:** This English (UK) section is authoritative.

### Boundaries

- This folder contains public transport data and documentation only.
- Protected application and legacy data directories are read-only.
- Overwrite incorrect output directly; do not retain an obsolete parallel dataset.
- Keep one LRT timetable JSON per station.

### Documentation rules

- Every large README must have separate Traditional Chinese and English (UK) files with a top-of-page language switch.
- Every small README must contain both languages in one file and state that English (UK) is authoritative.
- Every data, configuration, verification, and asset file must have a companion `.README.md`.
- Every directory must have a `README.md`.
- Update the manifest, affected READMEs, changelog, and verification report whenever data changes.

### Security

- Never add accounts, personal data, contacts, credentials, internal endpoints, cookies, private headers, server variables, capture metadata, or live vehicle positions.
- Public routes, stops, coordinates, service periods, and published LRT departures may be retained.

### Before finishing

```bash
node verify.mjs
```

---

<p align="center"><a href="#">Back to top</a></p>
