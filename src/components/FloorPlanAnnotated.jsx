import React, { useEffect, useRef, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import RoomDetailsModal from './RoomDetailsModal'
import ImageLightbox from './ImageLightbox'
import { houseDataV2 } from '../data/houseDataV2'


const getTag = (annotation) => {
  const bodies = Array.isArray(annotation?.body) ? annotation.body : (annotation?.body ? [annotation.body] : [])
  const tag = bodies.find(b => b?.purpose === 'tagging' && b?.value) || bodies.find(b => b?.value)
  return tag?.value || null
}

const parseSvgSelector = (selectorValue) => {
  if (!selectorValue || typeof selectorValue !== 'string') return null
  const viewBoxMatch = selectorValue.match(/viewBox\s*=\s*"(\d+)\s+(\d+)\s+(\d+)\s+(\d+)"/)
  const pointsMatch = selectorValue.match(/points\s*=\s*"([^"]+)"/)
  if (!pointsMatch) return null
  const points = pointsMatch[1]
    .split(/\s+/)
    .map(p => p.split(',').map(n => parseFloat(n)))
    .filter(p => p.length === 2 && !Number.isNaN(p[0]) && !Number.isNaN(p[1]))
  const vb = viewBoxMatch ? {
    x: parseFloat(viewBoxMatch[1]),
    y: parseFloat(viewBoxMatch[2]),
    width: parseFloat(viewBoxMatch[3]),
    height: parseFloat(viewBoxMatch[4])
  } : null
  return { points, viewBox: vb }
}

const parseFragmentSelector = (selectorValue) => {
  // Format: xywh=pixel:x,y,w,h
  if (!selectorValue || !selectorValue.startsWith('xywh=pixel:')) return null
  const parts = selectorValue.replace('xywh=pixel:', '').split(',').map(v => parseFloat(v))
  if (parts.length !== 4 || parts.some(Number.isNaN)) return null
  const [x, y, w, h] = parts
  const points = [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h]
  ]
  return { points, viewBox: null }
}

