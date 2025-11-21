# Technical Specifications – Home Showcase Application

## Overview

Single‑page web application that showcases a property using an interactive 2D floorplan as navigation, an optional 3D room tour, a gallery, and a summary panel. Hotspots are editable via an in‑app editor and persisted to a server‑side JSON file.

## Architecture & Stack

### Frontend
- React 18
- Vite 5 (dev server; LAN access enabled via `server.host: true`)
- Tailwind CSS 3 (utility classes)
- Framer Motion 11 (section and modal animations)
- Lucide React (icons)
- Annotorious (image annotation for hotspot editor and demo overlay)

### Optional 3D
- Three.js
- React Three Fiber
- Drei (helpers)

### Backend (annotations persistence)
- Node.js + Express
- File‑based storage: `server-data/annotations.json`

## Application Structure

```
src/
├── App.jsx                        # Page composition and sections
├── components/
│   ├── HouseHeader.jsx            # Hero title + CTA buttons
│   ├── SummaryRow.jsx             # Price/specs/actions; overlaps header
│   ├── FeaturesSection.jsx        # Generic features block (unused in new layout)
│   ├── FeatureItem.jsx            # Feature chip
│   ├── ThumbnailGallery.jsx       # Responsive gallery thumbnails + lightbox
│   ├── FloorPlan.jsx              # Interactive SVG floorplan (room selection)
│   ├── FloorPlanAnnotated.jsx     # Annotorious demo overlay (hotspots)
│   ├── FloorplanEditor.jsx        # Hotspot editor (Annotorious)
│   ├── RoomDetails.jsx            # Room details modal content
│   ├── RoomDetailsModal.jsx       # Modal wrapper for room details
│   ├── ImageLightbox.jsx          # Fullscreen lightbox
│   ├── Room3DModal.jsx            # Optional 3D room tour modal
│   ├── LazyImage.jsx              # Intersection‑Observer image loader
│   └── LoadingSpinner.jsx         # Loader
├── data/
│   ├── houseData.js               # House + rooms data (2D navigation)
│   └── floorplanAnnotations.json  # Default hotspots (fallback/reset)
├── server/
│   └── index.js                   # Express API for annotations
├── server-data/
│   └── annotations.json           # Runtime hotspot JSON storage
├── main.jsx                       # Router; routes `/` and `/editor`
└── vite.config.js                 # Dev server config
```

## Data Models

### House
```
{
  id: string,
  title: string,
  address: string,
  price: string,
  description: string,
  heroImage: string,
  specifications: {
    size: string,
    yearBuilt: number,
    architecture: string
  },
  features: string[],
  rooms: Room[]
}
```

### Room
```
{
  id: string,
  name: string,
  description: string,
  images: string[],
  features: string[],
  size: string,
  coordinates: { x: number, y: number, width: number, height: number }
}
```

### Annotation (W3C + Media Fragments)
```
{
  type: "Annotation",
  body: { type: "TextualBody", purpose: "tagging" | "commenting", value: string } | Body[],
  target: {
    source: string,
    selector: { type: "SvgSelector" | "FragmentSelector", value: string }
  },
  id?: string
}
```

## Hotspot Editing & Rendering

### Editor (Annotorious)
- Loads existing annotations from API and adds them after the image loads
- Injects label into `a9s-annotation` via `foreignObject` to center tag/comment
- Save posts full annotations array to the server JSON
- Clear empties the server JSON

### Demo Overlay
- Parses `SvgSelector` polygons and `FragmentSelector` rectangles
- Scales points to the image overlay using fallbacks when image dims are unknown
- Renders centered labels with responsive font size and a black pill background

## API

Base URL is derived from the current host (LAN‑friendly). Endpoints:
- `GET /api/annotations` → return JSON array
- `POST /api/annotations` → replace JSON array
- `POST /api/annotations/clear` → write `[]`
- `POST /api/annotations/reset` → restore defaults from `src/data/floorplanAnnotations.json`

## Interaction & UX

- Floorplan: click/tap rooms to open Room Details modal with description and images
- Demo overlay: click polygon to open the same modal via hotspot tag matching
- Summary bar: price/specs + actions; overlaps header hero
- Gallery: thumbnails open a panel lightbox; images preserve aspect ratio in modals

## Performance & Responsiveness

- Images use lazy loading and `object-contain` in modals to preserve AR
- Hotspot labels scale based on bounding box to reduce overlap on mobile
- Vite dev server `host: true` enables testing from phone via LAN
- Dynamic API base uses `window.location.hostname` to avoid `localhost` on mobile

## Accessibility

- Gallery thumbnails are focusable with visible focus ring
- Floorplan rooms use descriptive labels; consider `tabIndex` and keyboard handlers for full keyboard navigation (planned)
- Color contrast improved via dark label background and white text

## Deployment

- Frontend: static build via Vite
- Backend: lightweight Express server for annotation JSON management
- Recommended: add Vite proxy for `/api` during development to avoid CORS/ports

## Testing & Quality

- Lint: `npm run lint` (ESLint)
- Suggested next steps: add unit tests for selector parsing, scaling, and editor formatter behavior

## Future Enhancements

- Inline room details panel beneath floorplan to strictly satisfy “load below the plan” requirement while keeping modal as an optional expand
- Vite dev proxy and production reverse proxy for `/api`
- Tooltips or truncation for long hotspot labels
- Expand 3D tour integration as an optional route or modal trigger from rooms