/**
 * Loads MapLibre GL JS in the browser and points it at its web worker file.
 *
 * MapLibre 6 keeps its worker in a separate file. Vite does not copy that file
 * to the built site by itself, so we ask Vite to bundle it (`?worker&url`) and
 * pass the resulting URL to MapLibre. Without this, maps never draw in a built
 * site and the console says "Worker failed to load".
 *
 * @returns {Promise<typeof import('maplibre-gl')>} The MapLibre module.
 */
export async function loadMapLibre() {
  const [maplibre, { default: workerUrl }] = await Promise.all([
    import('maplibre-gl'),
    import('maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'),
  ]);
  maplibre.setWorkerUrl(workerUrl);
  return maplibre;
}
