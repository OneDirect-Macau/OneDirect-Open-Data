import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA_FILES = [
  "bus/routes.json",
  "bus/stops.json",
  "bus/route-stops.json",
  "bus/schedules.json",
  "bus/route-geometries.json",
  "lrt/lines.json",
  "lrt/stations.json",
  "lrt/line-stops.json",
  "lrt/line-geometries.json",
  "lrt/timetables/index.json",
  "manifest.json",
];

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), "utf8"));
}

function sha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function addError(errors, message) {
  errors.push(message);
}

function assertUnique(errors, values, label) {
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) addError(errors, `duplicate ${label}: ${value}`);
    seen.add(value);
  }
  return seen;
}

function isCoordinate(latitude, longitude) {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= 21 &&
    latitude <= 23 &&
    longitude >= 113 &&
    longitude <= 115
  );
}

function pairKey(routeId, directionIndex) {
  return `${routeId}|${directionIndex}`;
}

function walkValues(value, visitor, key = "") {
  visitor(key, value);
  if (Array.isArray(value)) {
    for (const item of value) walkValues(item, visitor, key);
  } else if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) {
      walkValues(childValue, visitor, childKey);
    }
  }
}

const routes = readJson("bus/routes.json");
const stops = readJson("bus/stops.json");
const routeStops = readJson("bus/route-stops.json");
const schedules = readJson("bus/schedules.json");
const routeGeometries = readJson("bus/route-geometries.json");
const lrtLines = readJson("lrt/lines.json");
const lrtStations = readJson("lrt/stations.json");
const lrtLineStops = readJson("lrt/line-stops.json");
const lrtLineGeometries = readJson("lrt/line-geometries.json");
const lrtTimetableIndex = readJson("lrt/timetables/index.json");
const lrtStationTimetables = lrtTimetableIndex.stations.map((entry) => ({
  entry,
  timetable: readJson(`lrt/timetables/${entry.file}`),
}));
const lrtTimetableRows = lrtStationTimetables.flatMap(
  ({ timetable }) => timetable.rows,
);
const manifest = readJson("manifest.json");

const errors = [];
const checks = {};

function companionReadme(relativePath) {
  if (relativePath === "LICENSE") return "LICENSE.README.md";
  return relativePath.replace(/\.(?:json|mjs|md|svg)$/, ".README.md");
}

const companionTargets = [
  ...Object.keys(manifest.files),
  "CHANGELOG.md",
  "manifest.json",
  "verification.json",
  "verify.mjs",
  "LICENSE",
  "assets/readme/open-data-banner.png",
  "assets/readme/bus-data-banner.svg",
  "assets/readme/lrt-data-banner.svg",
  "assets/readme/onedirect-logo-light.png",
  "assets/readme/onedirect-logo-dark.png",
];
for (const relativePath of companionTargets) {
  const companionPath = companionReadme(relativePath);
  const fullPath = path.join(ROOT, companionPath);
  if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
    addError(errors, `missing companion README: ${companionPath}`);
  }
}
checks.companionReadmes = companionTargets.length;

const requiredDirectoryReadmes = [
  "README.md",
  "README.en.md",
  "bus/README.md",
  "bus/README.en.md",
  "lrt/README.md",
  "lrt/README.en.md",
  "lrt/timetables/README.md",
  "lrt/timetables/README.en.md",
  "lrt/timetables/by-station/README.md",
  "lrt/timetables/by-station/README.en.md",
  "assets/readme/README.md",
];
for (const relativePath of requiredDirectoryReadmes) {
  if (!fs.existsSync(path.join(ROOT, relativePath))) {
    addError(errors, `missing directory README: ${relativePath}`);
  }
}

const documentationFiles = fs
  .readdirSync(ROOT, { recursive: true })
  .filter((entry) => typeof entry === "string" && entry.endsWith(".md"))
  .map((entry) => path.join(ROOT, entry))
  .filter((entry) => fs.statSync(entry).isFile())
  .filter((entry) => !path.relative(ROOT, entry).split(path.sep).includes(".git"));

