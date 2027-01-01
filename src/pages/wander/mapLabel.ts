import styles from './TripMap.module.css'

/** A dark-red name pill on the map (HCMC districts, the Old Quarter). */
export function makeLabel(text: string, at: google.maps.LatLngLiteral): google.maps.OverlayView {
  class Label extends google.maps.OverlayView {
    private el: HTMLDivElement | null = null
    onAdd() {
      this.el = document.createElement('div')
      this.el.className = styles.districtPill
      this.el.textContent = text
      this.getPanes()?.overlayLayer.appendChild(this.el)
    }
    draw() {
      const p = this.getProjection()?.fromLatLngToDivPixel(new google.maps.LatLng(at))
      if (p && this.el) {
        this.el.style.left = `${p.x}px`
        this.el.style.top = `${p.y}px`
      }
    }
    onRemove() {
      this.el?.remove()
      this.el = null
    }
  }
  return new Label()
}
