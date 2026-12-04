/*
 * Lazy loader for CesiumJS, used to render Google Photorealistic 3D Tiles.
 * Adapted from googlemaps-samples/js-3d-storytelling (Apache-2.0).
 * Cesium is loaded from its release CDN only after a visitor opts in, so it
 * adds nothing to the initial JS budget or Core Web Vitals.
 */

export const CESIUM_VERSION = "1.130";
const CESIUM_BASE = `https://cesium.com/downloads/cesiumjs/releases/${CESIUM_VERSION}/Build/Cesium`;

export const GOOGLE_3D_TILES_ROOT = "https://tile.googleapis.com/v1/3dtiles/root.json";

export type CesiumCartesian3 = object;

export type CesiumViewer = {
  camera: {
    flyToBoundingSphere(
      sphere: object,
      options: { offset: object; duration: number },
    ): void;
    cancelFlight(): void;
  };
  scene: {
    primitives: { add(primitive: object): object };
    clampToHeightMostDetailed(positions: CesiumCartesian3[]): Promise<CesiumCartesian3[]>;
    frameState: { creditDisplay: { container: HTMLElement } };
  };
  destroy(): void;
  isDestroyed(): boolean;
};

export type CesiumNamespace = {
  Viewer: new (container: HTMLElement, options: Record<string, unknown>) => CesiumViewer;
  Cesium3DTileset: { fromUrl(url: string): Promise<object> };
  Cartesian3: { fromDegrees(lng: number, lat: number, height?: number): CesiumCartesian3 };
  Cartographic: { fromCartesian(position: CesiumCartesian3): { height: number } };
  BoundingSphere: new (center: CesiumCartesian3, radius: number) => object;
  HeadingPitchRange: new (heading: number, pitch: number, range: number) => object;
  Math: { toRadians(degrees: number): number };
};

declare global {
  interface Window {
    Cesium?: CesiumNamespace;
  }
}

let cesiumPromise: Promise<CesiumNamespace> | null = null;

export function loadCesium(): Promise<CesiumNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Cesium can only load in the browser"));
  }
  if (window.Cesium) return Promise.resolve(window.Cesium);
  if (cesiumPromise) return cesiumPromise;

  cesiumPromise = new Promise<CesiumNamespace>((resolve, reject) => {
    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = `${CESIUM_BASE}/Widgets/widgets.css`;
    document.head.appendChild(stylesheet);

    const script = document.createElement("script");
    script.src = `${CESIUM_BASE}/Cesium.js`;
    script.async = true;
    script.onload = () => {
      if (window.Cesium) resolve(window.Cesium);
      else reject(new Error("Cesium loaded without a global"));
    };
    script.onerror = () => {
      cesiumPromise = null;
      script.remove();
      stylesheet.remove();
      reject(new Error("Cesium failed to load"));
    };
    document.head.appendChild(script);
  });

  return cesiumPromise;
}
