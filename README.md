# AI Skin Analysis

An advanced, browser-native Single Page Application (SPA) designed to provide informational visual skin assessments. This application integrates camera capturing, historic comparison, progress charts, simulated doctor chats/video consultations, custom report exports, and an optional real-time Gemini API vision scan.

> [!IMPORTANT]
> **Medical Disclaimer**: This application is for informational screening purposes only. It does not diagnose skin conditions or prescribe treatments. Always consult a qualified dermatologist for clinical evaluation.

## Features

1. **Skin Scan view**:
   * Multi-area scan options (Face, Neck, Arms, Legs, Hands, Scalp, Chest, Back).
   * Image upload and live camera stream capture (HTML5 camera integration with overlays).
   * Privacy consent checks and full data ownership (permanent deletion options).

2. **AI Results & Highlights**:
   * Evaluates 26+ skin characteristics.
   * Interactive heatmap overlays and bounding boxes on the uploaded skin images.
   * "Before vs. After" comparison slider.
   * Emergency alerts for rapid mole changes, spreading rashes, etc.

3. **Personalized Recommendations**:
   * Tailored Daily Skincare Routine (Morning & Night).
   * Dynamic lifestyle guidelines and product recommendations sorted by skin type.

4. **Progress & History**:
   * LocalStorage database storing scan reports, notes, dates, and base64-encoded images.
   * Dynamic SVG charts plotting skin health progress over time.

5. **Dermatologist Consultation**:
   * Simulated live video consultation screen showing feed and control overlays.
   * Interactive chatbot simulating consultation questions and follow-ups.

6. **Skin Report**:
   * Professional printable layout (using CSS `@media print` rules) allowing direct PDF saving.

7. **Gemini Vision Integration**:
   * Switchable settings panel to enter a Gemini API Key and run real visual AI assessments directly in the browser!

## Setup and Running

Since this project uses a browser-native SPA architecture, it has **zero prerequisites**. You do not need Node.js, npm, or any backend server.

1. Open the project folder: `C:\Users\Nandhakumar\.gemini\antigravity\scratch\ai-skin-analysis`
2. Double-click the `index.html` file to open it in your browser.
3. (Optional) Run a local development web server to run it locally if desired:
   ```bash
   # Python (standard installation)
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your web browser.

## Testing Presets

In **Simulation Mode** (enabled by default), you can select from various presets to test the system's responses:
* **Normal / Healthy**: Displays a high health score and daily maintenance routines.
* **Acne Breakout**: Displays moderate severity, highlights acne clusters, and recommends gentle cleansers, salicylic acid, etc.
* **Suspicious Mole**: Highlights the irregular borders and **triggers the emergency medical alert card**.
* **Dry Scalp / Dandruff**: Highlights scalp issues and suggests special hydrating cleansers/shampoos.
* **Severe Spreading Rash**: Displays severe markers and triggers urgent emergency instructions.
