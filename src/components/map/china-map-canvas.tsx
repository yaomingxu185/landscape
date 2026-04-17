"use client";

import { geoMercator } from "d3-geo";

import {
  chinaProvinces,
  getProvinceSlugFromGeoName,
} from "@/lib/china-map";
import { MountainRecord } from "@/lib/types";

type ChinaMapCanvasProps = {
  mountains: MountainRecord[];
  selectedProvinceSlug?: string | null;
  selectedMountainId?: string | null;
  hoveredProvinceSlug?: string | null;
  hoveredMountainId?: string | null;
  onProvinceSelect?: (provinceSlug: string | null) => void;
  onMountainSelect?: (mountainId: string) => void;
  onProvinceHover?: (provinceSlug: string | null) => void;
  onMountainHover?: (mountainId: string | null) => void;
  className?: string;
  showAllLabels?: boolean;
  subdued?: boolean;
};

type Coordinate = [number, number];
type LinearRing = Coordinate[];
type Polygon = LinearRing[];
type MultiPolygon = Polygon[];

type AtlasFeature = {
  properties: {
    id: string;
    name: string;
    地名: string;
  };
  geometry:
    | {
        type: "Polygon";
        coordinates: Polygon;
      }
    | {
        type: "MultiPolygon";
        coordinates: MultiPolygon;
      };
};

type LabelOffset = {
  dx: number;
  dy: number;
};

type LabelPlacement = {
  x: number;
  y: number;
  width: number;
  height: number;
  lineEndX: number;
  lineEndY: number;
};

const WIDTH = 1160;
const HEIGHT = 860;
const MAP_PADDING_X = 64;
const MAP_PADDING_Y = 56;
const MAP_CENTER: Coordinate = [104.2, 35.5];

const DEFAULT_LABEL_IDS = [
  "everest",
  "gangrenboqi",
  "gonggashan",
  "yulongxueshan",
  "emeishan",
  "huashan",
  "wudangshan",
  "huangshan",
  "taishan",
  "laoshan",
  "beiyue-hengshan",
  "changbaishan",
  "wuzhishan",
];

const COMPACT_LABEL_IDS = [
  "everest",
  "gangrenboqi",
  "taishan",
  "huangshan",
  "emeishan",
  "changbaishan",
];

const LABEL_OFFSETS: Record<string, LabelOffset> = {
  taishan: { dx: 16, dy: -10 },
  laoshan: { dx: 16, dy: 10 },
  "beiyue-hengshan": { dx: 16, dy: -12 },
  wutaishan: { dx: 16, dy: -24 },
  songshan: { dx: 16, dy: 14 },
  "laojunshan-henan": { dx: 14, dy: -18 },
  huashan: { dx: -18, dy: -18 },
  huangshan: { dx: 16, dy: -10 },
  jiuhuashan: { dx: 16, dy: 16 },
  sanqingshan: { dx: 16, dy: -4 },
  wudangshan: { dx: 16, dy: -4 },
  "nanyue-hengshan": { dx: 16, dy: 18 },
  fanjingshan: { dx: 16, dy: -2 },
  emeishan: { dx: -18, dy: 0 },
  qingchengshan: { dx: -18, dy: -18 },
  siguniangshan: { dx: -18, dy: 16 },
  gonggashan: { dx: -18, dy: -10 },
  yulongxueshan: { dx: -18, dy: -16 },
  meilixueshan: { dx: -18, dy: 12 },
  everest: { dx: -18, dy: -6 },
  gangrenboqi: { dx: -18, dy: 18 },
  changbaishan: { dx: 16, dy: -8 },
  wuzhishan: { dx: 16, dy: 14 },
};

const atlasFeatures = chinaProvinces.features as unknown as AtlasFeature[];

function getProvinceFill(
  count: number,
  isSelected: boolean,
  isHovered: boolean,
  shouldDim: boolean,
) {
  if (isSelected) return "#8f561f";
  if (isHovered) return "#b9772d";
  if (shouldDim) return "#eadb9e";
  if (count >= 4) return "#ad6d28";
  if (count === 3) return "#c68633";
  if (count === 2) return "#d9a34a";
  if (count === 1) return "#e6bd64";
  return "#edd47d";
}

