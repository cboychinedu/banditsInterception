"use client";

import React, { Fragment } from 'react';
import EarthLogo from "@/images/register/earth.jpg";
import Footer from '@/components/footer/footer';
import Navbar from '@/components/navbar/navbar';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

const Register = () => {
    return (
        <Fragment>
            {/* Adding the navbar  */}
            <Navbar />

            {/* Adding the main div */}
            <div
                style={{ backgroundImage: `url(${EarthLogo.src})` }}
                className="relative flex min-h-screen w-full flex-col bg-cover bg-center bg-no-repeat"
            >

                {/* Optional dark overlay so navbar and page text stay easy to read */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content wrapper sits above the overlay */}
                <div className="relative z-10 flex flex-1 flex-col">

                    {/* flex-1 expands the main area so the footer stays at the bottom */}
                    <main className="flex flex-1 flex-col items-center justify-center px-4 text-white pb-[100px] pt-[60px]">
                        {/* Adding the inner main section */}
                        <section className="p-6.25 border rounded-md border-[#2a323c] h-fit w-[40%] lg:w-[40%] md:w-[40%] w-full bg-[#161b21]">
                            <div className="flex flex-row items-center justify-between mb-[20px]">
                                <h2 className="text-[#2e8cb8] font-semibold"> CLEARANCE ENROLLMENT </h2>
                                <span className="text-[#8B949E]"> LEVEL L4 </span>
                            </div>
                            <div>
                                <h2> Request Operator Clearance </h2>
                            </div>
                            <div className="mb-[20px] lg:w-[75%] w-fit">
                                <p className="text-[#777f88] text-[12px]"> Provision a new security analyst terminal for regional sector monitoring. </p>
                            </div>

                            <div className="mb-[20px]">
                                <hr className="text-[#232932]" />
                            </div>

                            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 mb-[15px]">
                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="fullName"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        FULL NAME
                                    </label>
                                    <input
                                        id="fullName"
                                        name="fullName"
                                        type="text"
                                        placeholder="K. Vance"
                                        className="w-full rounded-[6px] border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>

                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="callsign"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        CALLSIGN
                                    </label>
                                    <input
                                        id="callsign"
                                        name="callsign"
                                        type="text"
                                        placeholder="OP-04"
                                        className="w-full rounded-[6px] border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the command email div  */}
                            <div className="mb-[15px]">
                                <div className="flex flex-col gap-1.5">
                                    <label
                                        htmlFor="commandEmail"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        COMMAND EMAIL
                                    </label>
                                    <input
                                        id="commandEmail"
                                        name="commandEmail"
                                        type="text"
                                        placeholder="op-04@command.sec"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the primary sector assignment */}
                            <div className="mb-[15px]">
                                <div className='flex flex-col gap-1.5'>
                                    <label
                                        htmlFor="primarySectorAssignment"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        SECURITY CLEARANCE CODE
                                    </label>
                                    <input
                                        id="primarySectorAssignment"
                                        name="primarySectorAssignment"
                                        type="password"
                                        placeholder="Security Clearance Code"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the password */}
                            <div className="mb-[15px]">
                                <div className='flex flex-col gap-1.5'>
                                    <label
                                        htmlFor="password"
                                        className="font-mono text-[11px] uppercase tracking-wider text-[#8B949E]"
                                    >
                                        PASSWORD 
                                    </label>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        className="w-full rounded-md border border-[#2A313C] bg-[#0E1116] px-3 py-2.5 text-[13px] text-[#F0F6FC] placeholder-[#8B949E]/60 outline-none transition focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 hover:border-[#586377]"
                                    />
                                </div>
                            </div>

                            {/* Adding the button */}
                            <div className="mb-[25px]">
                                <button className="flex justify-center sm:items-center items-center bg-[#38bdf8] p-3 px-4 rounded-[5px] text-black font-medium cursor-pointer transition-all duration-200 ease-out hover:bg-[#7dd3fc] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(56,189,248,0.45)] active:translate-y-0 active:scale-95 w-full text-[14px]">
                                    <ShieldCheck />
                                    <span> Submit Clearance Request</span>
                                </button>
                            </div>

                            {/* Adding the horizontal line */}
                            <div className="mb-[25px]">
                                <hr className="text-[#232932]" />
                            </div>

                            {/* Adding the already cleared div */}
                            <div className="flex justify-between sm:items-center items-center">
                                <div>
                                    <p className="text-[#525a61] text-[14px]"> Already cleared? </p>
                                </div>
                                <div>
                                    <Link href="/login" aria-label='Going to the login screen' className="text-[#38bdf8] text-[14px]">
                                        Operator Sign In
                                    </Link>
                                </div>
                            </div>

                        </section>
                    </main>

                    <footer>
                        <Footer />
                    </footer>
                </div>
            </div>
        </Fragment>
    );
};

export default Register;