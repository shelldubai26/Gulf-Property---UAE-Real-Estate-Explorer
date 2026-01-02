
import React, { useEffect, useRef } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { Project, Emirate } from '../types';

// Fix for default marker icon
import 'leaflet/dist/leaflet.css';

const customMarkerIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/2776/2776067.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

interface MapProps {
  projects: Project[];
  onProjectSelect: (project: Project) => void;
  selectedEmirate: Emirate | 'All';
}

const ChangeView = ({ center, zoom }: { center: [number, number], zoom: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
};

const MapContainer: React.FC<MapProps> = ({ projects, onProjectSelect, selectedEmirate }) => {
  const getEmirateCenter = (emirate: Emirate | 'All'): [number, number] => {
    switch (emirate) {
      case Emirate.DUBAI: return [25.1028, 55.1581];
      case Emirate.ABU_DHABI: return [24.4539, 54.3773];
      case Emirate.RAK: return [25.6741, 55.9804];
      default: return [25.1028, 55.1581];
    }
  };

  const getZoom = (emirate: Emirate | 'All'): number => {
    return emirate === 'All' ? 10 : 12;
  };

  const filteredProjects = selectedEmirate === 'All' 
    ? projects 
    : projects.filter(p => p.emirate === selectedEmirate);

  return (
    <div className="h-full w-full relative">
      <LeafletMap
        center={getEmirateCenter(selectedEmirate)}
        zoom={getZoom(selectedEmirate)}
        scrollWheelZoom={true}
        className="z-10"
        zoomControl={false}
      >
        <ZoomControl position="bottomright" />
        <ChangeView center={getEmirateCenter(selectedEmirate)} zoom={getZoom(selectedEmirate)} />
        
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {filteredProjects.map(project => (
          <Marker 
            key={project.id} 
            position={[project.lat, project.lng]}
            icon={customMarkerIcon}
            eventHandlers={{
              click: () => onProjectSelect(project)
            }}
          >
            <Popup className="custom-popup">
              <div className="p-2">
                <h3 className="font-bold text-slate-900">{project.name}</h3>
                <p className="text-xs text-slate-500 mb-2">{project.developer}</p>
                <div className="text-indigo-600 font-bold text-sm">
                  From AED {project.startingPrice.toLocaleString()}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </LeafletMap>

      {filteredProjects.length === 0 && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur shadow-xl p-6 rounded-2xl z-[1000] text-center border border-slate-100">
          <div className="text-slate-400 mb-2">🏙️</div>
          <h3 className="text-lg font-bold text-slate-800">No projects available yet</h3>
          <p className="text-sm text-slate-500">We are currently updating our listings for {selectedEmirate}.</p>
        </div>
      )}
    </div>
  );
};

export default MapContainer;
