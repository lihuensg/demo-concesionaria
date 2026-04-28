import React, { useMemo, useState } from 'react'
import { getVehicleGalleryImages } from '../../utils/vehicle'

export default function VehicleGallery({ vehicle }) {
  const images = useMemo(() => getVehicleGalleryImages(vehicle), [vehicle])
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="detail-gallery">
      <div className="gallery-main">
        <img src={images[activeIndex]} alt={`${vehicle.brand} ${vehicle.model}`} />
      </div>

      <div className="gallery-thumbs">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            className={`gallery-thumb ${activeIndex === index ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
          >
            <img src={image} alt={`${vehicle.brand} ${vehicle.model} miniatura ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  )
}
