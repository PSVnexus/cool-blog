import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, X, Info } from 'lucide-react';

export default function Gallery() {
  const photos = [
    {
      id: 'p1',
      title: 'Misty Valleys of Gold',
      location: 'Cascade Ranges',
      src: '/photo_misty_mountains.jpg',
      exif: { lens: 'Sony FE 50mm f/1.8', aperture: 'f/2.8', iso: 'ISO 100', shutter: '1/250s' }
    },
    {
      id: 'p2',
      title: 'Galaxy Reflections',
      location: 'Glacier National Park',
      src: '/photo_starry_lake.jpg',
      exif: { lens: 'Sigma 14mm f/1.8 Art', aperture: 'f/1.8', iso: 'ISO 1600', shutter: '20s' }
    },
    {
      id: 'p3',
      title: 'The Sacred Redwood Forest',
      location: 'Redwood Sanctuary',
      src: '/photo_golden_forest.jpg',
      exif: { lens: 'Sony FE 35mm f/1.8', aperture: 'f/2.0', iso: 'ISO 200', shutter: '1/125s' }
    },
    {
      id: 'p4',
      title: 'Aurora Waves Over Peaks',
      location: 'Lofoten Islands, Norway',
      src: '/photo_aurora_peaks.jpg',
      exif: { lens: 'Sony FE 20mm f/1.8 G', aperture: 'f/1.8', iso: 'ISO 800', shutter: '8s' }
    }
  ];

  const [activePhoto, setActivePhoto] = useState(null);

  return (
    <section id="gallery">
      <div className="section-header">
        <div className="section-tag">
          <Camera size={14} style={{ color: 'var(--color-emerald)' }} />
          <span>EXPEDITION SHOTS</span>
        </div>
        <h2 className="section-title">Landscape Photography</h2>
      </div>

      <div className="photography-grid">
        {photos.map((photo, idx) => (
          <motion.div
            key={photo.id}
            className="photo-wrapper"
            onClick={() => setActivePhoto(photo)}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <img 
              src={photo.src} 
              alt={photo.title} 
              className="photo-img" 
            />
            
            <div className="photo-overlay">
              <h3 className="photo-title">{photo.title}</h3>
              <span className="photo-location">
                <MapPin size={12} />
                {photo.location}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
          >
            <motion.div
              className="lightbox-content"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                type="button" 
                className="lightbox-close-btn" 
                onClick={() => setActivePhoto(null)}
              >
                <X size={18} />
                <span>CLOSE [ESC]</span>
              </button>

              <div className="lightbox-image-container">
                <img 
                  src={activePhoto.src} 
                  alt={activePhoto.title} 
                  className="lightbox-img" 
                />
              </div>

              <div className="lightbox-details glass-panel" style={{ padding: '20px 40px', border: '1px solid var(--glass-border)', borderRadius: '12px', width: '100%', marginTop: '15px' }}>
                <h3 className="lightbox-title">{activePhoto.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--color-cyan)', fontSize: '0.85rem', marginBottom: '12px' }}>
                  <MapPin size={12} />
                  <span>{activePhoto.location}</span>
                </div>
                
                <div className="lightbox-exif" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Info size={12} style={{ color: 'var(--color-lavender)' }} />
                    <span>LENS: {activePhoto.exif.lens}</span>
                  </div>
                  <span>•</span>
                  <span>APERTURE: {activePhoto.exif.aperture}</span>
                  <span>•</span>
                  <span>ISO: {activePhoto.exif.iso}</span>
                  <span>•</span>
                  <span>SHUTTER: {activePhoto.exif.shutter}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
