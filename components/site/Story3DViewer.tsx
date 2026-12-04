"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  GOOGLE_3D_TILES_ROOT,
  loadCesium,
  type CesiumNamespace,
  type CesiumViewer,
} from "@/lib/cesium-loader";
import type { StoryChapter, StoryCoordinates } from "@/lib/neighborhood-stories";

/*
 * Optional 3D flyover. Adapted from googlemaps-samples/js-3d-storytelling
 * (Apache-2.0). The crawlable story lives in NeighborhoodStory; this is a
 * progressive enhancement and renders nothing without a Maps API key.
 */

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY?.trim();

const OVERVIEW_RANGE_METERS = 5000;
const CHAPTER_RANGE_METERS = 900;
const CAMERA_PITCH_DEGREES = -35;
const FALLBACK_GROUND_HEIGHT_METERS = 700;
const FLIGHT_SECONDS = 3;

const ATTRIBUTION_TEXT =
  "Google • Landsat / Copernicus • IBCAO • Data SIO, NOAA, U.S. Navy, NGA, GEBCO • U.S. Geological Survey";

type ViewerStatus = "idle" | "loading" | "ready" | "error";

type Story3DViewerProps = {
  name: string;
  center: StoryCoordinates;
  chapters: ReadonlyArray<StoryChapter>;
};

type Stop = { id: string; label: string; coords: StoryCoordinates; range: number };

async function groundHeight(
  cesium: CesiumNamespace,
  viewer: CesiumViewer,
  { lat, lng }: StoryCoordinates,
): Promise<number> {
  try {
    const [clamped] = await viewer.scene.clampToHeightMostDetailed([
      cesium.Cartesian3.fromDegrees(lng, lat),
    ]);
    return clamped
      ? cesium.Cartographic.fromCartesian(clamped).height
      : FALLBACK_GROUND_HEIGHT_METERS;
  } catch {
    return FALLBACK_GROUND_HEIGHT_METERS;
  }
}

function addGoogleAttribution(viewer: CesiumViewer): void {
  const credits = viewer.scene.frameState.creditDisplay.container;
  const text = document.createElement("span");
  text.className = "cesium-credits__text";
  text.textContent = ATTRIBUTION_TEXT;
  const logo = document.createElement("img");
  logo.src = "/images/story/google-attribution.png";
  logo.alt = "Google";
  logo.height = 18;
  credits.prepend(text);
  credits.prepend(logo);
}

export function Story3DViewer({ name, center, chapters }: Story3DViewerProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const cesiumRef = useRef<CesiumNamespace | null>(null);
  const viewerRef = useRef<CesiumViewer | null>(null);
  const flightRef = useRef(0);
  const [status, setStatus] = useState<ViewerStatus>("idle");
  const [activeId, setActiveId] = useState("overview");

  const stops = useMemo<Stop[]>(
    () => [
      { id: "overview", label: `${name} overview`, coords: center, range: OVERVIEW_RANGE_METERS },
      ...chapters.map((c) => ({
        id: c.id,
        label: c.title,
        coords: c.coords,
        range: CHAPTER_RANGE_METERS,
      })),
    ],
    [name, center, chapters],
  );

  const flyTo = useCallback(
    async (stop: Stop) => {
      const cesium = cesiumRef.current;
      const viewer = viewerRef.current;
      if (!cesium || !viewer || viewer.isDestroyed()) return;
      const ticket = ++flightRef.current;
      const height = await groundHeight(cesium, viewer, stop.coords);
      if (ticket !== flightRef.current || viewer.isDestroyed()) return;
      const target = cesium.Cartesian3.fromDegrees(stop.coords.lng, stop.coords.lat, height);
      viewer.camera.flyToBoundingSphere(new cesium.BoundingSphere(target, 0), {
        offset: new cesium.HeadingPitchRange(0, cesium.Math.toRadians(CAMERA_PITCH_DEGREES), stop.range),
        duration: reducedMotion ? 0 : FLIGHT_SECONDS,
      });
    },
    [reducedMotion],
  );

  const start = useCallback(async () => {
    if (!GOOGLE_MAPS_API_KEY || !containerRef.current) return;
    setStatus("loading");
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    try {
      const cesium = await loadCesium();
      const viewer = new cesium.Viewer(containerRef.current, {
        baseLayer: false,
        globe: false,
        baseLayerPicker: false,
        geocoder: false,
        homeButton: false,
        sceneModePicker: false,
        navigationHelpButton: false,
        fullscreenButton: false,
        animation: false,
        timeline: false,
        infoBox: false,
        selectionIndicator: false,
        requestRenderMode: true,
      });
      const tileset = await cesium.Cesium3DTileset.fromUrl(
        `${GOOGLE_3D_TILES_ROOT}?key=${GOOGLE_MAPS_API_KEY}`,
      );
      viewer.scene.primitives.add(tileset);
      addGoogleAttribution(viewer);
      cesiumRef.current = cesium;
      viewerRef.current = viewer;
      setStatus("ready");
      void flyTo(stops[0]);
    } catch {
      viewerRef.current?.destroy();
      viewerRef.current = null;
      setStatus("error");
    }
  }, [flyTo, stops]);

  useEffect(
    () => () => {
      flightRef.current += 1;
      viewerRef.current?.destroy();
      viewerRef.current = null;
    },
    [],
  );

  if (!GOOGLE_MAPS_API_KEY) return null;

  const select = (stop: Stop) => {
    setActiveId(stop.id);
    void flyTo(stop);
  };

  return (
    <section
      aria-labelledby="story-3d-heading"
      className="mb-10 rounded-xl border border-slate-200 bg-white p-4"
    >
      <h3 id="story-3d-heading" className="text-xl font-bold text-slate-900 mb-2">
        Fly over {name} in 3D
      </h3>
      <p className="text-slate-600 mb-4">
        Optional photorealistic 3D view. Everything shown here is also listed as text above.
      </p>

      <div
        ref={containerRef}
        className={
          status === "loading" || status === "ready"
            ? "h-[420px] w-full overflow-hidden rounded-lg bg-slate-900"
            : "hidden"
        }
        role="region"
        aria-label={`3D map of ${name}, Henderson, NV`}
      />

      {status !== "ready" && (
        <button
          type="button"
          onClick={start}
          disabled={status === "loading"}
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {status === "loading" ? "Loading 3D view…" : `Explore ${name} in 3D`}
        </button>
      )}

      <p role="status" aria-live="polite" className="mt-2 text-sm text-slate-600">
        {status === "error" &&
          "The 3D view is unavailable right now. Use the map links in the guide above."}
      </p>

      {status === "ready" && (
        <ol className="mt-4 flex flex-wrap gap-2" aria-label={`${name} stops`}>
          {stops.map((stop) => (
            <li key={stop.id}>
              <button
                type="button"
                aria-pressed={activeId === stop.id}
                onClick={() => select(stop)}
                className="rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-800 hover:bg-slate-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-50"
              >
                {stop.label}
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
