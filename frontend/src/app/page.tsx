// Using client 
"use client";

// Importing the necessary modules 
import Image from 'next/image';
import "leaflet/dist/leaflet.css";
import 'leaflet-defaulticon-compatibility';
import React, { useState, useRef } from 'react';
import Navbar from '@/components/navbar/navbar';
import { Target } from 'lucide-react';
import { AudioStreamDisplay } from '@/components/landingPage/audioDisplay/fakeAudioDisplay';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';


// Creating the home landing page 
const LandingPage = () => {
  // Setting some necessary states 
  const [blob, setBlob] = useState<Blob>();
  const visualizerRef = useRef<HTMLCanvasElement>(null);

  // Rendering the jsx component 
  return (
    <div className="bg-[#0E1116] max-h-max w-full text-white">
      {/* Adding the navbar  */}
      <Navbar />

      {/* Adding the main div */}
      <main className="p-[60px] pt-[90px]">
        {/* Adding the first section */}
        <section className='flex gap-2 justify-between space-x-1'>
          {/* Left div */}
          <div className='w-[50%]'>
            <div className="flex items-center justify-start bg-[#02344a] border-[#287da4] border-[2px] p-[2px] pl-[15px] pr-[15px] border-r-[3px] rounded-[3px] w-fit mb-[15px]">
              <span className="bg-[#38bdf89c] h-[10px] w-[10px] mr-[7px] rounded-[5px]"> </span>
              <h3 className="text-[13px] text-[#aed1e9]"> OFFLINE-CAPABLE SIGINT & THREAT INTELLIGENCE </h3>
            </div>
            <div className="mb-[15px]">
              <h1 className='font-extrabold text-[#bac3cd] text-[44px]'> Turn Raw Radio <br />
                Intercepts Into Actionable Geospatial Intelligence.
              </h1>
            </div>
            <div className="mb-3.5">
              <p className="text-[#858d97] text-[15px]"> Capture VHF/UHF voice feeds, transcribe low-resource regional dialects including Hausa,
                Fulfulde, Nigerian Pidgin, and Arabic, decode coded street slang with local LLMs, and plot live threat zones on on unified command map.
              </p>
            </div>
            {/* Adding the open command dashboard and explore system architecture div */}
            <div className="flex items-center justify-start mb-[25px] gap-[15px]">
              {/* Primary CTA Button */}
              <button className="flex justify-start items-center bg-[#38bdf8] p-3 px-4 rounded-[5px] text-black font-medium cursor-pointer transition-all duration-200 ease-out hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-95">
                <Target />
                <span className="ml-[7px]"> Open Command Dashboard </span>
              </button>

              {/* Secondary Button */}
              <button className="bg-[#161b21] p-3 px-[16px] text-white rounded-[5px] font-medium border border-[#292f3a] cursor-pointer transition-all duration-200 ease-out hover:bg-[#1f262e] hover:border-[#38bdf8]/60 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-95">
                Explore System Architecture
              </button>
            </div>
            {/* Adding the horizontal line */}
            <div className="mb-[20px]">
              <hr className="text-[#252a34] w-[93%]" />
            </div>
            {/* Adding the statistics data */}
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold text-[#38bdf8]"> 4 + </h2>
                <p className="text-[#858d97] text-[15px]"> Regional Dialects </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[#aeaeae]"> 100% </h2>
                <p className="text-[#858d97] text-[15px]"> Air-Gapped Local Option </p>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[#f59e0e]"> &lt; 3s </h2>
                <p className="text-[#858d97] text-[15px]"> Intercept-to-Map Latency </p>
              </div>
            </div>
          </div>

          {/* Right div */}
          <div className="border-[#20272f] w-[50%] border-[1px] rounded-[9px]">
            <div className="flex items-end justify-between bg-[#0f1318] p-[10px] border border-[#232932] text-[13px] text-[#6f7b8d]">
              <div className="flex justify-end items-center">
                <span className="bg-[#38bdf89c] h-[10px] w-[10px] mr-[7px] rounded-[5px]"> </span>
                <h3> LIVE COMPOSITE . BANDIT MAP + AUDIO FEEDS </h3>
              </div>
              <div>
                <span> 148. 625 MHz </span>
              </div>
            </div>
            {/* Adding the map div */}
            <div
              className='mb-[10px]'
              style={{ position: 'relative', height: '400px', width: '100%' }}>
              {/* 2. Floating overlay div with zIndex >= 1000 */}
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  zIndex: 1000,
                  backgroundColor: '#161b21',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                  height: "34px",
                  width: "46%"
                }}
              >
                <div className="flex items-center">
                  <span className="w-[10px] h-[10px] rounded-2xl bg-[red] mr-[8px]"> </span>
                  <p style={{ margin: 0, fontWeight: 'bold', fontSize: '14px' }}>
                    SEC-04 - BIRNIN GWARI PERIMETER
                  </p>
                </div>

              </div>
              <MapContainer
                center={[12.0022, 8.5920]}
                zoom={13}
                scrollWheelZoom={true}
                style={{ height: "400px", width: "100%" }}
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
            {/* Adding the audio display div */}
            <div>
              <div className="flex items-center justify-between px-[20px]">
                <div>
                  <h3 className="text-[#38b8f1] text-[13px]"> CH-04 . CARRIER LOCK (-42 dBm)</h3>
                </div>
                <div>
                  <h3 className="text-[13px]"> ASR CONFIDENCE: 97.4% </h3>
                </div>
              </div>
              <div className="p-5 px-[35px]">
                <AudioStreamDisplay />
              </div>
              <div className='px-[20px] mb-[10px]'>
                <div className="flex justify-between items-center text-[13px] border p-2.5 rounded-[5px] border-[#2a323c]">
                  <p>
                    <span className="text-[#fa2e36]"> DECODED: </span>
                    <span> "Armed operatives arrived at Birnin Gwari forest perimeter " </span>
                  </p>
                  <p className="text-[#319fd0]">
                    2.4s
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

    </div>
  )
}

// Exporting the landing page 
export default LandingPage; 