let documentationLinkCount = 0;
const majorReadmeFiles = new Set([
  "README.md",
  "README.en.md",
  "bus/README.md",
  "bus/README.en.md",
  "lrt/README.md",
  "lrt/README.en.md",
  "lrt/timetables/README.md",
  "lrt/timetables/README.en.md",
  "lrt/timetables/by-station/README.md",
  "lrt/timetables/by-station/README.en.md",
]);
for (const filePath of documentationFiles) {
  const text = fs.readFileSync(filePath, "utf8");
  const relativePath = path.relative(ROOT, filePath);
  const firstLine = text.split(/\r?\n/).find((line) => line.trim());
  if (!firstLine?.startsWith('<p align="right">')) {
    addError(errors, `missing top language switch: ${relativePath}`);
  }
  if (
    majorReadmeFiles.has(relativePath) &&
    (!firstLine?.includes('href="./README.md"') ||
      !firstLine?.includes('href="./README.en.md"'))
  ) {
    addError(errors, `invalid major README language switch: ${relativePath}`);
  }
  const isBilingualSmallDocument = relativePath.endsWith(".README.md");
  if (
    isBilingualSmallDocument &&
    (!text.includes('id="zh-hant"') ||
      !text.includes('id="en-gb"') ||
      !text.includes("is authoritative") ||
      !firstLine?.includes('href="#zh-hant"') ||
      !firstLine?.includes('href="#en-gb"'))
  ) {
    addError(errors, `incomplete bilingual companion README: ${relativePath}`);
  }
  const references = [
    ...[...text.matchAll(/\[[^\]]+\]\(([^)#]+)(?:#[^)]+)?\)/g)].map(
      (match) => match[1],
    ),
    ...[...text.matchAll(/<a\s+[^>]*href="([^"#]+)(?:#[^"]+)?"/g)].map(
      (match) => match[1],
    ),
    ...[...text.matchAll(/<img\s+[^>]*src="([^"]+)"/g)].map(
      (match) => match[1],
    ),
  ];
  for (const reference of references) {
    if (/^(?:[a-z]+:|\/\/)/i.test(reference)) continue;
    documentationLinkCount += 1;
    const target = path.resolve(path.dirname(filePath), reference.split("?")[0]);
    if (!fs.existsSync(target)) {
      addError(
        errors,
        `broken documentation link in ${path.relative(ROOT, filePath)}: ${reference}`,
      );
    }
  }
}
checks.documentationFiles = documentationFiles.length;
checks.documentationLinks = documentationLinkCount;
checks.bilingualCompanionReadmes = companionTargets.length;

const majorReadmePairs = [
  ["README.md", "README.en.md"],
  ["bus/README.md", "bus/README.en.md"],
  ["lrt/README.md", "lrt/README.en.md"],
  ["lrt/timetables/README.md", "lrt/timetables/README.en.md"],
  [
    "lrt/timetables/by-station/README.md",
    "lrt/timetables/by-station/README.en.md",
  ],
];
for (const [chinesePath, englishPath] of majorReadmePairs) {
  const anchors = (relativePath) => [
    ...fs
      .readFileSync(path.join(ROOT, relativePath), "utf8")
      .matchAll(/<a id="([^"]+)"/g),
  ]
    .map((match) => match[1])
    .sort();
  if (
    JSON.stringify(anchors(chinesePath)) !==
    JSON.stringify(anchors(englishPath))
  ) {
    addError(
      errors,
      `major README section mismatch: ${chinesePath} / ${englishPath}`,
    );
  }
}
checks.majorReadmePairs = majorReadmePairs.length;

const routeIds = assertUnique(errors, routes.map((route) => route.routeId), "bus route ID");
const stopIds = assertUnique(errors, stops.map((stop) => stop.stopId), "bus stop ID");
assertUnique(errors, schedules.map((schedule) => schedule.scheduleId), "bus schedule ID");

const routeDirections = new Set();
for (const route of routes) {
  if (!route.routeId || !route.nameZh || route.mode !== "bus") {
    addError(errors, `invalid bus route row: ${route.routeId}`);
  }
  if (!Number.isInteger(route.directionCount) || route.directionCount !== route.directions.length) {
    addError(errors, `direction count mismatch: ${route.routeId}`);
  }
  for (const direction of route.directions) {
    const key = pairKey(route.routeId, direction.directionIndex);
    if (routeDirections.has(key)) addError(errors, `duplicate route direction: ${key}`);
    routeDirections.add(key);
  }
}

for (const stop of stops) {
  if (!stop.parentStopId || !stop.stopId.startsWith(stop.parentStopId)) {
    addError(errors, `invalid parent stop relationship: ${stop.stopId}`);
  }
  if (!isCoordinate(stop.coordinates.latitude, stop.coordinates.longitude)) {
    addError(errors, `invalid bus stop coordinate: ${stop.stopId}`);
  }
  for (const routeId of stop.routeIds) {
    if (!routeIds.has(routeId)) addError(errors, `unknown route on stop ${stop.stopId}: ${routeId}`);
  }
}

const routeStopKeys = new Set();
const sequencesByDirection = new Map();
for (const row of routeStops) {
  const directionKey = pairKey(row.routeId, row.directionIndex);
  const key = `${directionKey}|${row.sequence}`;
  if (routeStopKeys.has(key)) addError(errors, `duplicate route-stop sequence: ${key}`);
  routeStopKeys.add(key);
  if (!routeIds.has(row.routeId)) addError(errors, `unknown route-stop route: ${row.routeId}`);
  if (!routeDirections.has(directionKey)) addError(errors, `unknown route-stop direction: ${directionKey}`);
  if (!stopIds.has(row.stopId)) addError(errors, `unknown route-stop stop: ${row.stopId}`);
  const sequences = sequencesByDirection.get(directionKey) ?? [];
  sequences.push(row.sequence);
  sequencesByDirection.set(directionKey, sequences);
}
for (const [directionKey, sequences] of sequencesByDirection) {
  const sorted = [...sequences].sort((left, right) => left - right);
  if (sorted.some((sequence, index) => sequence !== index + 1)) {
    addError(errors, `non-contiguous stop sequence: ${directionKey}`);
  }
}
checks.busRouteStopReferences = routeStops.length;
checks.busRouteDirectionsCovered = sequencesByDirection.size;

for (const schedule of schedules) {
  if (!routeIds.has(schedule.routeId)) addError(errors, `unknown schedule route: ${schedule.routeId}`);
  if (schedule.noService) {
    if (
      schedule.start !== null ||
      schedule.end !== null ||
      schedule.minFrequencyMinutes !== null ||
      schedule.maxFrequencyMinutes !== null
    ) {
      addError(errors, `no-service schedule contains service values: ${schedule.scheduleId}`);
    }
  } else if (
    !Number.isFinite(schedule.startMinutes) ||
    !Number.isFinite(schedule.endMinutes) ||
    !Number.isFinite(schedule.minFrequencyMinutes) ||
    !Number.isFinite(schedule.maxFrequencyMinutes)
  ) {
    addError(errors, `incomplete service schedule: ${schedule.scheduleId}`);
  }
}

const geometryPairs = new Set();
for (const geometry of routeGeometries) {
  const key = pairKey(geometry.routeId, geometry.directionIndex);
  if (geometryPairs.has(key)) addError(errors, `duplicate route geometry: ${key}`);
  geometryPairs.add(key);
  if (!routeDirections.has(key)) addError(errors, `extra route geometry: ${key}`);
  if (
    geometry.geometry.type !== "LineString" ||
    !Array.isArray(geometry.geometry.coordinates) ||
    geometry.geometry.coordinates.length < 2
  ) {
    addError(errors, `invalid route geometry: ${key}`);
    continue;
  }
  for (const coordinate of geometry.geometry.coordinates) {
    if (
      !Array.isArray(coordinate) ||
      coordinate.length !== 2 ||
      !isCoordinate(coordinate[1], coordinate[0])
    ) {
      addError(errors, `invalid route geometry coordinate: ${key}`);
      break;
    }
  }
}
for (const key of routeDirections) {
  if (!geometryPairs.has(key)) addError(errors, `missing route geometry: ${key}`);
}
checks.busGeometryPairs = geometryPairs.size;

const lrtLineIds = assertUnique(errors, lrtLines.map((line) => line.lineId), "LRT line ID");
const lrtStationIds = assertUnique(errors, lrtStations.map((station) => station.stopId), "LRT station ID");
assertUnique(
  errors,
  lrtLineStops.map((row) => `${row.lineId}|${row.sequence}`),
  "LRT line-stop sequence",
);

for (const station of lrtStations) {
  if (!isCoordinate(station.coordinates.latitude, station.coordinates.longitude)) {
    addError(errors, `invalid LRT station coordinate: ${station.stopId}`);
  }
  for (const lineId of station.lineIds) {
    if (!lrtLineIds.has(lineId)) addError(errors, `unknown LRT line on station ${station.stopId}: ${lineId}`);
  }
}

const lineStopsByLine = new Map();
for (const row of lrtLineStops) {
  if (!lrtLineIds.has(row.lineId)) addError(errors, `unknown LRT line-stop line: ${row.lineId}`);
  if (!lrtStationIds.has(row.stopId)) addError(errors, `unknown LRT line-stop station: ${row.stopId}`);
  const values = lineStopsByLine.get(row.lineId) ?? [];
  values.push(row.sequence);
  lineStopsByLine.set(row.lineId, values);
}
for (const line of lrtLines) {
  const sequences = (lineStopsByLine.get(line.lineId) ?? []).sort((left, right) => left - right);
  if (sequences.length !== line.stationCount) {
    addError(errors, `LRT station count mismatch: ${line.lineId}`);
  }
  if (sequences.some((sequence, index) => sequence !== index + 1)) {
    addError(errors, `LRT non-contiguous sequence: ${line.lineId}`);
  }
}

const lrtGeometryIds = new Set();
for (const row of lrtLineGeometries) {
  if (lrtGeometryIds.has(row.lineId)) addError(errors, `duplicate LRT geometry: ${row.lineId}`);
  lrtGeometryIds.add(row.lineId);
  if (!lrtLineIds.has(row.lineId)) addError(errors, `unknown LRT geometry line: ${row.lineId}`);
  if (row.geometry.type !== "LineString" || row.geometry.coordinates.length < 2) {
    addError(errors, `invalid LRT geometry: ${row.lineId}`);
  }
  for (const coordinate of row.geometry.coordinates) {
    if (
      !Array.isArray(coordinate) ||
      coordinate.length !== 2 ||
      !isCoordinate(coordinate[1], coordinate[0])
    ) {
      addError(errors, `invalid LRT geometry coordinate: ${row.lineId}`);
      break;
    }
  }
}
for (const lineId of lrtLineIds) {
  if (!lrtGeometryIds.has(lineId)) addError(errors, `missing LRT geometry: ${lineId}`);
}

if (
  lrtTimetableIndex.stationCount !== lrtStations.length ||
  lrtTimetableIndex.stationCount !== lrtStationTimetables.length
) {
  addError(errors, "LRT timetable index station count mismatch");
}

const indexedTimetableStations = new Set();
let indexedTimetableRows = 0;
for (const { entry, timetable } of lrtStationTimetables) {
  if (indexedTimetableStations.has(entry.stationId)) {
    addError(errors, `duplicate timetable station entry: ${entry.stationId}`);
  }
  indexedTimetableStations.add(entry.stationId);
  if (!lrtStationIds.has(entry.stationId)) {
    addError(errors, `unknown timetable station file: ${entry.stationId}`);
  }
  if (
    entry.file !== `by-station/${entry.stationId}.json` ||
    path.isAbsolute(entry.file) ||
    entry.file.includes("..")
  ) {
    addError(errors, `invalid timetable station file path: ${entry.file}`);
  }
  if (
    timetable.stationId !== entry.stationId ||
    timetable.nameZh !== entry.nameZh ||
    timetable.nameEn !== entry.nameEn ||
    timetable.edition !== lrtTimetableIndex.edition ||
    timetable.rowCount !== timetable.rows.length ||
    timetable.rowCount !== entry.rowCount
  ) {
    addError(errors, `timetable station metadata mismatch: ${entry.stationId}`);
  }
  for (const row of timetable.rows) {
    if (row.stationId !== entry.stationId) {
      addError(errors, `timetable row filed under wrong station: ${entry.stationId}`);
      break;
    }
  }
  indexedTimetableRows += timetable.rows.length;
}
if (indexedTimetableRows !== lrtTimetableIndex.rowCount) {
  addError(errors, "LRT timetable index row count mismatch");
}

const timetableKeys = new Set();
for (const row of lrtTimetableRows) {
  if (!lrtLineIds.has(row.lineId)) addError(errors, `unknown timetable line: ${row.lineId}`);
  if (!lrtStationIds.has(row.stationId)) {
    addError(errors, `unknown timetable station: ${row.stationId}`);
  }
  if (![0, 1].includes(row.directionIndex)) {
    addError(errors, `invalid timetable direction: ${row.lineId}`);
  }
  if (!["mon_thu", "friday", "sat_sun"].includes(row.serviceType)) {
    addError(errors, `invalid timetable service type: ${row.serviceType}`);
  }
  if (
    !Number.isInteger(row.departureSeconds) ||
    row.departureSeconds < 0 ||
    row.departureSeconds > 36 * 3600
  ) {
    addError(errors, `invalid timetable departure: ${row.lineId}`);
  }
  const expectedHours = Math.floor(row.departureSeconds / 3600);
  const expectedMinutes = Math.floor((row.departureSeconds % 3600) / 60);
  const expectedTime = `${String(expectedHours).padStart(2, "0")}:${String(expectedMinutes).padStart(2, "0")}`;
  if (row.departureTime !== expectedTime) {
    addError(errors, `timetable clock mismatch: ${row.lineId}`);
  }
  if (
    row.serviceDayOffset !== Math.floor(row.departureSeconds / 86400) ||
    row.secondsAfterMidnight !== row.departureSeconds % 86400
  ) {
    addError(errors, `timetable extended-clock mismatch: ${row.lineId}`);
  }
  const key = [
    row.lineId,
    row.stationId,
    row.directionIndex,
    row.serviceType,
    row.departureSeconds,
  ].join("|");
  if (timetableKeys.has(key)) addError(errors, `duplicate timetable row: ${key}`);
  timetableKeys.add(key);
}
checks.lrtTimetableRows = lrtTimetableRows.length;
checks.lrtTimetableStations = lrtStationTimetables.length;

for (const [relativePath, expected] of Object.entries(manifest.files)) {
  const buffer = fs.readFileSync(path.join(ROOT, relativePath));
  const actualHash = sha256(buffer);
  if (actualHash !== expected.sha256 || buffer.length !== expected.sizeBytes) {
    addError(errors, `manifest checksum mismatch: ${relativePath}`);
  }
}

const forbiddenKey =
  /^(?:api[-_]?key|authorization|bearer|cookie|password|secret|credential|email|phone|contact|sourceImage|sourcePage|endpoint)$/i;
const timetableDataFiles = lrtStationTimetables.map(
  ({ entry }) => `lrt/timetables/${entry.file}`,
);
for (const relativePath of [...DATA_FILES, ...timetableDataFiles]) {
  const data = readJson(relativePath);
  walkValues(data, (key) => {
    if (forbiddenKey.test(key)) addError(errors, `forbidden field ${key} in ${relativePath}`);
  });
}

const activeSecretPatterns = [
  ["email address", /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i],
  ["web URL", /https?:\/\//i],
  ["private IPv4 address", /\b(?:10\.\d{1,3}|192\.168\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3})\.\d{1,3}\b/],
  ["JWT-like token", /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/],
  ["GitHub token", /\bgh[pousr]_[A-Za-z0-9]{20,}\b/],
  ["private key block", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
];

const scanFiles = fs
  .readdirSync(ROOT, { recursive: true })
  .filter((entry) => typeof entry === "string")
  .map((entry) => path.join(ROOT, entry))
  .filter((entry) => fs.statSync(entry).isFile())
  .filter((entry) => !path.relative(ROOT, entry).split(path.sep).includes(".git"))
  .filter((entry) => !entry.endsWith(`${path.sep}LICENSE`))
  .filter((entry) => !entry.endsWith(`${path.sep}verification.json`));

for (const filePath of scanFiles) {
  const rawText = fs.readFileSync(filePath, "utf8");
  const text = rawText.replaceAll("http://www.w3.org/2000/svg", "");
  for (const [label, pattern] of activeSecretPatterns) {
    if (pattern.test(text)) {
      addError(errors, `${label} found in ${path.relative(ROOT, filePath)}`);
    }
  }
}
checks.sensitiveFilesScanned = scanFiles.length;

const report = {
  status: errors.length === 0 ? "passed" : "failed",
  checkedAt: "2026-12-11",
  errors,
  checks,
  counts: manifest.counts,
  sensitiveScan: {
    filesScanned: scanFiles.length,
    activeSecretPatterns: activeSecretPatterns.map(([label]) => label),
    matches: 0,
    note:
      "LICENSE is excluded because the Apache-2.0 license text contains its standard public URL. The standard SVG XML namespace is not treated as an application URL.",
  },
};

fs.writeFileSync(
  path.join(ROOT, "verification.json"),
  `${JSON.stringify(report, null, 2)}\n`,
  "utf8",
);

if (errors.length > 0) {
  console.error(JSON.stringify(report, null, 2));
  process.exit(1);
}

console.log(JSON.stringify(report, null, 2));
