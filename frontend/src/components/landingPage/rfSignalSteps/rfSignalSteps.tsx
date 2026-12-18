// Importing the necessary modules 
import React from 'react'; 
import { WifiHigh, Airplay, CloudSync, CircleFadingPlusIcon, PowerCircle } from 'lucide-react';


// Creating the interface 
interface RawRfSignalStepsInterface {
    condition: string; 
    stepValue: string; 
    headingValue: string; 
    contentText: string; 
    propertiesValue: string; 
}

// Creating the steps component 
const RawRfSignalSteps = ({
    condition,
    stepValue, 
    headingValue, 
    contentText, 
    propertiesValue
}: RawRfSignalStepsInterface) => {
    // Using switch case to determine the value 
    let component: React.ReactNode = null; 

    // Creating the switch statement 
    switch (condition) {
        case "signal":
            component = <WifiHigh className="text-[#39bdf8]"/>; 
            break; 

        case "tuned": 
            component = <Airplay className="text-[#39bdf8]"/>; 
            break;
            
        case "decoder": 
            component = <CloudSync className="text-[#39bdf8]" />; 
            break; 

        case "fusion": 
            component = <CircleFadingPlusIcon className="text-[#39bdf8]" />; 
            break; 

        case "power": 
            component = <PowerCircle className="text-[#ef4445]" />; 
            break; 

        default: 
            component = <WifiHigh className="text-[#39bdf8]"/>; 
            break;
    }

    // Rendering the jsx component 
    return (
        <section className="w-full h-full flex flex-col justify-between bg-[#161b21] p-4 sm:p-5 rounded-[5px]"> 
            <div className="flex justify-between items-start sm:items-center mb-[13px]"> 
                <h2 className='text-[#38bdf8] font-bold text-sm sm:text-[16px]'> {stepValue} </h2>
                {component}
            </div>
            <div className="mb-[10px]"> 
                <h3 className="text-base sm:text-[17px] font-medium leading-snug break-words"> {headingValue} </h3>
            </div>
            <div className="mb-[80px]"> 
                <p className="text-[#8b939e] text-xs sm:text-[13px] leading-relaxed break-words"> {contentText} </p>
            </div>
            <div> 
                <hr className="text-[#2a323c] text-xs sm:text-[13px] leading-relaxed break-words"/> 
            </div>
            <div> 
                <h3 className="text-[#8b939e] text-xs sm:text-[13px] leading-relaxed break-words"> {propertiesValue} </h3>
            </div>

        </section>
    )
}

// Exporting the raw rf signals steps 
export default RawRfSignalSteps; 