function getAutoOffset(mountain: MountainRecord): LabelOffset {
  return {
    dx: mountain.coordinates.lng > 110 ? 16 : -16,
    dy: mountain.coordinates.lat > 33 ? -10 : 12,
  };
}

function getCandidateOffsets(
  mountain: MountainRecord,
  preferred: LabelOffset,
): LabelOffset[] {
  const horizontal = preferred.dx >= 0 ? 18 : -18;
  const mirroredHorizontal = -horizontal;
  const vertical = preferred.dy >= 0 ? 18 : -18;
  const mirroredVertical = -vertical;

  return [
    preferred,
    { dx: horizontal, dy: mirroredVertical - 2 },
    { dx: horizontal, dy: vertical + 6 },
    { dx: mirroredHorizontal, dy: vertical },
    { dx: mirroredHorizontal, dy: mirroredVertical - 2 },
    { dx: 0, dy: mirroredVertical - 10 },
    { dx: 0, dy: vertical + 10 },
    { dx: horizontal + (horizontal > 0 ? 10 : -10), dy: 0 },
    { dx: mirroredHorizontal + (mirroredHorizontal > 0 ? 10 : -10), dy: 0 },
  ].filter(
    (offset, index, offsets) =>
      offsets.findIndex(
        (item) => item.dx === offset.dx && item.dy === offset.dy,
      ) === index,
  );
}

function resolveLabelPlacement(
  point: [number, number],
  width: number,
  height: number,
  offset: LabelOffset,
): LabelPlacement {
  const x =
    offset.dx > 6
      ? point[0] + offset.dx
      : offset.dx < -6
        ? point[0] + offset.dx - width
        : point[0] - width / 2;
  const y = point[1] + offset.dy - height / 2;
  const lineEndX =
    offset.dx > 6 ? x : offset.dx < -6 ? x + width : x + width / 2;

  return {
    x,
    y,
    width,
    height,
    lineEndX,
    lineEndY: y + height / 2,
  };
}

function isPlacementInBounds(placement: LabelPlacement) {
  return (
    placement.x >= 14 &&
    placement.y >= 14 &&
    placement.x + placement.width <= WIDTH - 14 &&
    placement.y + placement.height <= HEIGHT - 14
  );
}

function placementsIntersect(
  left: LabelPlacement,
  right: LabelPlacement,
  padding = 8,
) {
  return !(
    left.x + left.width + padding < right.x ||
    right.x + right.width + padding < left.x ||
    left.y + left.height + padding < right.y ||
    right.y + right.height + padding < left.y
  );
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function polygonStats(polygon: Polygon) {
  let minLng = Infinity;
  let maxLng = -Infinity;
  let minLat = Infinity;
  let maxLat = -Infinity;

  for (const [lng, lat] of polygon[0]) {
    minLng = Math.min(minLng, lng);
    maxLng = Math.max(maxLng, lng);
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
  }

  return {
    minLng,
    maxLng,
    minLat,
    maxLat,
    area: (maxLng - minLng) * (maxLat - minLat),
  };
}

function getDisplayPolygons(feature: AtlasFeature) {
  const polygons =
    feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates]
      : feature.geometry.coordinates;
  const stats = polygons.map((polygon) => ({
    polygon,
    ...polygonStats(polygon),
  }));
  const largestArea = Math.max(...stats.map((item) => item.area));

  return stats
    .filter(
      (item) =>
        item.area >= largestArea * 0.015 &&
        item.minLat >= 16,
    )
    .map((item) => item.polygon);
}

const preparedFeatures = atlasFeatures.map((feature) => ({
  feature,
  polygons: getDisplayPolygons(feature),
}));

