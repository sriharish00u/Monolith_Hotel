import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Navigation } from 'lucide-react';
import { useSoundEngine } from '../../hooks/useSoundEngine';

// Custom dark/light minimalist marker pin icon
const customIcon = L.divIcon({
  className: 'custom-map-pin',
  html: `<div style="
    width: 28px;
    height: 28px;
    background: #0A0A0A;
    border: 2px solid #F5F3EF;
    border-radius: 50%;
    box-shadow: 0 0 15px rgba(0,0,0,0.6);
    display: flex;
    align-items: center;
    justify-content: center;
  ">
    <div style="width: 10px; height: 10px; background: #F5F3EF; border-radius: 50%;"></div>
  </div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

function ChangeView({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13);
  }, [center, map]);
  return null;
}

export const InteractiveMap: React.FC = () => {
  const { playHoverSound, playClickSound } = useSoundEngine();

  // Coimbatore Ukkadam Default Coordinates
  const UKKADAM_COIMBATORE: [number, number] = [10.9934, 76.9602];

  const [coords, setCoords] = useState<[number, number]>(UKKADAM_COIMBATORE);
  const [locationName, setLocationName] = useState<string>('COIMBATORE UKKADAM (DEFAULT)');

  // Map layer mode state: 'dark' | 'normal' | 'satellite'
  const [mapMode, setMapMode] = useState<'dark' | 'normal' | 'satellite'>('dark');

  const tileUrls = {
    dark: {
      url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      attribution: '&copy; <a href="https://carto.com/">CARTO</a> & OpenStreetMap'
    },
    normal: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
    }
  };

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          setCoords([userLat, userLng]);
          setLocationName(`LIVE GPS (${userLat.toFixed(4)}° N, ${userLng.toFixed(4)}° E)`);
        },
        (error) => {
          console.log("Geolocation error fallback to Ukkadam Coimbatore", error);
          setCoords(UKKADAM_COIMBATORE);
          setLocationName('COIMBATORE, UKKADAM · TAMIL NADU');
        },
        { timeout: 8000 }
      );
    } else {
      setCoords(UKKADAM_COIMBATORE);
      setLocationName('COIMBATORE, UKKADAM · TAMIL NADU');
    }
  }, []);

  const handleRecenterUkkadam = () => {
    playClickSound();
    setCoords(UKKADAM_COIMBATORE);
    setLocationName('COIMBATORE, UKKADAM · TAMIL NADU');
  };

  return (
    <div className="relative border border-neutral-300 overflow-hidden bg-[#0A0A0A] text-[#F5F3EF]">
      {/* Map Control Header Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 bg-[#0A0A0A] border-b border-neutral-800 font-body text-xs tracking-widest uppercase gap-3">
        <div className="flex items-center space-x-2">
          <MapPin size={16} className="text-neutral-400" />
          <span className="font-semibold">{locationName}</span>
        </div>

        {/* Mode Toggle Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-neutral-900 border border-neutral-800 p-1 text-[10px]">
            <button
              onClick={() => {
                playClickSound();
                setMapMode('dark');
              }}
              onMouseEnter={playHoverSound}
              className={`px-3 py-1 transition-colors uppercase font-medium ${
                mapMode === 'dark' ? 'bg-[#F5F3EF] text-[#0A0A0A]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              DARK
            </button>
            <button
              onClick={() => {
                playClickSound();
                setMapMode('normal');
              }}
              onMouseEnter={playHoverSound}
              className={`px-3 py-1 transition-colors uppercase font-medium ${
                mapMode === 'normal' ? 'bg-[#F5F3EF] text-[#0A0A0A]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              STREET (NORMAL)
            </button>
            <button
              onClick={() => {
                playClickSound();
                setMapMode('satellite');
              }}
              onMouseEnter={playHoverSound}
              className={`px-3 py-1 transition-colors uppercase font-medium ${
                mapMode === 'satellite' ? 'bg-[#F5F3EF] text-[#0A0A0A]' : 'text-neutral-400 hover:text-white'
              }`}
            >
              SATELLITE
            </button>
          </div>

          <button
            onClick={handleRecenterUkkadam}
            onMouseEnter={playHoverSound}
            className="flex items-center space-x-1 border border-neutral-700 px-3 py-1.5 text-[10px] text-neutral-300 hover:text-white hover:border-white transition-colors"
          >
            <Navigation size={12} />
            <span>UKKADAM</span>
          </button>
        </div>
      </div>

      {/* Leaflet Map Display */}
      <div className="h-[400px] w-full relative z-0">
        <MapContainer
          center={coords}
          zoom={13}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%', backgroundColor: '#0A0A0A' }}
        >
          <ChangeView center={coords} />
          <TileLayer
            key={mapMode}
            attribution={tileUrls[mapMode].attribution}
            url={tileUrls[mapMode].url}
          />
          <Marker position={coords} icon={customIcon}>
            <Popup className="custom-popup">
              <div className="p-2 text-[#0A0A0A] font-body text-xs">
                <span className="font-display text-lg uppercase block font-semibold">MONOLITH HOTEL</span>
                <span className="text-[10px] text-neutral-600 block uppercase">
                  {coords[0].toFixed(4)}° N, {coords[1].toFixed(4)}° E
                </span>
                <p className="mt-1 text-[11px]">UKKADAM, COIMBATORE · TAMIL NADU</p>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="p-3 bg-[#0A0A0A] border-t border-neutral-800 text-[10px] text-neutral-400 font-mono flex items-center justify-between">
        <span>CURRENT VIEW: {mapMode.toUpperCase()} MODE</span>
        <span>COIMBATORE UKKADAM REGION</span>
      </div>
    </div>
  );
};
