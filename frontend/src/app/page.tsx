// Using client 
"use client";

// Importing the necessary modules 
import Navbar from '@/components/navbar/navbar';
import Footer from '@/components/footer/footer';
import { Target, Download } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import SovereignHybridCloud from '@/components/landingPage/sovereignDisplay/sovereignDisplay';
import RawRfSignalSteps from '@/components/landingPage/rfSignalSteps/rfSignalSteps';
import { AudioStreamDisplay } from '@/components/landingPage/audioDisplay/fakeAudioDisplay';
import InterceptDecoderCard from '@/components/landingPage/interceptDecoder/interceptDecoder';
import UnifiedFieldAndSignalsIntelligence from '@/components/landingPage/unifiedFieldDisplay/unifiedFieldDisplay';

// Importing the map 
const DisplayMap = dynamic(() => import("@/components/landingPage/displayMap/displayMap"), {
  ssr: false,
  loading: () => <p> Loading map... </p>,
});

// Creating the home landing page 
const LandingPage = () => {
  // Rendering the jsx component 
  return (
    <div className="bg-[#0E1116] min-h-screen w-full text-white overflow-x-clip">
      {/* Adding the navbar  */}
      <header className="sticky top-0 left-0 right-0 z-[1050] w-full">
        <Navbar />
      </header>

      {/* Adding the main div */}
      <main className="relative z-0 p-4 sm:p-8 lg:p-[60px] pt-6 sm:pt-12 lg:pt-[90px] max-w-[1440px] mx-auto mb-[100px]">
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
                <Link href="/api/dashboard" className="ml-[7px]"> Open Command Dashboard </Link>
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
            <DisplayMap />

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
        <section id="capabilities" className="mb-16 lg:mb-[120px] h-fit">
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
          <section id="pipeline" className="h-fit grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[15px]">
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
          </section>
        </section>

        {/* Adding the Raw RF Signal to tactical alert section */}
        <section className="mb-16 lg:mb-[120px]" id="architecture">
          {/* Adding the header section */}
          <section className="mb-[25px]">
            <div>
              <h3 className="text-[#38bdf8] font-bold text-sm sm:text-[16px]"> END-TO-END AI & DATA PIPELINE </h3>
            </div>
            <div>
              <h1 className="text-2xl sm:text-[32px] font-semibold leading-tight my-1"> From Raw RF Signal to Tactical Alert </h1>
            </div>
            <div>
              <p className="text-[#858d97] text-sm sm:text-[15px] max-w-3xl"> Sub-3-second streaming pipeline from SDR receiver capture to schema-validated geospatial alerts.
              </p>
            </div>
          </section>

          {/* Adding the steps section  */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-3.75">
            <RawRfSignalSteps
              condition='signal'
              stepValue='STEP 01'
              headingValue='Signal Capture'
              contentText='VHF/UHF radio intercepts & field GPS telemetry ingestion'
              propertiesValue='SDR - 48 kHz PCM'
            />
            <RawRfSignalSteps
              condition='tuned'
              stepValue='STEP 02'
              headingValue='Afro-Centric ASR'
              contentText='Fine-tuned Whisper-large-v3 strips static and transcribes Hausa, Fulfulde, Pidgin, and Arabic.'
              propertiesValue='WHISPER-LARGE-V3'
            />
            <RawRfSignalSteps
              condition='decoder'
              stepValue='STEP 03'
              headingValue='LLM Slang Decoder'
              contentText='Local Gemma 4 (via Ollama) or Gemini 2.5 Pro cross-reference a custom operational glossary to extract intent, locations, and threat levels.'
              propertiesValue='GEMMA 4 / GEMINI 2.5'
            />
            <RawRfSignalSteps
              condition='fusion'
              stepValue='STEP 04'
              headingValue='Geospatial Fusion'
              contentText='Threat correlation engine links extracted sector names to map coordinates and active faction profiles.'
              propertiesValue='POSTGIS - VECTOR ENGINE'
            />
            <RawRfSignalSteps
              condition='power'
              stepValue='STEP 05'
              headingValue='Command UI'
              contentText='Pushes live transcripts to the Audio Feeds console and red alert markers to the Bandit Activity Map.'
              propertiesValue='WEBSOCKET - < 3s SLA'
            />
          </section>
        </section>

        {/* Adding the structured Intelligence Zero component section */}
        <section className='flex flex-col lg:flex-row gap-8 lg:gap-6 justify-between mb-16 lg:mb-[120px]'>
          {/* Left Section */}
          <section className="lg:w-[50%] sm:w-fit">
            <div>
              <h3 className="text-[#38bdf8] font-bold text-sm sm:text-[16px]"> STRUCTURED INTELLIGENCE </h3>
            </div>
            <div>
              <h1 className="text-2xl sm:text-[32px] font-semibold leading-tight my-1"> Structured Intelligence, Zero Guesswork </h1>
            </div>
            <div className="mb-[30px]">
              <p className="text-[#8b939e] text-xs sm:text-[13px] leading-relaxed break-words">
                Unstructured, static-heavy voice intercepts are normalized against an analyst-curated operational glossary and emitted
                as strict, schema-validated JSON-ready for automated alerting, dispatch routing, and map plotting.
              </p>
            </div>
            <div className="grid gap-2">
              <div className="bg-[#161b21] flex flex-wrap items-center justify-between gap-1 border rounded-[5px] p-2.5 border-[#232932]">
                <div>
                  <p className="text-[13px]"> Operational Glossary Coverage </p>
                </div>
                <div>
                  <p className="text-[13px] text-[#38bdf8]"> 1,428+ TERMS </p>
                </div>
              </div>
              <div className="bg-[#161b21] flex flex-wrap items-center justify-between gap-1 border rounded-[5px] p-2.5 border-[#232932]">
                <div>
                  <p className="text-[13px]"> JSON Schema Validation Rate </p>
                </div>
                <div>
                  <p className="text-[13px]"> 99.8% </p>
                </div>
              </div>
              <div className="bg-[#161b21] flex flex-wrap items-center justify-between gap-1 border rounded-[5px] p-2.5 border-[#232932]">
                <div>
                  <p className="text-[13px]"> Coordinate Grounding Accuracy </p>
                </div>
                <div>
                  <p className="text-[13px] text-[#f09b0e]"> 96.4% </p>
                </div>
              </div>
            </div>
          </section>
          {/* Right Section */}
          <section className="lg:w-[50%] sm:w-fit border rounded-[5px] border-[#232932] mt-[40px]">
            <InterceptDecoderCard />
          </section>
        </section>

        {/* Adding the built for Sovereign Field Ops or Hybrid Cloud */}
        <section className="mb-[30px]" id="deployment">
           {/* Adding the header div  */}
           <section> 
            <div> 
              <h2 className="text-[#38bdf8] font-bold text-sm sm:text-[16px]"> DEPLOYMENT TOPOLOGIES </h2>
            </div>
            <div> 
              <h1 className="text-2xl sm:text-[32px] font-semibold leading-tight my-1"> Built for Sovereign Field Ops or Hybrid Cloud </h1>
            </div>
           </section>
           <section className="flex flex-col lg:flex-row gap-3"> 
            <SovereignHybridCloud 
              property="airGapped"
              statusReport="OFFLINE SOVEREIGN"
              statusReportProperty='AIR-GAPPED'
              headingValue='Air-Gapped Local Node'
              contentText={`Whisper-large-v3 + Ollama Gemma 4 26B running entirely on local GPU hardware
                            for sensitive field operations with zero external network egress`}
              listValueOne="Zero external API or cloud dependencies"
              listValueTwo="Single RTX 4090 / A100 field server footprint"
              listValueThree="< 2.8s end-to-end local inference"
            />
            <SovereignHybridCloud 
              property="hybridCloud"
              statusReport='MULTI-REGION SCALE'
              statusReportProperty='HYBRID CLOUD'
              headingValue='Hybrid Cloud Intelligence'
              contentText={` Gemini 2.5 Pro / 3.1 multimodal audio processing for maximum dialect 
                             coverage, cross-sector correlation, and multi-command center synchronization.`}    
              listValueOne='Multimodal audio-to-JSON in a single pass'
              listValueTwo='40+ regional dialect & sub-dialect variants'
              listValueThree='Federated command sync across regions'
            />
           </section>
        </section>

        {/* Adding the ready to deploy operational command */}
        <section className="border border-[#256e92] p-[25px] rounded-[7px]"> 
          <div> 
            <h2 className="text-[#38bdf8]"> OPERATIONAL READINESS </h2>
          </div>
          <div className='lg:flex lg:flex-row lg:justify-between grid grid-rows-2'>
            <div> 
              <h2 className="text-2xl sm:text-[32px] font-semibold leading-tight my-1"> Ready to Deploy Operational Command?</h2>
              <p className="text-[#8b939e] w-[80%] text-xs sm:text-[13px] leading-relaxed wrap-break-word lg:w-[80%]"> Launch the live tactical console or review the full architecture specification 
                for your command center. 
              </p>
            </div>
            <div className='grid grid-rows-1 lg:flex lg:justify-between lg:flex-row items-center gap-4'> 
              <div> 
                <button className='w-full flex justify-center gap-3 sm:justify-center items-center bg-[#38bdf8] p-3 px-4 rounded-[5px] text-black font-medium cursor-pointer transition-all duration-200 ease-out hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-95'> 
                  <Link href="/api/dashboard" className="lg:text-[13px] text-[12px]">Launch Command Console</Link> 
                  <Target className="shrink-0" />
                </button>
              </div>
              <div> 
                <button className="w-full flex gap-3 justify-center flex-row items-center bg-[#161b21] p-3 px-[16px] text-white rounded-[5px] font-medium border border-[#292f3a] cursor-pointer transition-all duration-200 ease-out hover:bg-[#1f262e] hover:border-[#38bdf8]/60 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-95 text-center">
                  <Download className="shrink-0" /> 
                  <span className='lg:text-[13px] text-[12px]'> Download Architecture Specifications </span> 
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Adding the footer */}
      <footer>
        <Footer /> 
      </footer>
    </div>
  )
}

// Exporting the landing page 
export default LandingPage;