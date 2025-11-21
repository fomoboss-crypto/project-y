import React, { useState, useEffect } from 'react'
import { Maximize2 } from 'lucide-react'
import { houseData } from '../data/houseData'
import ImageLightbox from './ImageLightbox'
import RoomDetailsModal from './RoomDetailsModal'

// Inline floor plan with details shown below the SVG.
// Removes modal behavior and any 3D tour triggers.
const FloorPlan = ({ onRoomSelect }) => {
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [hoveredRoom, setHoveredRoom] = useState(null)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [detailsOpen, setDetailsOpen] = useState(false)

  const handleRoomClick = (room) => {
    setSelectedRoom(room)
    setLightboxIndex(0)
    setDetailsOpen(true)
    if (onRoomSelect) onRoomSelect(room)
  }

  // Preselect first room so images show by default
  useEffect(() => {
    if (!selectedRoom && (houseData?.rooms || []).length > 0) {
      const first = houseData.rooms[0]
      setSelectedRoom(first)
    }
  }, [selectedRoom])

  return (
    <div className="w-full">
      {/* Heading */}
      <div className="mb-6">
        <h3 className="text-2xl font-display font-bold text-brand mb-2">Plattegrond</h3>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-gray-600">Klik op een kamer voor de details.</p>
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
      {/* Floorplan only: SVG is the sole selection mechanism */}
      <div className="mb-8">
        <div className="bg-white rounded-2xl p-6 border shadow-sm">
            <svg
              viewBox="0 0 680 640"
              className="w-full max-w-4xl mx-auto"
              style={{ display: 'block', width: '100%', height: 520 }}
            >
              {/* Apartment Outline */}
              <rect
                x="40"
                y="110"
                width="600"
                height="520"
                fill="none"
                stroke="#0f172a"
                strokeWidth="8"
                rx="4"
              />

              {/* Room Areas */}
              {(houseData?.rooms || []).map((room) => (
                <g key={room.id}>
                  {/* Room Rectangle */}
                  <rect
                    x={room.coordinates.x}
                    y={room.coordinates.y}
                    width={room.coordinates.width}
                    height={room.coordinates.height}
                    fill={hoveredRoom === room.id || selectedRoom?.id === room.id ? '#f1f5f9' : '#f8fafc'}
                    stroke={hoveredRoom === room.id || selectedRoom?.id === room.id ? '#0f172a' : '#cbd5e1'}
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => setHoveredRoom(room.id)}
                    onMouseLeave={() => setHoveredRoom(null)}
                    onClick={() => handleRoomClick(room)}
                    rx="2"
                  />
                  {/* Room Label */}
                  <text
                    x={room.coordinates.x + room.coordinates.width / 2}
                    y={room.coordinates.y + room.coordinates.height / 2 - 10}
                    textAnchor="middle"
                    className="fill-current text-brand font-semibold pointer-events-none select-none"
                    fontSize="14"
                  >
                    {room.name}
                  </text>
                  {/* Room Size */}
                  <text
                    x={room.coordinates.x + room.coordinates.width / 2}
                    y={room.coordinates.y + room.coordinates.height / 2 + 8}
                    textAnchor="middle"
                    className="fill-current text-gray-600 pointer-events-none select-none"
                    fontSize="11"
                  >
                    {room.size}
                  </text>
                </g>
              ))}

              {/* Dimensions (static labels to mirror Dutch plan spec) */}
              {/* Top dimensions */}
              <g className="text-gray-500" fontSize="10">
                <line x1="50" y1="90" x2="270" y2="90" stroke="#94a3b8" strokeWidth="1" />
                <line x1="50" y1="85" x2="50" y2="95" stroke="#94a3b8" strokeWidth="1" />
                <line x1="270" y1="85" x2="270" y2="95" stroke="#94a3b8" strokeWidth="1" />
                <text x="160" y="85" textAnchor="middle" className="fill-current text-gray-600">3.03 m</text>

                <line x1="270" y1="90" x2="630" y2="90" stroke="#94a3b8" strokeWidth="1" />
                <line x1="270" y1="85" x2="270" y2="95" stroke="#94a3b8" strokeWidth="1" />
                <line x1="630" y1="85" x2="630" y2="95" stroke="#94a3b8" strokeWidth="1" />
                <text x="450" y="85" textAnchor="middle" className="fill-current text-gray-600">3.96 m</text>
              </g>

              {/* Left dimensions */}
              <g className="text-gray-500" fontSize="10">
                <line x1="20" y1="120" x2="20" y2="200" stroke="#94a3b8" strokeWidth="1" />
                <line x1="15" y1="120" x2="25" y2="120" stroke="#94a3b8" strokeWidth="1" />
                <line x1="15" y1="200" x2="25" y2="200" stroke="#94a3b8" strokeWidth="1" />
                <text x="10" y="165" textAnchor="middle" className="fill-current text-gray-600" transform="rotate(-90, 10, 165)">1.26 m</text>

                <line x1="20" y1="240" x2="20" y2="500" stroke="#94a3b8" strokeWidth="1" />
                <line x1="15" y1="240" x2="25" y2="240" stroke="#94a3b8" strokeWidth="1" />
                <line x1="15" y1="500" x2="25" y2="500" stroke="#94a3b8" strokeWidth="1" />
                <text x="10" y="370" textAnchor="middle" className="fill-current text-gray-600" transform="rotate(-90, 10, 370)">4.94 m</text>

                <line x1="20" y1="520" x2="20" y2="620" stroke="#94a3b8" strokeWidth="1" />
                <line x1="15" y1="520" x2="25" y2="520" stroke="#94a3b8" strokeWidth="1" />
                <line x1="15" y1="620" x2="25" y2="620" stroke="#94a3b8" strokeWidth="1" />
                <text x="10" y="570" textAnchor="middle" className="fill-current text-gray-600" transform="rotate(-90, 10, 570)">1.98 m</text>
              </g>

              {/* Right dimensions */}
              <g className="text-gray-500" fontSize="10">
                <line x1="660" y1="120" x2="660" y2="620" stroke="#94a3b8" strokeWidth="1" />
                <line x1="655" y1="120" x2="665" y2="120" stroke="#94a3b8" strokeWidth="1" />
                <line x1="655" y1="620" x2="665" y2="620" stroke="#94a3b8" strokeWidth="1" />
                <text x="670" y="370" textAnchor="middle" className="fill-current text-gray-600" transform="rotate(-90, 670, 370)">7.10 m</text>
              </g>

              {/* Bottom dimensions */}
              <g className="text-gray-500" fontSize="10">
                <line x1="50" y1="650" x2="270" y2="650" stroke="#94a3b8" strokeWidth="1" />
                <line x1="50" y1="645" x2="50" y2="655" stroke="#94a3b8" strokeWidth="1" />
                <line x1="270" y1="645" x2="270" y2="655" stroke="#94a3b8" strokeWidth="1" />
                <text x="160" y="665" textAnchor="middle" className="fill-current text-gray-600">3.03 m</text>

                <line x1="280" y1="650" x2="380" y2="650" stroke="#94a3b8" strokeWidth="1" />
                <line x1="280" y1="645" x2="280" y2="655" stroke="#94a3b8" strokeWidth="1" />
                <line x1="380" y1="645" x2="380" y2="655" stroke="#94a3b8" strokeWidth="1" />
                <text x="330" y="665" textAnchor="middle" className="fill-current text-gray-600">1.43 m</text>

                <line x1="390" y1="650" x2="630" y2="650" stroke="#94a3b8" strokeWidth="1" />
                <line x1="390" y1="645" x2="390" y2="655" stroke="#94a3b8" strokeWidth="1" />
                <line x1="630" y1="645" x2="630" y2="655" stroke="#94a3b8" strokeWidth="1" />
                <text x="510" y="665" textAnchor="middle" className="fill-current text-gray-600">2.43 m</text>
              </g>

              {/* Total width dimension */}
              <g className="text-gray-500" fontSize="12">
                <line x1="50" y1="680" x2="630" y2="680" stroke="#64748b" strokeWidth="2" />
                <line x1="50" y1="675" x2="50" y2="685" stroke="#64748b" strokeWidth="2" />
                <line x1="630" y1="675" x2="630" y2="685" stroke="#64748b" strokeWidth="2" />
                <text x="340" y="700" textAnchor="middle" className="fill-current text-brand font-semibold">7.19 m</text>
              </g>

              {/* Interior walls */}
              <line x1="270" y1="110" x2="270" y2="500" stroke="#0f172a" strokeWidth="4" />
              <line x1="50" y1="500" x2="270" y2="500" stroke="#0f172a" strokeWidth="4" />
              <line x1="270" y1="520" x2="630" y2="520" stroke="#0f172a" strokeWidth="4" />
              <line x1="380" y1="520" x2="380" y2="630" stroke="#0f172a" strokeWidth="4" />
              <line x1="170" y1="520" x2="170" y2="630" stroke="#0f172a" strokeWidth="4" />
              <line x1="50" y1="200" x2="270" y2="200" stroke="#0f172a" strokeWidth="4" />

              {/* Door openings (gaps in walls) */}
              <rect x="265" y="450" width="10" height="30" fill="white" />
              <rect x="265" y="300" width="10" height="30" fill="white" />
              <rect x="320" y="515" width="30" height="10" fill="white" />
              <rect x="200" y="515" width="30" height="10" fill="white" />

              {/* Entrance arrow */}
              <polygon points="340,600 350,590 350,595 360,595 360,605 350,605 350,610" fill="#0f172a" />
          </svg>
        </div>
      </div>
      {/* No alternate selectors: selection is via the SVG above */}
    {/* Room details modal */}
    {selectedRoom && (
      <RoomDetailsModal
        room={selectedRoom}
        isOpen={detailsOpen}
        onClose={() => setDetailsOpen(false)}
      />
    )}
    {/* Lightbox overlay */}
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

export default FloorPlan