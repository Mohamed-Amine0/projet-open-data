"use client";

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import { Locate } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default icons in Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icon for hotspots
const hotspotIcon = L.divIcon({
  className: 'hotspot-icon',
  html: `<div style="background-color: rgba(239, 68, 68, 0.6); width: 20px; height: 20px; border-radius: 50%; border: 2px solid #ef4444; box-shadow: 0 0 10px rgba(239, 68, 68, 0.8);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

// Composant pour le bouton de recentrage
function RecenterControl() {
  const map = useMap();
  
  const handleRecenter = () => {
    // Animation fluide pour revenir sur Brooklyn/Queens
    map.flyTo([40.6650, -73.9500], 11, {
      duration: 1.5,
      easeLinearity: 0.25
    });
  };

  return (
    <button 
      onClick={handleRecenter}
      style={{
        position: 'absolute',
        bottom: '30px',
        right: '30px',
        zIndex: 1000,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        border: '1px solid rgba(0,0,0,0.08)',
        borderRadius: '12px',
        padding: '12px',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backdropFilter: 'blur(8px)',
        transition: 'transform 0.2s ease, background-color 0.2s ease'
      }}
      title="Recentrer sur New York"
      onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.backgroundColor = '#fff'; }}
      onMouseOut={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'; }}
    >
      <Locate size={22} color="#0f172a" />
    </button>
  );
}

export default function MapComponent({ crimes, hotspots }) {
  return (
    <MapContainer 
      center={[40.6650, -73.9500]} 
      zoom={11} 
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      
      {/* Bouton ajouté ici */}
      <RecenterControl />

      {/* Crimes */}
      {crimes && crimes.map((crime) => (
        <CircleMarker
          key={`crime-${crime.id}`}
          center={[crime.latitude, crime.longitude]}
          radius={5}
          pathOptions={{ 
            fillColor: '#3b82f6', 
            color: '#1d4ed8', 
            weight: 1, 
            fillOpacity: 0.6 
          }}
        >
          <Popup>
            <div style={{ padding: '4px' }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 600 }}>{crime.type}</h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Date: {crime.date}</p>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Gravité: {crime.level}</p>
            </div>
          </Popup>
        </CircleMarker>
      ))}

      {/* Hotspots */}
      {hotspots && hotspots.map((hotspot, idx) => (
        <Marker
          key={`hotspot-${idx}`}
          position={[hotspot.latitude, hotspot.longitude]}
          icon={hotspotIcon}
        >
          <Popup>
            <div style={{ padding: '4px' }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 600, color: '#ef4444' }}>Zone à risque (Hotspot)</h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>Basé sur l'algorithme K-Means</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
