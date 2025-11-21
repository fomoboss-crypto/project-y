import React from 'react'
import { Home, Ruler, Calendar, MapPin } from 'lucide-react'

const SummaryRow = ({ house }) => {
  const specs = house?.specifications || {}
  return (
    <section style={{ marginTop: '-100px', 'position': 'relative', 'marginBottom': '20px' }}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Dark grey, modern summary bar */}
        <div className="summary-bar rounded-2xl bg-neutral-900/95 border border-white/10 shadow-xl p-5 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5 text-white/70" />
              <div className="leading-tight">
                <div className="value text-base md:text-lg font-semibold text-white">{house?.price || ''}</div>
                <div className="label text-xs md:text-sm text-white/60">Vraagprijs</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Ruler className="w-5 h-5 text-white/70" />
              <div className="leading-tight">
                <div className="value text-base md:text-lg font-semibold text-white">{specs.size || house?.totalArea || ''}</div>
                <div className="label text-xs md:text-sm text-white/60">Woonoppervlakte</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-white/70" />
              <div className="leading-tight">
                <div className="value text-base md:text-lg font-semibold text-white">{specs.yearBuilt || ''}</div>
                <div className="label text-xs md:text-sm text-white/60">Bouwjaar</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Home className="w-5 h-5 text-white/70" />
              <div className="leading-tight">
                <div className="value text-base md:text-lg font-semibold text-white">{specs.architecture || ''}</div>
                <div className="label text-xs md:text-sm text-white/60">Architectuur</div>
              </div>
            </div>
          </div>

          {house?.address && (
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-white/70" />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(house.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
              >
                {house.address}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default SummaryRow
