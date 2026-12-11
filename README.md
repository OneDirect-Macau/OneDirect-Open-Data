# OneDirect Open Data

Clean, machine-readable Macau bus and LRT reference data. Updated 2026-12-11.

This package contains route identity, directions, stop sequences, stop coordinates,
route geometry, bus service periods, and LRT timetable departures. It excludes
accounts, personal data, credentials, internal service settings, mock ETA records,
live vehicle positions, and source-capture metadata.

## Dataset totals

| Dataset | Rows |
| --- | ---: |
| Bus routes | 91 |
| Bus directions | 112 |
| Bus platform stops | 597 |
| Bus route-stop rows | 2840 |
| Bus schedule rows | 563 |
| Bus route geometries | 112 |
| LRT lines | 3 |
| LRT stations | 15 |
| LRT line-stop rows | 17 |
| LRT line geometries | 3 |
| LRT timetable station files | 15 |
| LRT timetable rows | 14220 |

## Files

| File | Purpose |
| --- | --- |
| [bus/routes.json](bus/routes.json) | Bus route names, route type, and direction summaries |
| [bus/stops.json](bus/stops.json) | Platform-level bus stop IDs, parent IDs, names, coordinates, and route membership |
| [bus/route-stops.json](bus/route-stops.json) | Ordered stops for every bus direction |
| [bus/schedules.json](bus/schedules.json) | Route-level service periods, operating windows, and frequency bands |
| [bus/route-geometries.json](bus/route-geometries.json) | One GeoJSON LineString for every current bus route direction |
| [lrt/lines.json](lrt/lines.json) | LRT line identity, names, color, and station count |
| [lrt/stations.json](lrt/stations.json) | LRT station names, coordinates, and line membership |
| [lrt/line-stops.json](lrt/line-stops.json) | Source-ordered LRT station sequence |
| [lrt/line-geometries.json](lrt/line-geometries.json) | LRT GeoJSON LineString geometries |
| [lrt/timetables/index.json](lrt/timetables/index.json) | Timetable metadata and links to every station file |
| [lrt/timetables/by-station/](lrt/timetables/by-station/) | One exact timetable JSON per LRT station |
| [manifest.json](manifest.json) | Counts, source fingerprints, output checksums, and release metadata |
| [CHANGELOG.md](CHANGELOG.md) | Corrections and exclusions applied to the release |
| [verification.json](verification.json) | Latest automated validation result |
| [verify.mjs](verify.mjs) | Reproducible release validation |
| [LICENSE](LICENSE) | Apache License 2.0 for the compiled dataset |

## Relationships

| Relationship | Key |
| --- | --- |
| Bus route to route-stop | `routeId + directionIndex` |
| Bus route-stop to stop | `stopId` |
| Bus stop to route | `routeIds[]` |
| Bus route to schedule | `routeId` |
| Bus route to geometry | `routeId + directionIndex` |
| LRT line to line-stop | `lineId` |
| LRT line-stop to station | `stopId` |
| LRT timetable to station | `lineId + stationId + directionIndex` |

## Field notes

- Bus `stopId` values are platform- or berth-level identifiers. `parentStopId` identifies the shared station.
- Bus schedules are route-level because the corrected source does not attach every frequency band to a direction.
- Bus geometry coordinates use GeoJSON order: longitude, latitude.
- Stop coordinates use named latitude and longitude fields.
- LRT timetable directions use the source direction index: `0` or `1`.
- LRT service types are `mon_thu`, `friday`, and `sat_sun`.
- LRT `departureSeconds` counts from the start of the service day. Times from midnight to the end of the service day may use an extended clock such as `24:15`.
- LRT line-stop rows preserve the source station order. No reverse direction is inferred.
- Each LRT station timetable is stored in `lrt/timetables/by-station/<stationId>.json`. Stations shared by multiple lines contain rows for every serving line.

## Field dictionary

