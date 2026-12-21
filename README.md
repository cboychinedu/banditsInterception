# Bandits Operational Command Interception

**Offline-Capable SIGINT & Geospatial Threat Intelligence Platform**

<img src="./images/img2.avif" alt="bandits Image Two" width="100%" height="400px">

<img src="./images/Bandits Map.png" alt="bandits Image One" width="100%" height="400px">

> *Turn Raw Radio Intercepts Into Actionable Geospatial Intelligence.*

Bandits Operational Command is an AI-powered signals intelligence (SIGINT) and geospatial threat monitoring platform engineered to intercept, transcribe, and decode regional bandits VHF/UHF radio communications in real time. Built for high-stakes tactical environments, it converts noisy, low-resource dialect chatter into structured, schema-validated JSON threat intelligence plotted directly onto a unified command map.

---

## Key Highlights & Metrics

* **4+ Regional Dialects:** Purpose-built Automatic Speech Recognition (ASR) tuned for **Hausa**, **Fulfulde**, **Nigerian Pidgin**, and **Arabic**.
* **100% Air-Gapped Local Option:** Run completely offline on local GPU hardware using fine-tuned Whisper and local Ollama models, or scale via hybrid cloud APIs.
* **< 3s Intercept-to-Map Latency:** Rapid end-to-end processing from raw RF signal capture to visual geospatial alerting.

---

## Core Capabilities

### 1. Live Geospatial Threat Mapping
* **Dynamic Threat Zones:** Render semi-transparent polygonal threat zones categorized by severity (`HIGH`, `MEDIUM`, `LOW`).
* **Movement Vectors & Alerts:** Visualize faction trajectories, sector alerts, and automated location pinning extracted directly from intercepted voice chatter.

### 2. Multi-Channel RF & Audio Monitoring
* **Real-Time Spectrum Analyzer:** Monitor live signal strength ($\text{dBm}$ vs. $\text{kHz}$) across multiple frequency bands.
* **Signal Conditioning:** Multi-band waveform visualizers paired with automated Voice Activity Detection (VAD) and static noise filtering.

### 3. Dialect ASR & Slang Decoding
* **Regional Vernacular Mastery:** Transcribe low-resource dialects and code-switched audio feeds with high accuracy.
* **Operational Glossary Fusion:** Cross-reference transcripts against a custom tactical glossary to decode coded street slang, metaphors, and operational terminology into structured threat reports.

---

## End-to-End AI & Data Pipeline

```text
[01. Signal Capture] ──▶ [02. Afro-Centric ASR] ──▶ [03. LLM Slang Decoder] ──▶ [04. Geospatial Fusion] ──▶ [05. Command UI]
```

1. **Signal Capture:** Ingests live VHF/UHF radio intercepts alongside field GPS telemetry.
2. **Afro-Centric ASR:** Fine-tuned `Whisper-large-v3` strips radio static and transcribes Hausa, Fulfulde, Nigerian Pidgin, and Arabic audio streams.
3. **LLM Slang Decoder:** Local **Gemma 4** (via Ollama) or **Gemini 2.5 Pro** cross-references a custom operational glossary to extract intent, entities, locations, and threat levels.
4. **Geospatial Fusion:** The threat correlation engine maps extracted sector names and landmarks to precise coordinates and active faction profiles.
5. **Command UI:** Streams live transcripts to the Audio Feeds console and plots critical alert markers onto the Bandit Activity Map.

---

## Structured Intelligence Output

Operational Command eliminates guesswork by enforcing strict JSON schemas on unstructured, noisy voice intercepts—making outputs immediately actionable for automated alerting and command workflows.

### Example Intercept & Decoded Payload

**Raw Intercept (Hausa):**
> *"Yara sun iso da kayan aiki a bakin dajin Birnin Gwari..."*

**Decoded JSON Threat Report:**
```json
{
  "intercept_id": "INT-2026-8841",
  "timestamp": "2026-12-13T21:30:14Z",
  "frequency_mhz": 148.625,
  "detected_language": "ha",
  "raw_transcript": "Yara sun iso da kayan aiki a bakin dajin Birnin Gwari...",
  "decoded_intent": "Armed operatives arrived at Birnin Gwari forest perimeter",
  "mentioned_locations": [
    "Sector Four",
    "Birnin Gwari forest"
  ],
  "threat_level": "HIGH",
  "confidence_score": 0.94
}
```

---

## Deployment Architectures

Operational Command supports flexible deployment topologies depending on connectivity and operational security (OPSEC) requirements:

| Feature | Air-Gapped Local Node | Hybrid Cloud Intelligence |
| :--- | :--- | :--- |
| **Use Case** | Sensitive field operations with zero external network access | Maximum dialect coverage and multi-region scale |
| **ASR Engine** | Local fine-tuned `Whisper-large-v3` | Cloud-accelerated / Edge ASR |
| **Reasoning & Decoding** | `Gemma 4 (26B)` running locally via **Ollama** | **Gemini 2.5 Pro / 3.1** multimodal audio processing |
| **Hardware / Infra** | Dedicated local GPU workstation/server | Secure VPC + Cloud API endpoints |

---

## UI & Design System Specification

The web application and landing page adhere to a high-contrast, dark tactical command aesthetic designed to reduce eye strain in low-light operations centers.

### Color Tokens
* **Canvas Background:** `#0E1116` (Deep Charcoal)
* **Elevated Surfaces / Cards:** `#161B22`
* **Borders & Dividers:** `#2A313C` (`1px` solid crisp borders, `6px` border radius)
* **Primary Headings:** `#F0F6FC` (Crisp White)
* **Secondary / Muted Text:** `#8B949E` (Muted Slate)
* **Telemetry & Primary Accent:** `#38BDF8` (Telemetry Cyan)
* **Warning State:** `#F59E0B` (Warning Amber)
* **Critical / High Threat:** `#EF4444` (Critical Red)

### Typography
* **UI & Headings:** `Inter`
* **Telemetry, Badges & Code Blocks:** `JetBrains Mono`

---

## Landing Page Structure

1. **Sticky Top Navigation (`64px`):** Shield emblem + wordmark, anchor navigation (`Capabilities`, `AI Pipeline`, `Architecture`, `Deployment`), and dual CTAs (`View Live Demo` / `Launch Console`).
2. **Hero Section (`1200px` max-width):** 2-column layout pairing the value proposition and key metrics strip with a layered UI preview of the *Bandit Activity Map* and live *Audio Feeds* waveform analyzer.
3. **Core Capabilities Grid:** 3-column tactical feature breakdown.
4. **AI & Data Pipeline:** Horizontal 5-step architectural flow diagram with directional indicators.
5. **Interactive JSON & Glossary Showcase:** 2-column split demonstrating raw dialect transcription alongside real-time structured JSON extraction.
6. **Deployment & Conversion:** Side-by-side comparison of Air-Gapped vs. Hybrid Cloud nodes, concluding with a full-width tactical CTA banner.