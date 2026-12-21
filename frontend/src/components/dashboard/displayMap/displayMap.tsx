"use client";

// Importing the necessary modules 
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

// Creating the display map 
const DisplayMap = () => {
  return (
    <div className="relative isolate z-0 h-full w-full min-h-[300px] rounded-2xl bg-[#0b1120]">
      <style jsx global>{`
        .dark-earth-map .leaflet-tile-pane {
          filter: invert(1) hue-rotate(180deg) brightness(0.82) contrast(1.05);
        }
      `}</style>
      <MapContainer
        center={[12.0022, 8.592]}
        zoom={13}
        scrollWheelZoom={true}
        className="dark-earth-map h-full w-full rounded-2xl"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[12.0022, 8.592]}>
          <Popup>Bandits Location</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

// Exporting the display map 
export default DisplayMap;