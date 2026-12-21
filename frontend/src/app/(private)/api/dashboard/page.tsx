"use client";

// Importing the necessary modules 
import dynamic from "next/dynamic";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import ActiveBanditsThreats from "@/components/dashboard/activeBanditsThreats/activeBanditsThreats";

// Importing the display map 
const DisplayMap = dynamic(
  () => import("@/components/dashboard/displayMap/displayMap"),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center bg-slate-900 text-slate-300">
        Loading map...
      </div>
    ),
  }
);

// Creating the dashboard component 
const Dashboard = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />

      <main className="flex-1 min-h-0 text-white p-6 flex flex-row w-full gap-4">
        <div className="relative h-full w-[75%] min-w-0 rounded-2xl">
          <DisplayMap />
        </div>

        <div className="h-full w-[25%] border border-[#2a323c] rounded-[6px] p-[13px] py-[20px]">
          <ActiveBanditsThreats />
        </div>
      </main>

      <Footer />
    </div>
  );
};

// Exporting the dashboard component 
export default Dashboard;