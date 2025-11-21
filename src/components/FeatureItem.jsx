import React from 'react'
import { CheckCircle2 } from 'lucide-react'

const FeatureItem = ({ label }) => {
  return (
    <div className="feature-chip flex items-center gap-3 p-3 rounded-xl bg-neutral-900/80 border border-white/10 text-white">
      <CheckCircle2 className="icon w-5 h-5 text-white/70" />
      <span className="text-sm md:text-base font-medium">{label}</span>
    </div>
  )
}

export default FeatureItem
