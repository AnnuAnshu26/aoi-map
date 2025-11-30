## AOI Creation Web App

A single-page React application that loads NRW’s official WMS satellite imagery and allows users to create Areas of Interest (AOIs) directly on an interactive map.

Built with React + TypeScript + Vite, styled with Tailwind CSS, powered by Leaflet, state managed by Zustand, and tested using Playwright.

## Features

- Interactive map with NRW orthophoto WMS layer
- Click-to-create AOIs (GeoJSON Point features)
- AOIs listed in sidebar with live selection
- AOIs drawn on map via GeoJSON
- Persistent AOIs (saved to localStorage)
- Layer Management (toggle WMS layer + AOI layer)
- Custom zoom controls matching the UI
- Full SPA layout built according to Figma design
- Playwright E2E test suite

## Setup
npm install
npm run dev


# Run E2E tests:

- Make sure dev server is running
  npm run dev

- In a second terminal
  npm run test:e2e

## Map Library Choice

I selected Leaflet + React-Leaflet because it provides:

- First-class WMS support

  The challenge requires loading tiles from https://www.wms.nrw.de/geobasis/wms_nw_dop, and Leaflet has a built-in WMSTileLayer that works out of the box.

- Lightweight and performant

  Leaflet is extremely efficient for raster layers and moderate numbers of features. Its React bindings (react-leaflet) integrate cleanly with component-based UIs.

- Simple, predictable API
    Features like:
    -- MapContainer
    -- useMapEvents
    -- GeoJSON


## Alternatives Considered
- OpenLayers	
  Very powerful but heavier and more complex than needed for a small AOI builder.
- MapLibre / react-map-gl	
  Best for vector tiles, but WMS compatibility requires additional boilerplate.
- Google Maps	
  No native WMS, proprietary, and not aligned with assignment requirements.

Leaflet provided the right balance of simplicity, reliability, and WMS support.

## Architecture
  
  # Project Structure
    src/
      components/
        map/
          MapView.tsx        
          MapControls.tsx    
        layout/
          Sidebar.tsx        
      store/
        aoiStore.ts            
      types/
        aoi.ts                
      App.tsx                   

  # Key Decisions

  - Zustand chosen for its lightweight API and clean store structure.
  - GeoJSON stored directly, ensuring future compatibility with backend GIS systems.
  - Map logic isolated under components/map so the map engine can be swapped if needed.
  - Tailwind v4 for rapid styling and easy Figma-match component building.

## Performance Strategy

Although the current dataset size is small, the app is designed with scaling to thousands of AOIs in mind. The implementation and README address:

  # Lightweight Rendering
    Leaflet efficiently renders:
      - raster WMS tiles
      - vector overlays (GeoJSON)

  # Future-Ready Optimizations
    Documented in README and considered in architecture:
      - Switch GeoJSON to Canvas renderer for large datasets.
      - Integrate marker clustering (e.g., leaflet.markercluster) for point-heavy AOIs.
      - Implement viewport-based loading: only draw AOIs within visible bounds.
      - Use a spatial index (rbush) for fast feature lookup.
      - Debounce expensive map events (moveend, zoomend) for heavy layers.
      - Pre-simplify multi-polygon geometries for faster drawing.
    
    These strategies ensure the app can scale well beyond its current functionality.

## Testing Strategy

The project includes Playwright E2E tests focused on core user flows:

1. Map renders and requests WMS tiles
   - Verifies map container visibility
   - Confirms Leaflet loads tile elements
   - Validates tile src is the NRW WMS service

2. Clicking on the map creates an AOI
   - Simulates map click using pixel coordinates
   - Ensures AOI appears in sidebar
   - Ensures AOI renders on the map

 # Why E2E tests?
   These reflect the most critical real-world behaviours. If the map or AOI creation breaks, the entire app fails its purpose.

 # With more time, I would add:
   - Unit tests for Sidebar, MapControls, and aoiStore
   - Visual regression tests to check Figma consistency
   - Error-case tests (network failures, invalid AOIs)
   - Keyboard navigation & accessibility tests

## Tradeoffs Made
- Simplicity vs. Completeness
    AOIs are currently point-only via map clicks — fast to implement and stable, but polygons/lines are deferred.

- Client-side Persistence
    Used localStorage rather than building a backend for the challenge timeframe.

- Limited Layer Set
    Only WMS + AOI layers exposed in UI. Additional layers (boundaries, roads, clusters) could be added in future.

- Testing Scope
    Kept test suite focused on behaviour rather than component internals to save time.

All tradeoffs were intentional to deliver a clean, stable, maintainable project under the challenge constraints.

## Production Readiness

If moving this into production, I would implement:

1. Backend & Persistence
 - API (REST/GraphQL) with AOI CRUD
 - Store AOIs in PostGIS or MongoDB (GIS-aware)

2. UX Upgrades
 - Polygon + line drawing using Leaflet-Geoman
 - Editing, moving, reshaping AOIs
 - Geocoding search (Nominatim / Mapbox)
 - Layer management panel with more GIS layers

3. Reliability
 - Full error handling for WMS/network failures
 - Retry and toast notifications
 - Graceful fallback tile layers

4. Code Quality
 - ESLint + Prettier + Husky pre-commit hooks
 - CI pipeline with automated tests
 - TypeScript strict mode fully enabled

5. Accessibility
 - ARIA roles for map regions
 - Keyboard navigation for AOI list
 - Focus management on map interactions

6. Performance
 - Clustering for dense AOIs
 - Canvas renderer
 - Spatial indexing
 - Debounced event handlers
 - Cached WMS requests

The current architecture is built so these additions can be introduced cleanly.

## Time Spent (Rough Breakdown)
- Project setup (Vite, Tailwind, Leaflet)	~1 hr
- Building map view + WMS integration	~1 hr
- Adding AOI creation (GeoJSON + Zustand)	~1 hr
- Sidebar UI + AOI list	~1 hr
- Layer toggles + persistence	~1 hr
- Playwright setup + 2 tests	~1 hr
- README + cleanup	~1 hr
- Total	~7 hrs