function createProjection() {
  const baseProjection = geoMercator()
    .center(MAP_CENTER)
    .scale(1)
    .translate([0, 0]);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const { polygons } of preparedFeatures) {
    for (const polygon of polygons) {
      for (const ring of polygon) {
        for (const coordinate of ring) {
          const point = baseProjection(coordinate);
          if (!point) continue;

          minX = Math.min(minX, point[0]);
          maxX = Math.max(maxX, point[0]);
          minY = Math.min(minY, point[1]);
          maxY = Math.max(maxY, point[1]);
        }
      }
    }
  }

  const scale = Math.min(
    (WIDTH - MAP_PADDING_X * 2) / (maxX - minX),
    (HEIGHT - MAP_PADDING_Y * 2) / (maxY - minY),
  );
  const translateX = WIDTH / 2 - scale * (minX + maxX) / 2;
  const translateY = HEIGHT / 2 - scale * (minY + maxY) / 2;

  return geoMercator()
    .center(MAP_CENTER)
    .scale(scale)
    .translate([translateX, translateY]);
}

function buildPath(
  polygons: Polygon[],
  projection: ReturnType<typeof createProjection>,
) {
  return polygons
    .map((polygon) =>
      polygon
        .map((ring) => {
          const commands = ring
            .map((coordinate, index) => {
              const point = projection(coordinate);
              if (!point) return "";
              return `${index === 0 ? "M" : "L"}${point[0].toFixed(2)},${point[1].toFixed(2)}`;
            })
            .filter(Boolean)
            .join("");

          return `${commands}Z`;
        })
        .join(""),
    )
    .join("");
}

