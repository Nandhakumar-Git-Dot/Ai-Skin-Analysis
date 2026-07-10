/**
 * AI Skin Analysis - Gemini API Integration
 * Handles sending skin images (captured/uploaded) directly to the Gemini API
 * from the client browser using the user's API Key.
 */

const GEMINI_API = {
  /**
   * Sends the base64 image data to the Gemini API and parses the structured response.
   * @param {string} base64Data - Base64 encoded image string (excluding mime-type prefix)
   * @param {string} mimeType - The mime-type of the image (e.g. 'image/jpeg')
   * @param {string} apiKey - The user's Gemini API Key
   * @param {string} bodyArea - The selected body area (e.g. Face, Scalp, Arms)
   * @returns {Promise<Object>} The parsed assessment report conforming to the schema
   */
  async analyzeImage(base64Data, mimeType, apiKey, bodyArea) {
    if (!apiKey) {
      throw new Error("Gemini API Key is missing. Please add your key in Settings.");
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const systemInstruction = `You are a supportive, high-fidelity AI Visual Skin Screening assistant.
Your goal is to analyze the provided image of the user's skin (specifically the "${bodyArea}" region) and generate a detailed, informational skin health screening report.

CRITICAL MEDICAL SAFETY COMPLIANCE:
1. You MUST NEVER diagnose skin diseases (e.g., do not say "You have melanoma" or "You have psoriasis"). Instead, describe visual features as "eczema-like appearance", "atypical mole characteristics", "dry skin", "acne", "spots", or "skin irritation".
2. You MUST clearly state in your 'overallAssessment' that this is an informational screening, not a medical diagnosis, and encourage consultation with a dermatologist.
3. If you detect features suggesting potential emergencies, you MUST set 'emergencyAlert' to true and fill 'emergencyMessage' with clear advice to seek immediate clinical care. Emergency indicators:
   - Rapidly changing or highly irregular moles (Asymmetry, jagged Borders, multiple Colors, Diameter > 6mm).
   - Rapidly spreading rash or hives.
   - Facial swelling, blistering, or signs of severe infection.
4. You MUST estimate x and y percentages (0 to 100) and a radius (relative size 5 to 30) for each concern so we can render glowing hotspots directly over the image features.

Return your response strictly as a JSON object matching this schema:
{
  "title": "Short descriptive title of findings (e.g. Mild Acne & Dehydration)",
  "healthScore": 0-100,
  "severity": "None" | "Mild" | "Moderate" | "Severe",
  "overallAssessment": "Paragraph summarizing visual characteristics. Must contain a disclaimer.",
  "concerns": [
    {
      "id": "unique-id-string",
      "name": "Acne" | "Pimples" | "Dark spots" | "Hyperpigmentation" | "Rashes" | "Eczema-like appearance" | "Psoriasis-like appearance" | "Dry skin" | "Oily skin" | "Sensitive skin" | "Sunburn" | "Skin redness" | "Allergic reactions" | "Fungal infection-like appearance" | "Ring-shaped rashes" | "Skin irritation" | "Blackheads" | "Whiteheads" | "Rosacea-like redness" | "Wrinkles" | "Fine lines" | "Enlarged pores" | "Skin texture" | "Uneven skin tone" | "Mole monitoring" | "Hair/scalp issues",
      "severity": "Mild" | "Moderate" | "Severe",
      "confidence": 0-100 (probability estimate),
      "description": "Short explanation of why it was highlighted.",
      "x": 0-100 (percentage horizontal position of the blemish center on the image),
      "y": 0-100 (percentage vertical position of the blemish center on the image),
      "radius": 5-35 (size of highlight hotspot)
    }
  ],
  "routine": {
    "morning": [
      { "step": "Cleanse", "product": "Generic product type recommendation", "active": "Recommended key active ingredient" },
      { "step": "Moisturize", "product": "...", "active": "..." },
      { "step": "Protect", "product": "...", "active": "..." }
    ],
    "night": [
      { "step": "Cleanse", "product": "...", "active": "..." },
      { "step": "Treat/Soothe", "product": "...", "active": "..." },
      { "step": "Moisturize", "product": "...", "active": "..." }
    ]
  },
  "lifestyle": [
     "3 to 5 bullet points of general lifestyle advice tailored to the findings (e.g. water, sunscreen, sleep, stress, scratching avoidance)"
  ],
  "emergencyAlert": true/false (true if urgent features are present),
  "emergencyMessage": "Empty string or urgent warning message if emergencyAlert is true.",
  "referralRequired": true/false (true if clinician/dermatologist consult is recommended),
  "referralReason": "Empty string or description of why a professional exam is suggested."
}`;

    const requestBody = {
      contents: [
        {
          parts: [
            { text: `Please analyze this image of the ${bodyArea} area.` },
            {
              inlineData: {
                mimeType: mimeType,
                data: base64Data
              }
            }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1
      },
      systemInstruction: {
        parts: [{ text: systemInstruction }]
      }
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const statusMsg = errorData.error?.message || `HTTP error! Status: ${response.status}`;
        throw new Error(statusMsg);
      }

      const responseData = await response.json();
      const textOutput = responseData.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!textOutput) {
        throw new Error("Empty response returned from Gemini. Please verify your image and try again.");
      }

      const parsedData = JSON.parse(textOutput);
      
      // Inject some client-side defaults if model outputs are slightly off
      if (typeof parsedData.healthScore !== 'number') parsedData.healthScore = 80;
      if (!parsedData.concerns) parsedData.concerns = [];
      if (!parsedData.routine) parsedData.routine = { morning: [], night: [] };
      if (!parsedData.lifestyle) parsedData.lifestyle = [];

      return parsedData;

    } catch (error) {
      console.error("Gemini API Error Details:", error);
      throw new Error(`AI Scan Failed: ${error.message}`);
    }
  }
};
