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
import UnifiedFieldAndSignalsIntelligence from '@/components/landingPage/unifiedFieldDisplay/unifiedFieldDisplay';


// Creating the home landing page 
const LandingPage = () => {
  // Setting some necessary states 
  const [blob, setBlob] = useState<Blob>();
  const visualizerRef = useRef<HTMLCanvasElement>(null);

  // Rendering the jsx component 
  return (
    <div className="bg-[#0E1116] min-h-screen w-full text-white overflow-x-clip">
      {/* Adding the navbar  */}
      <header className="sticky top-0 left-0 right-0 z-[1050] w-full">
        <Navbar />
      </header>

      {/* Adding the main div */}
      <main className="relative z-0 p-4 sm:p-8 lg:p-[60px] pt-6 sm:pt-12 lg:pt-[90px] max-w-[1440px] mx-auto">
        {/* Adding the first section */}
        <section className='flex flex-col lg:flex-row gap-8 lg:gap-6 justify-between mb-16 lg:mb-[120px]'>
          {/* Left div */}
          <div className='w-full lg:w-[50%]'>
            <div className="flex items-center justify-start bg-[#02344a] border-[#287da4] border-[2px] py-1 px-3 sm:px-[15px] border-r-[3px] rounded-[3px] w-fit max-w-full mb-[15px]">
              <span className="bg-[#38bdf89c] h-[10px] w-[10px] shrink-0 mr-[7px] rounded-[5px]"> </span>
              <h3 className="text-[11px] sm:text-[13px] text-[#aed1e9] leading-tight"> OFFLINE-CAPABLE SIGINT & THREAT INTELLIGENCE </h3>
            </div>
            <div className="mb-[15px]">
              <h1 className='font-extrabold text-[#bac3cd] text-3xl sm:text-4xl xl:text-[44px] leading-tight'> Turn Raw Radio <br className="hidden sm:inline" />
                Intercepts Into Actionable Geospatial Intelligence.
              </h1>
            </div>
            <div className="mb-5 sm:mb-3.5">
              <p className="text-[#858d97] text-sm sm:text-[15px] leading-relaxed"> Capture VHF/UHF voice feeds, transcribe low-resource regional dialects including Hausa,
                Fulfulde, Nigerian Pidgin, and Arabic, decode coded street slang with local LLMs, and plot live threat zones on unified command map.
              </p>
            </div>
            {/* Adding the open command dashboard and explore system architecture div */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start mb-[25px] gap-3 sm:gap-[15px]">
              {/* Primary CTA Button */}
              <button className="flex justify-center sm:justify-start items-center bg-[#38bdf8] p-3 px-4 rounded-[5px] text-black font-medium cursor-pointer transition-all duration-200 ease-out hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-95">
                <Target className="shrink-0" />
                <span className="ml-[7px]"> Open Command Dashboard </span>
              </button>

              {/* Secondary Button */}
              <button className="bg-[#161b21] p-3 px-[16px] text-white rounded-[5px] font-medium border border-[#292f3a] cursor-pointer transition-all duration-200 ease-out hover:bg-[#1f262e] hover:border-[#38bdf8]/60 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-95 text-center">
                Explore System Architecture
              </button>
            </div>
            {/* Adding the horizontal line */}
            <div className="mb-[20px]">
              <hr className="border-[#252a34] w-full lg:w-[93%]" />
            </div>
            {/* Adding the statistics data */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 items-start sm:items-end">
              <div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#38bdf8]"> 4 + </h2>
                <p className="text-[#858d97] text-xs sm:text-[15px]"> Regional Dialects </p>
              </div>
              <div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#aeaeae]"> 100% </h2>
                <p className="text-[#858d97] text-xs sm:text-[15px]"> Air-Gapped Local Option </p>
              </div>
              <div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#f59e0e]"> &lt; 3s </h2>
                <p className="text-[#858d97] text-xs sm:text-[15px]"> Intercept-to-Map Latency </p>
              </div>
            </div>
          </div>

          {/* Right div */}
          <div className="border-[#20272f] w-full lg:w-[50%] border-[1px] rounded-[9px] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0f1318] p-[10px] border-b border-[#232932] text-xs sm:text-[13px] text-[#6f7b8d]">
              <div className="flex items-center">
                <span className="bg-[#38bdf89c] h-[10px] w-[10px] shrink-0 mr-[7px] rounded-[5px]"> </span>
                <h3 className="leading-tight"> LIVE COMPOSITE . BANDIT MAP + AUDIO FEEDS </h3>
              </div>
              <div className="shrink-0">
                <span> 148. 625 MHz </span>
              </div>
            </div>
            {/* Adding the map div */}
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
            {/* Adding the audio display div */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1 px-4 sm:px-[20px]">
                <div>
                  <h3 className="text-[#38b8f1] text-xs sm:text-[13px]"> CH-04 . CARRIER LOCK (-42 dBm)</h3>
                </div>
                <div>
                  <h3 className="text-xs sm:text-[13px]"> ASR CONFIDENCE: 97.4% </h3>
                </div>
              </div>
              <div className="p-3 sm:p-5 px-4 sm:px-[35px]">
                <AudioStreamDisplay />
              </div>
              <div className='px-4 sm:px-[20px] mb-[10px]'>
                <div className="flex justify-between items-start sm:items-center gap-2 text-xs sm:text-[13px] border p-2.5 rounded-[5px] border-[#2a323c]">
                  <p>
                    <span className="text-[#fa2e36]"> DECODED: </span>
                    <span> "Armed operatives arrived at Birnin Gwari forest perimeter " </span>
                  </p>
                  <p className="text-[#319fd0] shrink-0">
                    2.4s
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Adding the core Capabilities main section  */}
        <section> 
          {/* Core Capabilities section  */}
          <section className="mb-[25px]"> 
            <div> 
              <h3 className="text-[#38bdf8] font-bold text-sm sm:text-[16px]"> CORE CAPABILITIES </h3>
            </div>
            <div> 
              <h1 className="text-2xl sm:text-[32px] font-semibold leading-tight my-1"> Unified Field & Signals Intelligence </h1>
            </div>
            <div> 
              <p className="text-[#858d97] text-sm sm:text-[15px] max-w-3xl"> Every component is engineering to bridge raw RF spectrum monitoring with automated dialect transcription and real-time geospatial command. 
              </p>
            </div>
          </section>

          {/* Core Capabilities modal dispaly boxes */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[15px]"> 
            {/* Live Geospital Threat mapping */}
            <UnifiedFieldAndSignalsIntelligence 
              value="red"
              signalsStatus='GEO-FUSION'
              signalsHeading='Live Geospatial Threat Mapping'
              signalsTextMessage='Semi-transparent polygonal threat zones (High, Medium, low), movement vectors, sectors alerts, and automated location pinning extracted directly from voice chatter.'
              signalsProperties='3 ACTIVE ZONES'
              signalsPropValues='1:25,000 GRID'

            /> 
            <UnifiedFieldAndSignalsIntelligence 
              value="blue"
              signalsStatus='RF SPECTRUM'
              signalsHeading='Multi-Channel RF & Audio Monitoring'
              signalsTextMessage='Real-time spectrum analyzer (dBm vs. kHz), multi-band waveform visualizers, automated voice activity detection (VAD), and static filtering.'
              signalsProperties='142-174 MHz'
              signalsPropValues='VAD + SQUELCH'

            /> 
            <UnifiedFieldAndSignalsIntelligence 
              value="yellow"
              signalsStatus='GEO-FUSION'
              signalsHeading='Live Geospatial Threat Mapping'
              signalsTextMessage='Semi-transparent polygonal threat zones (High, Medium, low), movement vectors, sectors alerts, and automated location pinning extracted directly from voice chatter.'
              signalsProperties='3 ACTIVE ZONES'
              signalsPropValues='1:25,000 GRID'

            /> 
            {/* <UnifiedFieldAndSignalsIntelligence /> 
            <UnifiedFieldAndSignalsIntelligence />  */}

          </section>
        </section>
      </main>

    </div>
  )
}

// Exporting the landing page 
export default LandingPage;