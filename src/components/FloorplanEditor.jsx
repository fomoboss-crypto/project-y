import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Annotorious } from '@recogito/annotorious'
import '@recogito/annotorious/dist/annotorious.min.css'

const FloorplanEditor = () => {
  const imgRef = useRef(null)
  const annoRef = useRef(null)
  const [annotations, setAnnotations] = useState([])
  const api = (path) => {
    try {
      const proto = window.location.protocol.startsWith('https') ? 'https' : 'http'
      const host = window.location.hostname
      return `${proto}://${host}:4000${path}`
    } catch {
      return `http://localhost:4000${path}`
    }
  }

  const labelFormatter = (annotation, shape) => {
    try {
      const group = shape.closest ? shape.closest('.a9s-annotation') : shape.parentNode
      if (!group) return
      const prev = group.querySelector('foreignObject.a9s-label-fo')
      if (prev) prev.remove()

      const inner = group.querySelector('.a9s-inner') || shape
      const bbox = inner.getBBox()

      const bodies = Array.isArray(annotation?.body) ? annotation.body : (annotation?.body ? [annotation.body] : [])
      const tag = bodies.find(b => b?.purpose === 'tagging' && b?.value)?.value || bodies.find(b => b?.value)?.value || ''
      const comment = bodies.find(b => b?.purpose === 'commenting' && b?.value)?.value || ''
      const label = [tag, comment].filter(Boolean)
      if (!label.length) return

      const svgNS = 'http://www.w3.org/2000/svg'
      const xhtmlNS = 'http://www.w3.org/1999/xhtml'
      const fo = document.createElementNS(svgNS, 'foreignObject')
      fo.setAttribute('class', 'a9s-label-fo')
      fo.setAttribute('x', String(bbox.x))
      fo.setAttribute('y', String(bbox.y))
      fo.setAttribute('width', String(bbox.width))
      fo.setAttribute('height', String(bbox.height))

      const div = document.createElementNS(xhtmlNS, 'div')
      div.setAttribute('style', 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;text-align:center;font-size:12px;color:#0f172a;pointer-events:none;')
      const line1 = document.createElementNS(xhtmlNS, 'div')
      line1.textContent = label[0]
      div.appendChild(line1)
      if (label[1]) {
        const line2 = document.createElementNS(xhtmlNS, 'div')
        line2.textContent = label[1]
        div.appendChild(line2)
      }

      fo.appendChild(div)
      group.appendChild(fo)
    } catch (e) { /* ignore */ }
  }

  const renderLabels = useCallback(() => {
    try {
      const anno = annoRef.current
      const img = imgRef.current
      if (!anno || !img) return
      const all = anno.getAnnotations()
      const layer = img.parentElement ? img.parentElement.querySelector('svg.a9s-annotationlayer') : null
      const groups = (layer || document).querySelectorAll('g.a9s-annotation')
      groups.forEach(g => {
        const id = g.getAttribute('data-id')
        const ann = all.find(a => a.id === id)
        if (ann) labelFormatter(ann, g)
      })
    } catch (e) { /* ignore */ }
  }, [])

  useEffect(() => {
    if (!imgRef.current) return
    const anno = new Annotorious({
      image: imgRef.current,
      widgets: ['TAG', 'COMMENT'],
      formatters: [labelFormatter]
    })
    annoRef.current = anno

    const sync = () => { setAnnotations(anno.getAnnotations()); requestAnimationFrame(renderLabels) }
    anno.on('createAnnotation', sync)
    anno.on('updateAnnotation', sync)
    anno.on('deleteAnnotation', sync)
    anno.on('cancelSelected', () => { requestAnimationFrame(renderLabels) })
    anno.on('selectAnnotation', () => { requestAnimationFrame(renderLabels) })

    ;(async () => {
      try {
        const res = await fetch(api('/api/annotations'))
        if (res.ok) {
          const arr = await res.json()
          const list = Array.isArray(arr) ? arr : []
          const imgSrc = imgRef.current?.src || ''
          const normalized = list
            .filter(a => a && a.target && a.target.selector)
            .map(a => ({
              ...a,
              target: {
                ...a.target,
                source: imgSrc || a.target.source
              }
            }))

          const img = imgRef.current
          const apply = () => {
            normalized.forEach(a => anno.addAnnotation(a))
            setAnnotations(anno.getAnnotations())
            requestAnimationFrame(renderLabels)
          }
          if (img && img.complete) apply()
          else if (img) img.addEventListener('load', apply, { once: true })
          return
        }
      } catch (e) { void e }
      })()

    return () => anno.destroy()
  }, [renderLabels])

  

  const handleClear = () => {
    const anno = annoRef.current
    if (!anno) return
    // Reset editor to default starter annotations
    for (const a of anno.getAnnotations()) anno.removeAnnotation(a)
    setAnnotations([])
    try {
      fetch(api('/api/annotations/clear'), { method: 'POST' })
    } catch (e) { void e }
  }

  const handleSave = async () => {
    try {
      // Persist to backend
      const res = await fetch(api('/api/annotations'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(annotations)
      })
      if (!res.ok) throw new Error('Server save failed')
      alert('Saved to JSON on server. Hotspots will persist across reloads.')
    } catch (err) {
      alert('Saving failed. Check server and try again.')
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-display font-bold text-brand mb-4">Floorplan Hotspot Editor</h1>
      <p className="text-gray-700 mb-4">
        Draw rectangles or polygons on the floorplan. Add a tag (room name) in the popup. Click Save to persist and use these hotspots in the annotated section.
      </p>

      <div className="flex items-center gap-3 mb-4">
        <button className="btn btn-primary" onClick={handleSave}>Save</button>
        <button className="btn btn-secondary" onClick={handleClear}>Clear</button>
      </div>

      <div className="border rounded-lg overflow-hidden shadow bg-white">
        <img
          ref={imgRef}
          src={(() => { try { return new URL('/assets/ps.jpg', document.baseURI).href } catch { return '/assets/ps.jpg' } })()}
          alt="Floorplan"
          className="w-full h-auto"
        />
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Current annotations ({annotations.length})</h2>
        <pre className="text-sm bg-gray-50 border rounded p-3 overflow-auto max-h-64">
{JSON.stringify(annotations, null, 2)}
        </pre>
      </div>
    </div>
  )
}

export default FloorplanEditor