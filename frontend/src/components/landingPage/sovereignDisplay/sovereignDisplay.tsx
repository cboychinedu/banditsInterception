// Importing the necessary modules 
import React from 'react'; 

// Creating the interface 
interface SovereignHybridCloudInterface {
    property: string; 
    statusReport: string; 
    statusReportProperty: string; 
    headingValue: string; 
    contentText: string; 
    listValueOne: string;  
    listValueTwo: string; 
    listValueThree: string; 
}
// Creating the sovereign hybrid cloud 
const SovereignHybridCloud = ({
    property, 
    statusReport, 
    statusReportProperty, 
    headingValue, 
    contentText, 
    listValueOne, 
    listValueTwo, 
    listValueThree
}: SovereignHybridCloudInterface) => {
    return (
        <div className="lg:w-[50%] sm:w-fit border rounded-[5px] border-[#232932] mt-[40px] p-[30px]"> 
            <div className="flex flex-row justify-between items-center mb-[10px]"> 
                <h1 className="text-[#38bdf8] font-medium text-sm sm:text-[16px]"> {statusReport} </h1>
                {property === "airGapped" ? (
                    <div className="bg-[#02344a] shrink-0 w-fit p-[5px] px-[10px] rounded-[5px] border border-[#38bdf8]"> 
                        <h3 className="text-[11px] sm:text-[13px] text-[#aed1e9] leading-tight font-bold"> {statusReportProperty}</h3>
                    </div>
                ):(
                    <div className="bg-[#2a1703] shrink-0 w-fit p-[5px] px-[10px] rounded-[5px] border border-[#f59e0e]"> 
                        <h3 className="text-[11px] sm:text-[13px] text-[#ffddb8] leading-tight font-bold"> {statusReportProperty} </h3> 
                    </div>
                )}
               
            </div>
            <div className="mb-[10px]"> 
                <h1 className="text-[20px] font-bold"> {headingValue} </h1>
            </div>
            <div className="mb-[10px]"> 
                <p className="text-[#8b939e] text-xs sm:text-[13px] leading-relaxed break-words"> {contentText} </p>
            </div>
            <div className="mb-[10px]"> 
                <hr className="text-[#242a33]"/> 
            </div>
            <div> 
                <ul className="text-[12px] list-disc text-[#babfc6]"> 
                    <li className=""> {listValueOne} </li>
                    <li> {listValueTwo} </li>
                    {property === "airGapped" ? (
                        <li className="text-[#38bcf7]"> {listValueThree} </li>
                    ):(
                        <li className="text-[#f59e0e]"> {listValueThree} </li>
                    )}
                </ul>
            </div>
            
        </div>
    )
}

// Exporting the SovereignHybridCloud component 
export default SovereignHybridCloud; 