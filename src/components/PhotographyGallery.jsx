import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, MapPin, Eye, X } from 'lucide-react';

const photos = [
  {
    id: 1,
    title: 'VALLEY WHISPERS',
    desc: 'Volumetric mist rolling over alpine pine groves during golden hour.',
    location: 'Yosemite, USA',
    coords: '37.8651° N, 119.5383° W',
    iso: 'ISO 100',
    aperture: 'f/8.0',
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'THE SLEEPING GIANT',
    desc: 'Soft dawn lighting enveloping symmetrical snow-capped volcanic ridges.',
    location: 'Shizuoka, Japan',
    coords: '35.3606° N, 138.7274° E',
    iso: 'ISO 200',
    aperture: 'f/5.6',
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'ETHER CURRENTS',
    desc: 'Active electromagnetic particles colliding over deep sub-zero glacial waters.',
    location: 'Tromsø, Norway',
    coords: '69.6492° N, 18.9553° E',
    iso: 'ISO 800',
    aperture: 'f/2.8',
    url: 'https://images.unsplash.com/photo-1483347756191-4a24db3c07d9?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'SILENT CHRONICLES',
    desc: 'Light rays fracturing through high-density redwood forest fog layers.',
    location: 'California, USA',
    coords: '41.2132° N, 124.0046° W',
    iso: 'ISO 100',
    aperture: 'f/4.0',
    url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    title: 'EMERALD SANCTUARY',
    desc: 'Reflective alpine basin matching the cyan-emerald gradient spectrum.',
    location: 'Banff, Canada',
    coords: '51.4968° N, 115.9281° W',
    iso: 'ISO 100',
    aperture: 'f/11.0',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    title: 'DUSK CHRONICLER',
    desc: 'Sunset gradient bleeding from crimson-peach to deep astronomical navy.',
    location: 'Santorini, Greece',
    coords: '36.4166° N, 25.4324° E',
    iso: 'ISO 400',
    aperture: 'f/6.3',
    url: 'https://images.unsplash.com/photo-1472214222541-d510753a4907?auto=format&fit=crop&w=800&q=80'
  }
];

export default function PhotographyGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="section" id="photography">
      <div className="section-title-wrap">
        <span className="section-subtitle">Chrono-Lens // Light Capture Log</span>
        <h2 className="section-title">Landscape Photography</h2>
      </div>

      <div className="masonry-gallery">
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            className="masonry-item"
            onClick={() => setSelectedPhoto(photo)}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              src={photo.url} 
              alt={photo.title} 
              className="masonry-img" 
              style={{ filter: 'blur(4px) grayscale(20%) contrast(110%)' }}
              onLoad={(e) => {
                e.target.style.filter = 'blur(0px) grayscale(20%) contrast(110%)';
              }}
            />

            {/* Hover HUD Info Overlay */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              background: 'linear-gradient(to top, rgba(5,5,18,0.95) 0%, rgba(5,5,18,0.7) 60%, transparent 100%)',
              padding: '1.5rem',
              transform: 'translateY(100%)',
              opacity: 0,
              transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
              pointerEvents: 'none'
            }}
            className="hover-overlay"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', color: '#ffffff', letterSpacing: '0.05em' }}>{photo.title}</h3>
                <span style={{ 
                  fontFamily: 'var(--font-mono)', 
                  fontSize: '0.65rem', 
                  color: 'var(--color-cyan)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.2rem'
                }}>
                  <Camera size={10} />
                  {photo.aperture}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                <MapPin size={10} />
                <span>{photo.location}</span>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginTop: '0.25rem', fontStyle: 'italic' }}>
                "{photo.desc}"
              </p>
            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
              .masonry-item:hover .hover-overlay {
                transform: translateY(0);
                opacity: 1;
              }
            `}} />
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Expanded View Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 9999,
              background: 'rgba(5,5,18,0.95)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              onClick={() => setSelectedPhoto(null)}
              style={{
                position: 'absolute',
                top: '2rem',
                right: '2rem',
                background: 'none',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer'
              }}
            >
              <X size={32} />
            </button>

            <motion.div
              style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                width: '100%',
                maxWidth: '1000px',
                height: 'auto',
                background: 'var(--bg-glass)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--border-glass)',
                borderRadius: '20px',
                overflow: 'hidden'
              }}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Photo Area */}
              <div style={{ background: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                  src={selectedPhoto.url} 
                  alt={selectedPhoto.title} 
                  style={{ width: '100%', height: 'auto', display: 'block', maxHeight: '75vh', objectFit: 'contain' }}
                />
              </div>

              {/* Data Panel */}
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '1px solid rgba(255,255,255,0.08)' }}>
                <div>
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-cyan)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.2em',
                    marginBottom: '0.5rem'
                  }}>
                    CHRONICLE CAPTURE
                  </div>
                  <h3 style={{ fontSize: '1.8rem', color: '#ffffff', marginBottom: '1rem' }}>{selectedPhoto.title}</h3>
                  
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {selectedPhoto.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={14} /> LOCATION</span>
                    <span style={{ fontWeight: 600 }}>{selectedPhoto.location}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>COORDINATES</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>{selectedPhoto.coords}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>ISO / SPEED</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>{selectedPhoto.iso}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                    <span style={{ color: 'var(--color-text-secondary)' }}>APERTURE</span>
                    <span style={{ fontFamily: 'var(--font-mono)' }}>{selectedPhoto.aperture}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
