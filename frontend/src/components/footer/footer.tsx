// Importing the necessary modules 
import { Shield, ArrowRight, Menu, X } from 'lucide-react';
import Link from 'next/link';

// Creating the footer 
const Footer = () => {
    // Rendering the jsx component 
    return (
        <footer className="lg:flex lg:justify-between lg:flex-row sm:flex-col grid gap-3 items-center bg-[#161b21] px-[30px] p-[20px] text-[13px]">
            <div className="lg:flex lg:justify-between lg:flex-row lg:items-center gap-3">
                <div className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded bg-[#00354A] border border-[#38BDF8] text-[#38BDF8]">
                    <Shield className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <div> 
                    <h1 className="text-[#697078]"> Operational Command </h1>
                </div>
                <div> 
                    <h1 className="text-[#697078] mr-[20px]"> - SIGINT & GEOSPATIAL THREAT INTELLIGENCE </h1>
                </div>
            </div>

            <div className="flex flex-row gap-3 text-[#697078]"> 
                <Link href="#" className='hover:text-[#b6b6b6]'> Bandit Map </Link>
                <Link href="#" className='hover:text-[#b6b6b6]'> Audio Feeds </Link>
                <Link href="#" className='hover:text-[#b6b6b6]'> Alerts </Link>
                <Link href="#" className='hover:text-[#b6b6b6]'> Reports </Link>
                <Link href="/login" className="text-[#38bdf8]"> Operator Sign In </Link>
            </div>

        </footer>
    )
}

// Exporting the footer 
export default Footer; 