// Importing the necessary modules 
import React from 'react';
import { BookOpenText, AudioLines, Map, Languages } from 'lucide-react';

// Creating the interface
interface InputData {
    value: string;
    signalsStatus: string;
    signalsHeading: string;
    signalsTextMessage: string;
    signalsProperties: string;
    signalsPropValues: string;
}

// Creating the unified field and Signals Intelligence component
const UnifiedFieldAndSignalsIntelligence = ({
    value,
    signalsStatus,
    signalsHeading,
    signalsTextMessage,
    signalsProperties,
    signalsPropValues,
}: InputData) => {
    // Using switch case to determine icon color
    let component: React.ReactNode = null;
    let textColor: string; 

    // Creating the switch statement 
    switch (value) {
        case 'red':
            component = <Map className="text-[#ef4445] w-5 h-5 shrink-0" />;
            textColor = "text-[#ef4445]"; 
            break;
        case 'blue':
            component = <AudioLines className="text-[#2a9ccd] w-5 h-5 shrink-0" />;
            textColor = "text-[#2a9ccd]"; 
            break;
        case 'yellow':
            component = <Languages className="text-[#f59e0e] w-5 h-5 shrink-0" />;
            textColor = "text-[#f59e0e]"; 
            break;
        default:
            component = <BookOpenText className="w-5 h-5 shrink-0" />;
            textColor = "text-[blue]"; 
            break;
    }

    // Returning the JSX component
    return (
        <section className="w-full h-full flex flex-col justify-between bg-[#161b21] p-4 sm:p-5 rounded-[5px] min-h-[245px]">
            <div>
                <div className="flex justify-between items-start sm:items-center gap-3 mb-[15px]">
                    <div className="shrink-0">{component}</div>
                    <div className="text-right">
                        <p className="text-[#8b939e] text-xs sm:text-[13px] break-words">{signalsStatus}</p>
                    </div>
                </div>
                <div className="mb-3 sm:mb-[20px]">
                    <h3 className="text-base sm:text-[17px] font-medium leading-snug break-words">{signalsHeading}</h3>
                </div>
                <div className="mb-5 sm:mb-[30px]">
                    <p className="text-[#8b939e] text-xs sm:text-[13px] leading-relaxed break-words">{signalsTextMessage}</p>
                </div>
            </div>
            <div className="mt-auto">
                <div className="flex flex-wrap sm:flex-nowrap gap-1.5 sm:gap-2 justify-between items-center border border-[#1e242d] bg-[#12161c] py-2 px-[10px] rounded-[6px] text-xs sm:text-[13px]">
                    <span className={`${textColor} break-words`}>{signalsProperties}</span>
                    <span className="font-medium break-all sm:break-normal sm:text-right">{signalsPropValues}</span>
                </div>
            </div>
        </section>
    );
};

// Exporting the component
export default UnifiedFieldAndSignalsIntelligence;