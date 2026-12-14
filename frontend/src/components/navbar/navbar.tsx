// Importing the necessary modules
import React, { Fragment } from 'react';
import { Shield, ArrowRight } from 'lucide-react';

// Creating the navbar
const Navbar = () => {
    // Rendering the jsx component
    return (
        <header className="h-16 sticky top-0 z-30 bg-[#161B22]/95 border-b border-[#2A313C] px-6 flex items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#00354A] border border-[#38BDF8] text-[#38BDF8]">
                    <Shield className="w-[18px] h-[18px]" aria-hidden="true" />
                </span>
                <span
                    data-design-text-token="headline-md"
                    className="font-sans text-[15px] leading-[20px] font-semibold text-[#F0F6FC] tracking-[-0.15px] whitespace-nowrap"
                >
                    Operational Command
                </span>
            </a>

            <nav aria-label="Landing sections" className="hidden md:flex items-center gap-6">
                <a
                    href="#capabilities"
                    data-design-text-token="title-sm"
                    className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                >
                    Capabilities
                </a>
                <a
                    href="#pipeline"
                    data-design-text-token="title-sm"
                    className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                >
                    AI Pipeline
                </a>
                <a
                    href="#architecture"
                    data-design-text-token="title-sm"
                    className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                >
                    Architecture
                </a>
                <a
                    href="#deployment"
                    data-design-text-token="title-sm"
                    className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                >
                    Deployment
                </a>
            </nav>

            <div className="flex items-center gap-2 shrink-0">
                <a
                    href="../audio-feeds/AudioFeeds.html"
                    className="inline-flex items-center justify-center px-3 py-2 rounded bg-transparent text-[#F0F6FC] border border-[#2A313C] hover:bg-[#1E242D] font-sans text-[11px] leading-[14px] tracking-[0.4px] font-semibold transition-colors duration-100 ease-out whitespace-nowrap"
                >
                    <span data-design-text-token="label-md">Register Here</span>
                </a>
                <a
                    href="../bandit-map/BanditMap.html"
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded bg-[#38BDF8] text-[#001E2C] hover:bg-[#C4E7FF] font-sans text-[11px] leading-[14px] tracking-[0.4px] font-semibold transition-colors duration-100 ease-out whitespace-nowrap"
                >
                    <span data-design-text-token="label-md">Login Here</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
            </div>
        </header>
    );
};

// Exporting the navbar
export default Navbar;
