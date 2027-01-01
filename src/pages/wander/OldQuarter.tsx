import { useEffect, useState } from 'react'
import { OLD_QUARTER_NAME_ZOOM, oldQuarterInView } from '../../lib/districts'
import { makeLabel } from './mapLabel'
import styles from './TripMap.module.css'

/**
 * Hà Nội's Old Quarter on every map (trips, Foodie Finds, Spot List): a solid
 * #7A0C2E outline (a lighter red on dark maps), a 12% tint and a name pill,
 * drawn whenever it's in view, no chip. The street lines come from OpenStreetMap, whose licence asks for the
 * credit; it shows only while the outline does.
 */
export default function OldQuarter({ map, dark }: { map: google.maps.Map | null; dark: boolean }) {
  const [inView, setInView] = useState(false)
  const [named, setNamed] = useState(false)

  useEffect(() => {
    if (!map) return
    const check = () => {
      const b = map.getBounds()
      if (!b) return
      const ne = b.getNorthEast()
      const sw = b.getSouthWest()
      const zoom = map.getZoom() ?? 0
      setInView(oldQuarterInView({ north: ne.lat(), south: sw.lat(), east: ne.lng(), west: sw.lng() }, zoom))
      setNamed(zoom >= OLD_QUARTER_NAME_ZOOM)
    }
    const l = map.addListener('idle', check)
    check()
    return () => l.remove()
  }, [map])

  useEffect(() => {
    if (!map || !inView) return
    const layer = new google.maps.Data({ map })
    layer.setStyle({ fillColor: '#7A0C2E', fillOpacity: 0.12, strokeColor: dark ? '#E0716A' : '#7A0C2E', strokeOpacity: 1, strokeWeight: 2.5, clickable: false })
    layer.loadGeoJson(`${import.meta.env.BASE_URL}hanoi-old-quarter.geojson`)
    return () => layer.setMap(null)
  }, [map, inView, dark])

  useEffect(() => {
    if (!map || !inView || !named) return
    const label = makeLabel('OLD QUARTER', { lat: 21.0356, lng: 105.8503 })
    label.setMap(map)
    return () => label.setMap(null)
  }, [map, inView, named])

  if (!map || !inView) return null
  return (
    <a className={`${styles.osmCredit} ${dark ? styles.osmCreditDark : ''}`} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
      © OpenStreetMap contributors
    </a>
  )
}