| File | Field | Type | Description |
| --- | --- | --- | --- |
| `bus/routes.json` | `routeId` | string | Public bus route number |
| | `nameZh` | string | Chinese route name and endpoints |
| | `routeType` | string | `2-way` or `circular` |
| | `directionCount` | integer | Number of available directions |
| | `directions` | array | Direction index, name, endpoints, and stop count |
| `bus/stops.json` | `stopId` | string | Platform or berth identifier |
| | `parentStopId` | string | Shared parent-station identifier |
| | `nameZh` | string | Chinese stop name |
| | `coordinates` | object | WGS 84 latitude and longitude |
| | `routeIds` | string[] | Bus routes serving the platform |
| `bus/route-stops.json` | `routeId` | string | Route that visits the stop |
| | `directionIndex` | integer | Direction containing the stop |
| | `sequence` | integer | One-based stop order |
| | `stopId` | string | Platform served at this sequence position |
| | `stopNameZh` | string | Source stop name at this sequence position |
| `bus/schedules.json` | `scheduleId` | string | Stable route-level schedule row ID |
| | `servicePeriod` | string | Source service-day description |
| | `start` / `end` | string or null | Service-window clock values |
| | `startMinutes` / `endMinutes` | integer or null | Service-window values counted from midnight |
| | `minFrequencyMinutes` / `maxFrequencyMinutes` | integer or null | Published headway range |
| | `noService` | boolean | Whether the service period is explicitly suspended |
| `bus/route-geometries.json` | `routeId` / `directionIndex` | string / integer | Route-direction pair |
| | `geometry` | GeoJSON LineString | Longitude-latitude path |
| `lrt/lines.json` | `lineId` | string | LRT line identifier |
| | `nameZh` / `nameEn` | string | Line names |
| | `color` | string | Published line color |
| | `stationCount` | integer | Number of source-ordered stations |
| `lrt/stations.json` | `stopId` | string | LRT station identifier |
| | `nameZh` / `nameEn` / `namePt` | string | Station names |
| | `coordinates` | object | WGS 84 latitude and longitude |
| | `lineIds` | string[] | LRT lines serving the station |
| `lrt/line-stops.json` | `lineId` / `stopId` | string | Line-to-station relationship |
| | `sequence` | integer | Source station order |
| `lrt/line-geometries.json` | `lineId` | string | LRT line identifier |
| | `geometry` | GeoJSON LineString | Longitude-latitude path |
| `lrt/timetables/index.json` | `edition` | string | Published timetable edition |
| | `serviceTypes` | string[] | Available day-type values |
| | `stationCount` | integer | Number of station files |
| | `rowCount` | integer | Total departures across station files |
| | `stations` | array | Station metadata, row count, lines, and relative file path |
| `lrt/timetables/by-station/<stationId>.json` | `stationId` | string | Station that owns the file |
| | `nameZh` / `nameEn` | string | Station names |
| | `lineIds` | string[] | LRT lines represented in the station file |
| | `rowCount` | integer | Number of departures in this station file |
| | `lineId` / `stationId` | string | Timetable line and station |
| | `directionIndex` | integer | Timetable direction, `0` or `1` |
| | `serviceType` | string | `mon_thu`, `friday`, or `sat_sun` |
| | `departureSeconds` | integer | Seconds from the start of the service day |
| | `departureTime` | string | Extended clock time, including values such as `24:15` |
| | `serviceDayOffset` | integer | Whole service days after the nominal start day |
| | `secondsAfterMidnight` | integer | Seconds after the most recent midnight |

## Usage example

```js
import routes from "./bus/routes.json" with { type: "json" };
import stops from "./bus/stops.json" with { type: "json" };
import routeStops from "./bus/route-stops.json" with { type: "json" };

const stopsById = new Map(stops.map((stop) => [stop.stopId, stop]));
const orderedStops = routeStops
  .filter((row) => row.routeId === "1" && row.directionIndex === 0)
  .sort((left, right) => left.sequence - right.sequence)
  .map((row) => ({ ...row, stop: stopsById.get(row.stopId) }));
```

## Sources and update dates

- Bus route, stop, and frequency data: corrected OneDirect transit catalog, snapshot committed 2026-11-29.
- LRT line and station catalogs: current project public catalogs, release date 2026-12-11.
- LRT timetable: published operator timetable edition 2026-09.

The source fingerprints in `manifest.json` identify the exact inputs used to build this release. Route and timetable facts are provided for public information and reuse. The compiled dataset is licensed under Apache-2.0; users should retain attribution and confirm any additional upstream operator requirements before redistribution.

## Verification

Run:

```bash
node verify.mjs
```

The verifier checks JSON syntax, identifier uniqueness, cross-file references, coordinate ranges, geometry direction membership, timetable values, checksums, and release-file sensitive-data patterns. Its result is written to `verification.json`.