const FloorPlanAnnotated = () => {
  const [annotations, setAnnotations] = useState([])
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const imgRef = useRef(null)
  const [imgDims, setImgDims] = useState({ displayW: 0, displayH: 0, naturalW: 0, naturalH: 0 })
  const api = (path) => {
    try {
      const proto = window.location.protocol.startsWith('https') ? 'https' : 'http'
      const host = window.location.hostname
      return `${proto}://${host}:4000${path}`
    } catch {
      return `http://localhost:4000${path}`
    }
  }

  useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        const res = await fetch(api('/api/annotations'))
        if (res.ok) {
          const arr = await res.json()
          if (mounted) setAnnotations(Array.isArray(arr) ? arr : [])
        }
      } catch (e) { void e }
    }
    load()
    return () => { mounted = false }
  }, [])

  const findRoomByTag = (tag) => {
    if (!tag) return null
    const rooms = houseDataV2?.rooms || []
    return rooms.find(r => r.name.toLowerCase() === String(tag).toLowerCase()) || null
  }

  const handlePolygonClick = (annotation) => {
    const tag = getTag(annotation)
    const room = findRoomByTag(tag)
    if (room) {
      setSelectedRoom(room)
      setDetailsOpen(true)
      setLightboxIndex(0)
    }
  }

  // Measure image on load and on resize to keep overlay in sync
  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    const update = () => {
      setImgDims(prev => ({
        ...prev,
        displayW: img.clientWidth || 0,
        displayH: img.clientHeight || 0
      }))
    }

    // Initial (if already loaded)
    if (img.complete) {
      setImgDims({
        displayW: img.clientWidth || 0,
        displayH: img.clientHeight || 0,
        naturalW: img.naturalWidth || 0,
        naturalH: img.naturalHeight || 0
      })
    }

    const onLoad = () => {
      setImgDims({
        displayW: img.clientWidth || 0,
        displayH: img.clientHeight || 0,
        naturalW: img.naturalWidth || 0,
        naturalH: img.naturalHeight || 0
      })
    }
    img.addEventListener('load', onLoad)

    const ro = new ResizeObserver(update)
    ro.observe(img)

    return () => {
      img.removeEventListener('load', onLoad)
      ro.disconnect()
    }
  }, [])

  const scaledPoints = (ann) => {
    const selector = ann?.target?.selector
    const value = selector?.value || null
    const svgSel = parseSvgSelector(value)
    const fragSel = parseFragmentSelector(value)
    const geom = svgSel || fragSel
    const overlayW = imgDims.displayW || imgDims.naturalW || 680
    const overlayH = imgDims.displayH || imgDims.naturalH || 640
    if (!geom || !overlayW || !overlayH) return []
    const baseW = geom.viewBox?.width || imgDims.naturalW || overlayW
    const baseH = geom.viewBox?.height || imgDims.naturalH || overlayH
    const sx = overlayW / baseW
    const sy = overlayH / baseH
    return geom.points.map(([x, y]) => [x * sx, y * sy])
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-2xl font-display font-bold text-brand mb-2">Annotorious Plattegrond (Demo)</h3>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-gray-600">Hotspots zijn afkomstig uit de editor (/editor). Klik op een gebied.</p>
          {selectedRoom && (
            <button
              type="button"
              onClick={() => { setLightboxIndex(0); setLightboxOpen(true) }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-black text-white shadow hover:bg-black/90 transition"
              aria-label={`Open galerij voor ${selectedRoom.name}`}
            >
              <Maximize2 size={16} />
              <span>Open galerij: {selectedRoom.name}</span>
            </button>
          )}
        </div>
      </div>

      <div className="mb-8">
        <div className="bg-white rounded-2xl p-6 border shadow-sm">
          <div className="relative">
            <img
              ref={imgRef}
              src={(() => { try { return new URL('/assets/ps.jpg', document.baseURI).href } catch { return '/assets/ps.jpg' } })()}
              alt="Floorplan"
              className="w-full h-auto block"
            />
            {/* Overlay: positioned relative to the image, not the padded card */}
            <svg
              className="absolute top-0 left-0 w-full h-full z-10"
              style={{ top: '0px', position: 'absolute' }}
              viewBox={`0 0 ${imgDims.displayW || imgDims.naturalW || 680} ${imgDims.displayH || imgDims.naturalH || 640}`}
              preserveAspectRatio="none"
            >
              {annotations.map((ann, idx) => {
                const pts = scaledPoints(ann)
                if (!pts.length) return null
                const d = pts.map(p => p.join(',')).join(' ')
                return (
                  <g key={idx} className="pointer-events-auto">
                    <polygon
                      points={d}
                      fill="rgba(15, 23, 42, 0.08)"
                      stroke="#0f172a"
                      strokeWidth="2"
                      className="cursor-pointer hover:fill-[rgba(15,23,42,0.16)] transition"
                      onClick={() => handlePolygonClick(ann)}
                    />
                    {(() => {
                      const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
                      const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
                      const bodies = Array.isArray(ann?.body) ? ann.body : (ann?.body ? [ann.body] : [])
                      const tag = bodies.find(b => b?.purpose === 'tagging' && b?.value)?.value || bodies.find(b => b?.value)?.value || ''
                      const comment = bodies.find(b => b?.purpose === 'commenting' && b?.value)?.value || ''
                      const label = [tag, comment].filter(Boolean)
                      if (!label.length) return null
                      return (
                        <text x={cx} y={cy} textAnchor="middle" className="fill-current" fontSize="12">
                          {label[0]}
                          {label[1] ? <tspan x={cx} dy="14">{label[1]}</tspan> : null}
                        </text>
                      )
                    })()}
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </div>

      {selectedRoom && (
        <RoomDetailsModal
          room={selectedRoom}
          isOpen={detailsOpen}
          onClose={() => setDetailsOpen(false)}
        />
      )}
      {selectedRoom && lightboxOpen && (
        <ImageLightbox
          images={selectedRoom.images}
          index={lightboxIndex}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => setLightboxIndex((i) => (i - 1 + selectedRoom.images.length) % selectedRoom.images.length)}
          onNext={() => setLightboxIndex((i) => (i + 1) % selectedRoom.images.length)}
        />
      )}
    </div>
  )
}

export default FloorPlanAnnotated