export function ChinaMapCanvas({
  mountains,
  selectedProvinceSlug,
  selectedMountainId,
  hoveredProvinceSlug,
  hoveredMountainId,
  onProvinceSelect,
  onMountainSelect,
  onProvinceHover,
  onMountainHover,
  className,
  showAllLabels = false,
  subdued = false,
}: ChinaMapCanvasProps) {
  const projection = createProjection();
  const provinceCounts = new Map<string, number>();
  const mountainPoints = new Map<string, [number, number]>();

  for (const mountain of mountains) {
    provinceCounts.set(
      mountain.provinceSlug,
      (provinceCounts.get(mountain.provinceSlug) ?? 0) + 1,
    );
    const point = projection([mountain.coordinates.lng, mountain.coordinates.lat]);
    if (point) {
      mountainPoints.set(mountain.id, point);
    }
  }

  const visibleLabelIds = new Set(subdued ? COMPACT_LABEL_IDS : DEFAULT_LABEL_IDS);

  if (showAllLabels) {
    mountains.forEach((mountain) => visibleLabelIds.add(mountain.id));
  }

  if (selectedProvinceSlug) {
    mountains
      .filter((mountain) => mountain.provinceSlug === selectedProvinceSlug)
      .forEach((mountain) => visibleLabelIds.add(mountain.id));
  }

  if (selectedMountainId) visibleLabelIds.add(selectedMountainId);
  if (hoveredMountainId) visibleLabelIds.add(hoveredMountainId);

  if (!selectedProvinceSlug && !hoveredMountainId && !selectedMountainId && !showAllLabels) {
    [
      "songshan",
      "wutaishan",
      "sanqingshan",
      "jiuhuashan",
      "nanyue-hengshan",
      "qingchengshan",
      "siguniangshan",
      "meilixueshan",
    ].forEach((id) => visibleLabelIds.delete(id));
  }

  const labelPlacements = new Map<string, LabelPlacement>();
  const occupiedPlacements: LabelPlacement[] = [];

  if (selectedProvinceSlug) {
    const selectedProvinceMountains = mountains
      .filter((mountain) => mountain.provinceSlug === selectedProvinceSlug)
      .map((mountain) => ({
        mountain,
        point: mountainPoints.get(mountain.id),
        width: Math.max(64, mountain.name.length * 15 + 18),
      }))
      .filter(
        (item): item is {
          mountain: MountainRecord;
          point: [number, number];
          width: number;
        } => Boolean(item.point),
      )
      .sort((left, right) => left.point[1] - right.point[1]);

    if (selectedProvinceMountains.length > 0) {
      const minX = Math.min(...selectedProvinceMountains.map((item) => item.point[0]));
      const maxX = Math.max(...selectedProvinceMountains.map((item) => item.point[0]));
      const avgY =
        selectedProvinceMountains.reduce((sum, item) => sum + item.point[1], 0) /
        selectedProvinceMountains.length;
      const totalHeight = selectedProvinceMountains.length * 34 - 10;
      const renderToRight = maxX < WIDTH * 0.7;
      const maxWidth = Math.max(...selectedProvinceMountains.map((item) => item.width));
      const stackX = renderToRight
        ? clamp(maxX + 24, 18, WIDTH - maxWidth - 18)
        : clamp(minX - maxWidth - 24, 18, WIDTH - maxWidth - 18);
      const startY = clamp(avgY - totalHeight / 2, 18, HEIGHT - totalHeight - 18);

      selectedProvinceMountains.forEach((item, index) => {
        const y = startY + index * 34;
        const placement: LabelPlacement = {
          x: stackX,
          y,
          width: item.width,
          height: 24,
          lineEndX: renderToRight ? stackX : stackX + item.width,
          lineEndY: y + 12,
        };
        labelPlacements.set(item.mountain.id, placement);
        occupiedPlacements.push(placement);
      });
    }
  }

  const labelCandidates = mountains
    .map((mountain) => {
      const point = mountainPoints.get(mountain.id);
      const isSelected = mountain.id === selectedMountainId;
      const isHovered = mountain.id === hoveredMountainId;
      const shouldDim =
        !!selectedProvinceSlug && mountain.provinceSlug !== selectedProvinceSlug;
      const shouldShow =
        visibleLabelIds.has(mountain.id) &&
        (!shouldDim || isSelected || isHovered);

      if (!point || !shouldShow) {
        return null;
      }

      if (labelPlacements.has(mountain.id)) {
        return null;
      }

      const width = Math.max(58, mountain.name.length * 15 + 16);
      const height = 24;
      const forceLabel = isSelected || isHovered;
      const priority =
        (isSelected ? 1000 : 0) +
        (isHovered ? 900 : 0) +
        (mountain.provinceSlug === selectedProvinceSlug ? 700 : 0) +
        (showAllLabels ? 120 : 0) +
        mountain.heat;

      return {
        mountain,
        point,
        width,
        height,
        forceLabel,
        priority,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .sort((left, right) => right.priority - left.priority);

  for (const item of labelCandidates) {
    const preferredOffset = LABEL_OFFSETS[item.mountain.id] ?? getAutoOffset(item.mountain);
    const placements = getCandidateOffsets(item.mountain, preferredOffset)
      .map((offset) =>
        resolveLabelPlacement(item.point, item.width, item.height, offset),
      )
      .filter(isPlacementInBounds);

    const chosenPlacement = placements.find(
      (placement) =>
        !occupiedPlacements.some((occupied) =>
          placementsIntersect(occupied, placement),
        ),
    );

    if (chosenPlacement) {
      labelPlacements.set(item.mountain.id, chosenPlacement);
      occupiedPlacements.push(chosenPlacement);
      continue;
    }

    if (item.forceLabel && placements[0]) {
      labelPlacements.set(item.mountain.id, placements[0]);
      occupiedPlacements.push(placements[0]);
    }
  }

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={className}
      role="img"
      aria-label="中国名山探索地图"
    >
      <rect
        x="0"
        y="0"
        width={WIDTH}
        height={HEIGHT}
        rx="28"
        fill={subdued ? "#f4ead0" : "#f7eed8"}
        onClick={() => onProvinceSelect?.(null)}
      />

      <g>
        {preparedFeatures.map(({ feature, polygons }) => {
          const provinceSlug = getProvinceSlugFromGeoName(feature.properties.name);
          const mountainCount = provinceSlug
            ? (provinceCounts.get(provinceSlug) ?? 0)
            : 0;
          const isSelected = provinceSlug === selectedProvinceSlug;
          const isHovered = provinceSlug === hoveredProvinceSlug;
          const shouldDim =
            !!selectedProvinceSlug && provinceSlug !== selectedProvinceSlug;

          return (
            <g
              key={feature.properties.id}
              role="button"
              tabIndex={0}
              className="cursor-pointer outline-none"
              onClick={() => onProvinceSelect?.(provinceSlug ?? null)}
              onMouseEnter={() => onProvinceHover?.(provinceSlug ?? null)}
              onMouseLeave={() => onProvinceHover?.(null)}
              onFocus={() => onProvinceHover?.(provinceSlug ?? null)}
              onBlur={() => onProvinceHover?.(null)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onProvinceSelect?.(provinceSlug ?? null);
                }
              }}
            >
              <title>{feature.properties.地名}</title>
              <path
                d={buildPath(polygons, projection)}
                fill={getProvinceFill(
                  mountainCount,
                  isSelected,
                  isHovered,
                  shouldDim,
                )}
                fillRule="evenodd"
                stroke={isSelected ? "#5b3815" : isHovered ? "#7a4c1d" : "#c7923f"}
                strokeWidth={isSelected ? 3 : isHovered ? 2.2 : 1.2}
                style={{
                  transition:
                    "fill 180ms ease, stroke 180ms ease, stroke-width 180ms ease",
                }}
              />
            </g>
          );
        })}
      </g>

      <g opacity={selectedProvinceSlug ? 0.68 : 1}>
        {mountains.map((mountain) => {
          const point = mountainPoints.get(mountain.id);

          if (!point) {
            return null;
          }

          const isSelected = mountain.id === selectedMountainId;
          const isHovered = mountain.id === hoveredMountainId;
          const shouldDim =
            !!selectedProvinceSlug && mountain.provinceSlug !== selectedProvinceSlug;
          const labelPlacement = labelPlacements.get(mountain.id);

          return (
            <g
              key={mountain.id}
              role="button"
              tabIndex={0}
              className="cursor-pointer outline-none"
              onClick={(event) => {
                event.stopPropagation();
                onMountainSelect?.(mountain.id);
              }}
              onMouseEnter={() => onMountainHover?.(mountain.id)}
              onMouseLeave={() => onMountainHover?.(null)}
              onFocus={() => onMountainHover?.(mountain.id)}
              onBlur={() => onMountainHover?.(null)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onMountainSelect?.(mountain.id);
                }
              }}
            >
              <title>{`${mountain.name} · ${mountain.provinceName}`}</title>

              <circle
                cx={point[0]}
                cy={point[1]}
                r={isSelected ? 7 : isHovered ? 6 : 4.5}
                fill={isSelected ? "#b92d1f" : "#d84d37"}
                stroke="#fff4ea"
                strokeWidth={isSelected ? 2 : 1.4}
                style={{
                  opacity: shouldDim ? 0.36 : 1,
                  transition: "all 180ms ease",
                }}
              />

              {labelPlacement && (
                <g className="map-infographic-label" style={{ pointerEvents: "none" }}>
                  <line
                    x1={point[0]}
                    y1={point[1]}
                    x2={labelPlacement.lineEndX}
                    y2={labelPlacement.lineEndY}
                    stroke="#8f6c34"
                    strokeWidth={1.2}
                    opacity={0.9}
                  />
                  <rect
                    x={labelPlacement.x}
                    y={labelPlacement.y}
                    width={labelPlacement.width}
                    height={labelPlacement.height}
                    rx={7}
                    fill="#fff8ea"
                    stroke={isSelected ? "#8f561f" : "#c7a067"}
                    strokeWidth={isSelected ? 1.5 : 1}
                  />
                  <text
                    x={labelPlacement.x + 8}
                    y={labelPlacement.y + 16}
                    fill="#39260f"
                    fontSize={11.5}
                    fontWeight={isSelected ? 700 : 600}
                    letterSpacing={0.3}
                  >
                    {mountain.name}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>

      <g transform="translate(44 748)">
        <rect
          width="188"
          height="76"
          rx="16"
          fill="rgba(255,248,234,0.88)"
          stroke="#d1b07a"
          strokeWidth="1"
        />
        <text
          x="16"
          y="24"
          fill="#6a4a1d"
          fontSize="12"
          letterSpacing="2.2"
          fontWeight="700"
        >
          山峰密度
        </text>
        {[
          ["0", "#edd47d"],
          ["1", "#e6bd64"],
          ["2", "#d9a34a"],
          ["3+", "#ad6d28"],
        ].map(([label, color], index) => (
          <g key={label} transform={`translate(${16 + index * 40} 40)`}>
            <rect width="22" height="12" rx="4" fill={color} stroke="#ba8b3f" />
            <text x="11" y="27" textAnchor="middle" fill="#6a4a1d" fontSize="10">
              {label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
