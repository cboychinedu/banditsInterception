// Using client
"use client";

// Importing the necessary modules 
import React, { useState } from "react";

// Creating the interface 
interface InterceptDecoderData {
  filename?: string;
  frequencyMhz?: string;
  dialectLabel?: string;
  rawIntercept: string;
  payload: {
    interceptId: string;
    dialectDetected: string;
    decodedIntent: string;
    mentionedLocations: string[];
    slangMatches: Record<string, string>;
    threatLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    confidence: number;
  };
}

// Creating the defaultIntercept
const defaultIntercept: InterceptDecoderData = {
  filename: "intercept_decoder_output.json",
  frequencyMhz: "148.625 MHz",
  dialectLabel: "RAW HAUSA INTERCEPT",
  rawIntercept:
    "Yara sun iso da kayan aiki a bakin dajin Birnin Gwari...",
  payload: {
    interceptId: "INT-2026-0482",
    dialectDetected: "Hausa (Northern)",
    decodedIntent:
      "Armed operatives arrived at Birnin Gwari forest perimeter",
    mentionedLocations: ["Sector Four", "Birnin Gwari forest"],
    slangMatches: {
      yara: "operatives",
      "kayan aiki": "weapons/gear",
    },
    threatLevel: "HIGH",
    confidence: 0.974,
  },
};

// Maps threat severity levels to Operational Command border, fill, and text tokens.
const threatStyles: Record<
  InterceptDecoderData["payload"]["threatLevel"],
  string
> = {
  LOW: "border-emerald-500/40 bg-emerald-500/10 text-emerald-400",
  MEDIUM: "border-amber-500/40 bg-amber-500/10 text-amber-400",
  HIGH: "border-[#EF4444]/50 bg-[#EF4444]/15 text-[#F87171]",
  CRITICAL: "border-[#EF4444] bg-[#EF4444]/25 text-[#FCA5A5]",
};

/**
 * Renders a dark tactical card displaying a raw radio intercept and its
 * decoded JSON payload with copy support and threat-level badge styling.
 */
const InterceptDecoderCard = ({
  data = defaultIntercept,
}: {
  data?: InterceptDecoderData;
}) => {
  const [copied, setCopied] = useState(false);
  const { payload } = data;
  const slangEntries = Object.entries(payload.slangMatches);

  // Copies formatted JSON to the clipboard and briefly toggles the "Copied" state.
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  // Rendering the jsx component 
  return (
    <section
      aria-label="Intercept Decoder Output"
      className="w-full overflow-hidden rounded-[6px] border border-[#2A313C] bg-[#161B22] font-mono text-[13px] leading-[1.65] text-[#F0F6FC] shadow-2xl"
    >
      {/* Header Bar: filename, copy action, and severity badge */}
      <div className="flex items-center justify-between border-b border-[#2A313C] bg-[#0E1116]/70 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
          <span className="text-[13px] font-medium text-[#E6EDF3]">
            {data.filename ?? "intercept_decoder_output.json"}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-[4px] border border-[#2A313C] bg-[#161B22] px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-[#8B949E] transition hover:border-[#38BDF8]/50 hover:text-[#F0F6FC]"
          >
            {copied ? "Copied" : "Copy JSON"}
          </button>
          <span
            className={`rounded-[4px] border px-2.5 py-0.5 text-[11px] font-semibold tracking-wider ${
              threatStyles[payload.threatLevel]
            }`}
          >
            {payload.threatLevel}
          </span>
        </div>
      </div>

      {/* Body: raw transcript header followed by color-coded JSON output */}
      <div className="overflow-x-auto px-6 py-5">
        {/* Raw Intercept Comment */}
        <div className="mb-1 text-[#8B949E]">
          {`// ${data.dialectLabel ?? "RAW INTERCEPT"} (${
            data.frequencyMhz ?? "VHF"
          })`}
        </div>
        <div className="mb-5 text-[#E6EDF3]">
          &quot;{data.rawIntercept}&quot;
        </div>

        {/* Manual token-based JSON highlighter so locations and threat_level can be styled independently */}
        <pre className="m-0 whitespace-pre font-mono text-[13px] leading-[1.7]">
          <code>
            <span className="text-[#8B949E]">{"{"}</span>
            {"\n"}
            {/* interceptId */}
            {"  "}
            <span className="text-[#79C0FF]">&quot;interceptId&quot;</span>
            <span className="text-[#8B949E]">: </span>
            <span className="text-[#A5D6FF]">
              &quot;{payload.interceptId}&quot;
            </span>
            <span className="text-[#8B949E]">,</span>
            {"\n"}

            {/* dialectDetected */}
            {"  "}
            <span className="text-[#79C0FF]">&quot;dialectDetected&quot;</span>
            <span className="text-[#8B949E]">: </span>
            <span className="text-[#A5D6FF]">
              &quot;{payload.dialectDetected}&quot;
            </span>
            <span className="text-[#8B949E]">,</span>
            {"\n"}

            {/* decodedIntent */}
            {"  "}
            <span className="text-[#79C0FF]">&quot;decodedIntent&quot;</span>
            <span className="text-[#8B949E]">: </span>
            <span className="text-[#F0F6FC]">
              &quot;{payload.decodedIntent}&quot;
            </span>
            <span className="text-[#8B949E]">,</span>
            {"\n"}

            {/* mentionedLocations */}
            {"  "}
            <span className="text-[#79C0FF]">
              &quot;mentionedLocations&quot;
            </span>
            <span className="text-[#8B949E]">: [</span>
            {payload.mentionedLocations.map((location, index) => (
              <React.Fragment key={location}>
                <span className="text-[#38BDF8]">&quot;{location}&quot;</span>
                {index < payload.mentionedLocations.length - 1 && (
                  <span className="text-[#8B949E]">, </span>
                )}
              </React.Fragment>
            ))}
            <span className="text-[#8B949E]">],</span>
            {"\n"}

            {/* slangMatches */}
            {"  "}
            <span className="text-[#79C0FF]">&quot;slangMatches&quot;</span>
            <span className="text-[#8B949E]">: {"{ "}</span>
            {slangEntries.map(([term, meaning], index) => (
              <React.Fragment key={term}>
                <span className="text-[#79C0FF]">&quot;{term}&quot;</span>
                <span className="text-[#8B949E]">: </span>
                <span className="text-[#A5D6FF]">&quot;{meaning}&quot;</span>
                {index < slangEntries.length - 1 && (
                  <span className="text-[#8B949E]">, </span>
                )}
              </React.Fragment>
            ))}
            <span className="text-[#8B949E]">{" }"},</span>
            {"\n"}

            {/* threatLevel */}
            {"  "}
            <span className="text-[#79C0FF]">&quot;threatLevel&quot;</span>
            <span className="text-[#8B949E]">: </span>
            <span className="rounded-[3px] border border-[#EF4444]/40 bg-[#EF4444]/20 px-1.5 py-0.5 font-semibold text-[#F87171]">
              &quot;{payload.threatLevel}&quot;
            </span>
            <span className="text-[#8B949E]">,</span>
            {"\n"}

            {/* confidence */}
            {"  "}
            <span className="text-[#79C0FF]">&quot;confidence&quot;</span>
            <span className="text-[#8B949E]">: </span>
            <span className="text-[#F59E0B]">{payload.confidence}</span>
            {"\n"}

            <span className="text-[#8B949E]">{"}"}</span>
          </code>
        </pre>
      </div>
    </section>
  );
}

// Exporting the intercept decoder 
export default InterceptDecoderCard; 