// Using client 
"use client"; 

// Importing the necessary modules 
import "leaflet/dist/leaflet.css";
import 'leaflet-defaulticon-compatibility';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';

// Creating the map div 
const DisplayMap = () => {
    return (
        <div className='relative isolate z-0 mb-[10px] h-[300px] sm:h-[400px] w-full'>
            {/* 2. Floating overlay div with zIndex >= 1000 */}
            <div
                className="absolute top-3 right-3 z-[500] bg-[#161b21] px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-[8px] shadow-[0_2px_6px_rgba(0,0,0,0.4)] max-w-[calc(100%-64px)]"
            >
                <div className="flex items-center">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 shrink-0 rounded-full bg-[red] mr-2"> </span>
                    <p className="m-0 font-bold text-[11px] sm:text-[13px] xl:text-[14px] truncate">
                        SEC-04 - BIRNIN GWARI PERIMETER
                    </p>
                </div>

            </div>
            <MapContainer
                center={[12.0022, 8.5920]}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[12.0022, 8.5920]}>
                    <Popup> Bandits Location </Popup>
                </Marker>
            </MapContainer>
        </div>
    )
}

// Exporting the map 
export default DisplayMap; 