<p align="right"><a href="./README.md">繁體中文</a> · <a href="./README.en.md"><strong>English (UK)</strong></a></p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../assets/readme/onedirect-logo-dark.png" />
    <img src="../assets/readme/onedirect-logo-light.png" alt="OneDirect logo" width="132" />
  </picture>
</p>

<p align="center">
  <img src="../assets/readme/bus-data-banner.svg" alt="OneDirect bus data banner" width="100%" />
</p>

# 🚌 Bus Data

> **English (UK) is the authoritative version.**

## 🧭 Contents

- [Coverage](#coverage)
- [Files](#files)
- [Data flow](#flow)
- [Corrections](#corrections)
- [Verification](#verification)
- [Security](#security)
- [Licence](#license)

<a id="coverage"></a>

## 📊 Coverage

| Dataset | Rows | Primary key | Documentation |
| --- | ---: | --- | --- |
| Routes | 91 | `routeId` | [routes.README.md](./routes.README.md) |
| Platform stops | 597 | `stopId` | [stops.README.md](./stops.README.md) |
| Route-stop rows | 2840 | `routeId + directionIndex + sequence` | [route-stops.README.md](./route-stops.README.md) |
| Schedules | 563 | `scheduleId` | [schedules.README.md](./schedules.README.md) |
| Geometries | 112 | `routeId + directionIndex` | [route-geometries.README.md](./route-geometries.README.md) |

<a id="files"></a>

## 📦 Files

| JSON | Purpose |
| --- | --- |
| [routes.json](./routes.json) | Route names, route types, and direction summaries |
| [stops.json](./stops.json) | Platform stops, parent IDs, names, coordinates, and route membership |
| [route-stops.json](./route-stops.json) | Ordered stop sequence for every direction |
| [schedules.json](./schedules.json) | Route-level service days, windows, and headways |
| [route-geometries.json](./route-geometries.json) | One GeoJSON LineString per valid route direction |

<a id="flow"></a>

## 🔄 Data flow

```mermaid
flowchart LR
    A["routes.json"] --> B["route-stops.json"]
    C["stops.json"] --> B
    A --> D["schedules.json"]
    A --> E["route-geometries.json"]
```

Stop coordinates are named latitude and longitude values. Geometry uses GeoJSON `[longitude, latitude]` order.

<a id="corrections"></a>

## ✅ Corrections

- Routes 6A and 6B use the corrected hospital stop sequences.
- MT2 uses the corrected Macau Airport destination and service pattern.
- 25AX is treated as a circular route.
- Route 36 is not present in the corrected catalogue.
- Shared parent IDs are resolved to the exact platform used by each direction.

<a id="verification"></a>

## 🧪 Verification

- All 2840 route-stop references are valid.
- All 112 route directions have a geometry pair.
- Coordinates, sequences, route membership, and geometry pairs pass validation.

<a id="security"></a>

## 🔒 Security boundary

No account, contact, credential, internal endpoint, live vehicle, or unauthorised payload data is included.

<a id="license"></a>

## 📄 Licence

Apache-2.0. See [LICENSE](../LICENSE).

---

<p align="center"><a href="#">Back to top</a></p>
