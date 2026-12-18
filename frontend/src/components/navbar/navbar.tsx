// Importing the necessary modules
import Link from 'next/link';
import React, { Fragment, useState } from 'react';
import { Shield, ArrowRight, Menu, X } from 'lucide-react';

// Creating the navbar
const Navbar = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Rendering the jsx component
    return (
        <header className="sticky top-0 z-[1050] bg-[#161B22]/95 backdrop-blur-sm border-b border-[#2A313C] w-full">
            <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 max-w-[1440px] mx-auto">
                <Link href="/" className="flex items-center gap-2 min-w-0 shrink">
                    <span className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded bg-[#00354A] border border-[#38BDF8] text-[#38BDF8]">
                        <Shield className="w-[18px] h-[18px]" aria-hidden="true" />
                    </span>
                    <span
                        data-design-text-token="headline-md"
                        className="font-sans text-[14px] sm:text-[15px] leading-[20px] font-semibold text-[#F0F6FC] tracking-[-0.15px] truncate"
                    >
                        Operational Command
                    </span>
                </Link>

                <nav aria-label="Landing sections" className="hidden lg:flex items-center gap-6 shrink-0">
                    <Link
                        href="/#capabilities"
                        data-design-text-token="title-sm"
                        className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                    >
                        Capabilities
                    </Link>
                    <Link
                        href="/#pipeline"
                        data-design-text-token="title-sm"
                        className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                    >
                        AI Pipeline
                    </Link>
                    <Link
                        href="/#architecture"
                        data-design-text-token="title-sm"
                        className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                    >
                        Architecture
                    </Link>
                    <Link
                        href="/#deployment"
                        data-design-text-token="title-sm"
                        className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] transition-colors duration-100 ease-out"
                    >
                        Deployment
                    </Link>
                </nav>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <Link
                        href="/register"
                        className="hidden sm:inline-flex items-center justify-center px-3 py-2 rounded bg-transparent text-[#F0F6FC] border border-[#2A313C] hover:bg-[#1E242D] font-sans text-[11px] leading-[14px] tracking-[0.4px] font-semibold transition-colors duration-100 ease-out whitespace-nowrap"
                    >
                        <span data-design-text-token="label-md">Register Here</span>
                    </Link>
                    <Link
                        href="#"
                        className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 rounded bg-[#38BDF8] text-[#001E2C] hover:bg-[#C4E7FF] font-sans text-[11px] leading-[14px] tracking-[0.4px] font-semibold transition-colors duration-100 ease-out whitespace-nowrap"
                    >
                        <span data-design-text-token="label-md">Login Here</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                    </Link>

                    {/* Mobile menu toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-expanded={mobileMenuOpen}
                        aria-label="Toggle navigation menu"
                        className="lg:hidden inline-flex items-center justify-center p-2 rounded border border-[#2A313C] text-[#F0F6FC] hover:bg-[#1E242D] transition-colors cursor-pointer"
                    >
                        {mobileMenuOpen ? (
                            <X className="w-5 h-5" aria-hidden="true" />
                        ) : (
                            <Menu className="w-5 h-5" aria-hidden="true" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile & tablet collapsible drawer */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-[#161B22] border-t border-[#2A313C] px-4 sm:px-6 py-4 space-y-3">
                    <nav aria-label="Mobile landing sections" className="flex flex-col space-y-2.5">
                        <Link
                            href="/#capabilities"
                            onClick={() => setMobileMenuOpen(false)}
                            data-design-text-token="title-sm"
                            className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] py-1 transition-colors"
                        >
                            Capabilities
                        </Link>
                        <Link
                            href="/#pipeline"
                            onClick={() => setMobileMenuOpen(false)}
                            data-design-text-token="title-sm"
                            className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] py-1 transition-colors"
                        >
                            AI Pipeline
                        </Link>
                        <Link
                            href="/#architecture"
                            onClick={() => setMobileMenuOpen(false)}
                            data-design-text-token="title-sm"
                            className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] py-1 transition-colors"
                        >
                            Architecture
                        </Link>
                        <Link
                            href="/#deployment"
                            onClick={() => setMobileMenuOpen(false)}
                            data-design-text-token="title-sm"
                            className="font-sans text-[13px] leading-[18px] font-semibold text-[#8B949E] hover:text-[#F0F6FC] py-1 transition-colors"
                        >
                            Deployment
                        </Link>
                    </nav>

                    <div className="pt-2 border-t border-[#2A313C] sm:hidden">
                        <Link
                            href="/register"
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full inline-flex items-center justify-center px-3 py-2.5 rounded bg-transparent text-[#F0F6FC] border border-[#2A313C] hover:bg-[#1E242D] font-sans text-[11px] leading-[14px] tracking-[0.4px] font-semibold transition-colors"
                        >
                            <span data-design-text-token="label-md">Register Here</span>
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

// Exporting the navbar
export default Navbar;