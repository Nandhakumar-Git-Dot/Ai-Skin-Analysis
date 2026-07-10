/**
 * AI Skin Analysis - Mock Data & Presets
 * Contains preconfigured simulation scenarios, skincare routine configurations,
 * products database, and mock dermatologist chat dialogs.
 */

const SKIN_PRESETS = {
  normal: {
    title: "Normal / Balanced Skin",
    healthScore: 92,
    severity: "None",
    overallAssessment: "Your skin barrier appears healthy and well-hydrated. There are no signs of active inflammation, rashes, or suspicious lesions. Continue your daily maintenance routine and sun protection to sustain these results.",
    concerns: [
      {
        id: "pores-normal",
        name: "Visible Pores",
        severity: "Mild",
        confidence: 88,
        description: "Minimal visibility of pores in the T-zone area, within healthy parameters.",
        x: 50,
        y: 45,
        radius: 12
      },
      {
        id: "texture-normal",
        name: "Smooth Texture",
        severity: "Mild",
        confidence: 94,
        description: "Skin surface is even and smooth with good cellular turnover.",
        x: 35,
        y: 35,
        radius: 15
      }
    ],
    routine: {
      morning: [
        { step: "Cleanse", product: "Gentle Hydrating Cleanser", active: "Glycerin, Ceramides" },
        { step: "Moisturize", product: "Lightweight Daily Lotion", active: "Hyaluronic Acid" },
        { step: "Protect", product: "Broad-Spectrum Sunscreen SPF 30+", active: "Zinc Oxide, Titanium Dioxide" }
      ],
      night: [
        { step: "Double Cleanse", product: "Gentle Hydrating Cleanser", active: "Glycerin" },
        { step: "Treat", product: "Niacinamide 5% Serum (Optional)", active: "Niacinamide (Vitamin B3)" },
        { step: "Moisturize", product: "Barrier Recovery Night Cream", active: "Ceramides, Squalane" }
      ]
    },
    lifestyle: [
      "Maintain 2-3 liters of water intake daily.",
      "Get 7-8 hours of sleep to support cellular regeneration.",
      "Include antioxidant-rich foods like berries, spinach, and nuts in your diet.",
      "Always apply sunscreen 15 minutes before stepping outdoors, even on cloudy days."
    ],
    emergencyAlert: false,
    referralRequired: false
  },

  acne: {
    title: "Acne-Prone & Active Breakout",
    healthScore: 64,
    severity: "Moderate",
    overallAssessment: "Visual analysis shows multiple active inflammatory papules, pustules, and closed comedones primarily concentrated in the T-zone and cheeks. Mild skin redness and uneven texture are observed surrounding the lesions.",
    concerns: [
      {
        id: "acne-pustule-1",
        name: "Active Pimples",
        severity: "Moderate",
        confidence: 92,
        description: "Inflamed raised red bumps with white heads indicating localized bacterial action.",
        x: 42,
        y: 38,
        radius: 10
      },
      {
        id: "acne-comedone-1",
        name: "Blackheads / Whiteheads",
        severity: "Moderate",
        confidence: 85,
        description: "Clogged pores (comedones) visible around the nasal bridge and forehead.",
        x: 51,
        y: 48,
        radius: 8
      },
      {
        id: "acne-redness",
        name: "Skin Redness (Erythema)",
        severity: "Mild",
        confidence: 90,
        description: "Localized inflammation surrounding active acne lesions.",
        x: 35,
        y: 44,
        radius: 20
      },
      {
        id: "pores-enlarged",
        name: "Enlarged Pores",
        severity: "Moderate",
        confidence: 87,
        description: "Dilation of sebaceous glands due to excess sebum production.",
        x: 48,
        y: 53,
        radius: 14
      }
    ],
    routine: {
      morning: [
        { step: "Cleanse", product: "Salicylic Acid Cleanser (2%)", active: "BHA (Salicylic Acid)" },
        { step: "Treat", product: "Niacinamide 10% + Zinc 1% Serum", active: "Niacinamide, Zinc PCA" },
        { step: "Moisturize", product: "Oil-Free Ultra-Light Hydrator", active: "Hyaluronic Acid, Panthenol" },
        { step: "Protect", product: "Matte-Finish Oil-Control Sunscreen SPF 50", active: "Chemical Filters (Oxybenzone-free)" }
      ],
      night: [
        { step: "Cleanse", product: "Gentle Foaming Cleanser", active: "Amino Acids" },
        { step: "Treat", product: "Adapalene Gel (0.1%) or Retinol Serum", active: "Retinoid" },
        { step: "Spot Treat", product: "Benzoyl Peroxide Gel (2.5%) (On active spots)", active: "Benzoyl Peroxide" },
        { step: "Moisturize", product: "Non-Comedogenic Barrier Lotion", active: "Ceramides, Squalane" }
      ]
    },
    lifestyle: [
      "Avoid touching or popping pimples to prevent scarring and deep-tissue infection.",
      "Wash pillowcases at least once a week to minimize oil and bacterial buildup.",
      "Limit high-glycemic foods and dairy products if you notice they trigger breakouts.",
      "Introduce new active products slowly (e.g., Retinol twice a week initially) to avoid irritation."
    ],
    emergencyAlert: false,
    referralRequired: true,
    referralReason: "Dermatologist referral recommended for evaluating topical prescription treatments (e.g., Clindamycin or Tretinoin) if breakouts persist."
  },

  mole: {
    title: "Suspicious Mole / Lesion Monitoring",
    healthScore: 48,
    severity: "Severe",
    overallAssessment: "The visual analysis highlights an irregular pigmented lesion (mole) exhibiting asymmetry, irregular borders, and variable color distributions (shades of dark brown and black). These characteristics require clinical assessment.",
    concerns: [
      {
        id: "mole-atypical",
        name: "Irregular Pigmented Mole",
        severity: "Severe",
        confidence: 95,
        description: "Atypical border, color variation, and size asymmetry. Requires dermoscopic evaluation.",
        x: 62,
        y: 55,
        radius: 25
      },
      {
        id: "hyperpigmentation",
        name: "Dark Spots / Hyperpigmentation",
        severity: "Moderate",
        confidence: 89,
        description: "Sun-induced melanocyte activity in surrounding areas.",
        x: 58,
        y: 38,
        radius: 12
      }
    ],
    routine: {
      morning: [
        { step: "Cleanse", product: "Gentle Creamy Cleanser", active: "Glycerin, Aloe Vera" },
        { step: "Moisturize", product: "Soothing Barrier Cream", active: "Centella Asiatica (Cica), Panthenol" },
        { step: "Protect", product: "Mineral Sunscreen SPF 50 (Crucial)", active: "Zinc Oxide (Non-Nano)" }
      ],
      night: [
        { step: "Cleanse", product: "Gentle Creamy Cleanser", active: "Glycerin" },
        { step: "Moisturize", product: "Ultra-Nourishing Night Balm", active: "Ceramides, Shea Butter" }
      ]
    },
    lifestyle: [
      "Schedule an urgent clinical skin examination with a board-certified dermatologist.",
      "Use the ABCD rule (Asymmetry, Border, Color, Diameter) weekly to inspect this mole.",
      "Minimize direct sun exposure. Wear protective clothing and wide-brimmed hats.",
      "Avoid applying strong chemical peels or exfoliants directly over this mole."
    ],
    emergencyAlert: true,
    emergencyMessage: "This scan has flagged a pigmented lesion exhibiting irregular borders, color variation, or rapid changes. To prevent complications, please seek clinical evaluation by a dermatologist immediately.",
    referralRequired: true,
    referralReason: "Immediate clinical biopsy or dermoscopic examination is necessary to rule out atypical melanocytic hyperplasia or melanoma."
  },

  dryness: {
    title: "Dry Skin & Scalp Dandruff",
    healthScore: 68,
    severity: "Moderate",
    overallAssessment: "The assessment shows signs of cutaneous dehydration (dry skin) accompanied by visible skin flaking, fine lines due to moisture depletion, and localized scalp flaking consistent with mild seborrheic dermatitis (dandruff).",
    concerns: [
      {
        id: "dry-flaking",
        name: "Flaky Skin",
        severity: "Moderate",
        confidence: 91,
        description: "Dehydrated skin layers shedding prematurely on cheeks and nose.",
        x: 32,
        y: 52,
        radius: 15
      },
      {
        id: "scalp-dandruff",
        name: "Dandruff / Flaky Scalp",
        severity: "Moderate",
        confidence: 94,
        description: "Flaking at the hairline and scalp indicating excess yeast or dryness.",
        x: 50,
        y: 15,
        radius: 22
      },
      {
        id: "wrinkles-dehydration",
        name: "Fine Lines (Dehydration)",
        severity: "Mild",
        confidence: 88,
        description: "Superficial fine lines amplified by lack of moisture in the stratum corneum.",
        x: 48,
        y: 32,
        radius: 12
      }
    ],
    routine: {
      morning: [
        { step: "Cleanse", product: "Hydrating Milky Cleanser (or water rinse)", active: "Ceramides, Honey Extract" },
        { step: "Hydrate", product: "Hyaluronic Acid 2% Serum (Apply on damp skin)", active: "Hyaluronic Acid, Vitamin B5" },
        { step: "Moisturize", product: "Rich Nourishing Cream", active: "Squalane, Shea Butter" },
        { step: "Protect", product: "Dewy-Finish Hydrating Sunscreen SPF 45", active: "Organic UV Filters, Glycerin" }
      ],
      night: [
        { step: "Cleanse", product: "Hydrating Milky Cleanser", active: "Ceramides" },
        { step: "Scalp Care", product: "Ketoconazole or Zinc Pyrithione Shampoo (3x / week)", active: "Ketoconazole / Zinc Pyrithione" },
        { step: "Moisturize", product: "Intense Restorative Night Cream", active: "Ceramides NP/AP/EOP, Cholesterol" },
        { step: "Occusal", product: "Facial Oil (1-2 drops) or Ceramide Ointment", active: "Rosehip Seed Oil / Petrolatum" }
      ]
    },
    lifestyle: [
      "Use a humidifier in your bedroom to keep moisture in the air.",
      "Avoid washing your face or scalp with hot water; use lukewarm water instead.",
      "Apply moisturizers within 60 seconds after bathing to lock in hydration.",
      "Gently massage your scalp when shampooing to exfoliate scales, avoiding scratching with nails."
    ],
    emergencyAlert: false,
    referralRequired: false
  },

  rash: {
    title: "Severe Spreading Rash / Allergic Reaction",
    healthScore: 35,
    severity: "Severe",
    overallAssessment: "Visual analysis identifies extensive, confluent, and intensely red (erythematous) skin plaques exhibiting mild swelling (edema) and signs of hives (urticaria). The rapid onset and broad distribution indicate a potential systemic allergic reaction or acute dermatitis.",
    concerns: [
      {
        id: "rash-erythema",
        name: "Confluent Skin Redness",
        severity: "Severe",
        confidence: 96,
        description: "Intense redness covering large surface area with elevated temperature.",
        x: 45,
        y: 48,
        radius: 35
      },
      {
        id: "rash-swelling",
        name: "Severe Swelling & Hives",
        severity: "Severe",
        confidence: 90,
        description: "Edematous raised plaques (wheals) indicating high histamine release.",
        x: 35,
        y: 60,
        radius: 20
      },
      {
        id: "rash-irritation",
        name: "Acute Skin Irritation",
        severity: "Severe",
        confidence: 94,
        description: "Epidermal barrier disruption with active itching and discomfort.",
        x: 58,
        y: 52,
        radius: 25
      }
    ],
    routine: {
      morning: [
        { step: "Cleanse", product: "Colloidal Oatmeal Soothing Wash", active: "Oat Beta-Glucan" },
        { step: "Soothe", product: "Calamine Lotion or OTC Hydrocortisone 1% (Short term)", active: "Calamine / Hydrocortisone" },
        { step: "Moisturize", product: "Hypoallergenic Skin Relief Cream", active: "Colloidal Oatmeal, Shea Butter" }
      ],
      night: [
        { step: "Cleanse", product: "Colloidal Oatmeal Soothing Wash", active: "Colloidal Oatmeal" },
        { step: "Moisturize", product: "Physiogel Hypoallergenic Cream", active: "Palmitamide MEA (PEA), Lipids" }
      ]
    },
    lifestyle: [
      "Avoid scratching the irritated areas to prevent secondary bacterial infection.",
      "Take cool baths with colloidal oatmeal to relieve burning and itching.",
      "Wear loose-fitting, soft cotton clothing to prevent friction.",
      "Conduct a strict patch test of any skincare products and stop all active acids."
    ],
    emergencyAlert: true,
    emergencyMessage: "This scan detects features consistent with a rapidly spreading rash, potential hives, or severe swelling. If you experience difficulty breathing, facial swelling (especially lips or eyelids), fever, or extensive blistering, please contact emergency services or visit an emergency room immediately.",
    referralRequired: true,
    referralReason: "Urgent medical assessment is required to prescribe oral antihistamines, corticosteroids, or identify the underlying allergen/infection."
  }
};

const PRODUCT_DATABASE = [
  {
    id: "fc-1",
    name: "CeraVe Hydrating Facial Cleanser",
    brand: "CeraVe",
    category: "Face cleansers",
    skinTypes: ["Normal", "Dry", "Sensitive"],
    actives: "Ceramides, Hyaluronic Acid",
    medicated: false,
    description: "A gentle, non-foaming wash that cleanses while restoring the skin's protective barrier.",
    price: "$15.99"
  },
  {
    id: "fc-2",
    name: "La Roche-Posay Effaclar Medicated Gel Cleanser",
    brand: "La Roche-Posay",
    category: "Face cleansers",
    skinTypes: ["Oily", "Acne-prone"],
    actives: "2% Salicylic Acid, LHA",
    medicated: true,
    description: "Targeted acne cleanser that removes excess oil and unclogs pores to clear breakouts.",
    price: "$22.99"
  },
  {
    id: "mz-1",
    name: "Neutrogena Hydro Boost Water Gel",
    brand: "Neutrogena",
    category: "Moisturizers",
    skinTypes: ["Normal", "Oily", "Combination"],
    actives: "Hyaluronic Acid",
    medicated: false,
    description: "An oil-free, lightweight gel-cream that instantly absorbs and delivers deep hydration.",
    price: "$18.49"
  },
  {
    id: "mz-2",
    name: "Vanicream Moisturizing Cream",
    brand: "Vanicream",
    category: "Moisturizers",
    skinTypes: ["Dry", "Sensitive", "Eczema-prone"],
    actives: "Purified Water, Petrolatum",
    medicated: false,
    description: "Free of common irritants like dyes, fragrance, parabens, and lanolin. Great for sensitive skin.",
    price: "$14.50"
  },
  {
    id: "ss-1",
    name: "EltaMD UV Clear Broad-Spectrum SPF 46",
    brand: "EltaMD",
    category: "Sunscreens",
    skinTypes: ["Sensitive", "Acne-prone", "Rosacea-prone"],
    actives: "9% Zinc Oxide, 7.5% Octinoxate, Niacinamide",
    medicated: false,
    description: "Dermatologist-favorite mineral-based sunscreen that calms and protects acne-prone skin.",
    price: "$39.00"
  },
  {
    id: "ss-2",
    name: "La Roche-Posay Anthelios Melt-in Milk SPF 60",
    brand: "La Roche-Posay",
    category: "Sunscreens",
    skinTypes: ["Dry", "Normal"],
    actives: "Cell-Ox Shield XL Technology",
    medicated: false,
    description: "Fast-absorbing, non-greasy sunscreen offering high-grade broad spectrum UVA/UVB cover.",
    price: "$26.99"
  },
  {
    id: "sr-1",
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    category: "Serums",
    skinTypes: ["Oily", "Acne-prone"],
    actives: "Niacinamide, Zinc PCA",
    medicated: false,
    description: "A high-strength vitamin and mineral formula to target blemishes and balance sebum.",
    price: "$6.50"
  },
  {
    id: "sr-2",
    name: "SkinCeuticals C E Ferulic",
    brand: "SkinCeuticals",
    category: "Serums",
    skinTypes: ["Normal", "Dry", "Mature"],
    actives: "15% Pure Vitamin C (L-Ascorbic Acid), Vitamin E, Ferulic Acid",
    medicated: false,
    description: "Patented daytime vitamin C antioxidant serum to brighten skin and reduce signs of aging.",
    price: "$182.00"
  },
  {
    id: "ac-1",
    name: "Differin Gel (Adapalene 0.1%)",
    brand: "Galderma",
    category: "Acne treatments",
    skinTypes: ["Acne-prone"],
    actives: "0.1% Adapalene (Retinoid)",
    medicated: true,
    description: "FDA-approved over-the-counter topical retinoid acne treatment to clear and prevent pimples.",
    price: "$16.99"
  },
  {
    id: "hc-1",
    name: "Eucerin Eczema Relief Cream",
    brand: "Eucerin",
    category: "Hydrating creams",
    skinTypes: ["Dry", "Eczema-prone"],
    actives: "Colloidal Oatmeal, Licochalcone, Ceramides",
    medicated: false,
    description: "Clinically proven to soothe dry, itchy, eczema-prone skin.",
    price: "$13.99"
  },
  {
    id: "bl-1",
    name: "Aveeno Daily Moisturizing Body Lotion",
    brand: "Aveeno",
    category: "Body lotions",
    skinTypes: ["Dry", "Normal"],
    actives: "Prebiotic Colloidal Oatmeal",
    medicated: false,
    description: "Locks in moisture for 24 hours to help prevent, protect and nourish dry skin.",
    price: "$11.49"
  }
];

const DOCTOR_DIALOGS = {
  welcome: "Hello! I am Dr. Sarah Adams, your virtual dermatologist consultant. I have loaded your latest AI skin assessment report and uploaded images. How can I help you understand these results today?",
  responses: [
    {
      keywords: ["acne", "pimples", "breakout", "spots"],
      reply: "Based on the report, you have moderate acne breakouts. This is characterized by clogged pores (comedones) and some inflammatory lesions. A good start is using a Salicylic Acid cleanser in the morning and a gentle retinoid like Adapalene at night. Do not squeeze them, as it causes scarring. Would you like me to issue a mock prescription for a clinical-strength topical cream?"
    },
    {
      keywords: ["mole", "spot", "atypical", "cancer", "black spot", "brown spot"],
      reply: "The lesion highlighted in your report shows signs of border asymmetry and varying color. While I cannot make a diagnosis online, this requires a physical examination using a dermatoscope, and potentially a biopsy, to be safe. Please book an in-person visit with a local clinic. I can prepare a referral letter containing your scan report for them. Would you like me to generate that referral?"
    },
    {
      keywords: ["rash", "redness", "itching", "eczema", "swelling", "hives"],
      reply: "Your rash looks active and irritated. If it spread rapidly, please check for fever or swelling in your face. If those are present, seek immediate emergency care. If not, use a soothing colloidal oatmeal wash and stop all active acids/retinols. I can provide a digital prescription for a mild hydrocortisone cream to calm the inflammation. Should I generate this?"
    },
    {
      keywords: ["dry", "flaky", "peeling", "dandruff"],
      reply: "Dry, flaky skin and scalp flakes point to dehydration and potentially mild seborrheic dermatitis. I recommend a rich ceramide cream to rebuild your skin barrier and a ketoconazole shampoo for your hair. Keep your showers lukewarm, as hot water strips natural oils. Let me know if you would like product details."
    },
    {
      keywords: ["prescription", "prescribe", "medication", "medicine"],
      reply: "I can issue a digital prescription layout for your information. For acne, we could prescribe Adapalene 0.3% Gel. For eczema/rash, Hydrocortisone 1% Cream. Please note that this is a simulated prescription for demonstration purposes; you must verify it with a licensed doctor in your region."
    },
    {
      keywords: ["routine", "skincare", "morning", "night", "cleanse"],
      reply: "Your optimal routine consists of three pillars: Cleansing (removing dirt/oil), Hydrating/Moisturizing (barrier protection), and Sun Protection (crucial during active flares). Make sure to always patch test new products behind your ear for 24 hours before applying them fully to your face."
    }
  ],
  fallback: "I understand your concern. While the AI scan offers a visual screening, it cannot replace a doctor's touch and clinical tools. I recommend keeping a weekly photo log of the area to track any changes in size or color, and sharing this directly with a dermatologist. Is there a specific symptom you'd like me to explain?"
};

const REPORT_PRESETS = {
  blood: {
    title: "Comprehensive Metabolic & Lipid Panel",
    type: "Blood Test",
    date: "2026-07-08",
    overallSummary: "Your report indicates overall stable metabolic function, but highlights elevated LDL Cholesterol (bad cholesterol) and slightly low Hemoglobin, which suggests mild iron deficiency. Other kidney, liver, and blood sugar values are within normal reference ranges.",
    healthScore: 78,
    severity: "Mild",
    anomaliesCount: 2,
    values: [
      { name: "Total Cholesterol", value: 240, unit: "mg/dL", reference: "125 - 200", status: "High", explanation: "Total amount of cholesterol in your blood. Elevated levels can increase cardiovascular risk." },
      { name: "LDL Cholesterol", value: 162, unit: "mg/dL", reference: "< 100", status: "High", explanation: "Often called 'bad' cholesterol. Levels above 160 increase plaque buildup in arteries." },
      { name: "HDL Cholesterol", value: 52, unit: "mg/dL", reference: "> 40", status: "Normal", explanation: "Often called 'good' cholesterol. Helps remove bad cholesterol from the bloodstream." },
      { name: "Triglycerides", value: 130, unit: "mg/dL", reference: "< 150", status: "Normal", explanation: "A type of fat in the blood. Normal levels indicate healthy energy storage." },
      { name: "Hemoglobin", value: 11.2, unit: "g/dL", reference: "12.0 - 15.5", status: "Low", explanation: "Protein in red blood cells that carries oxygen. Slightly low levels may lead to fatigue." },
      { name: "Fasting Blood Glucose", value: 92, unit: "mg/dL", reference: "70 - 99", status: "Normal", explanation: "Blood sugar level. Values under 100 mg/dL indicate normal glucose metabolism." },
      { name: "Creatinine", value: 0.85, unit: "mg/dL", reference: "0.60 - 1.10", status: "Normal", explanation: "Kidney waste product. Normal levels show healthy kidney filtration." }
    ],
    questions: [
      "What dietary changes should I prioritize to lower my LDL cholesterol?",
      "Is my low hemoglobin significant enough to warrant iron supplements, or should I change my diet?",
      "When should I repeat this blood test to track my levels?"
    ],
    recommendations: "We recommend incorporating more soluble fiber (oats, beans) and healthy fats (olive oil, avocados) into your diet, while limiting saturated fats. For the low hemoglobin, increase iron-rich foods like spinach, lentils, and lean proteins, and consume them with Vitamin C to enhance absorption. Follow up with your doctor in 6 to 8 weeks."
  },
  xray: {
    title: "Chest Posteroanterior (PA) Radiograph",
    type: "Chest X-Ray",
    date: "2026-07-07",
    overallSummary: "The chest X-ray shows clear lung fields with no signs of pneumonia, fluid buildup (effusion), or abnormal masses. The heart size and shape are within normal clinical limits, and the skeletal structures of the chest wall are intact.",
    healthScore: 95,
    severity: "None",
    anomaliesCount: 0,
    values: [
      { name: "Lung Fields", value: "Clear", unit: "", reference: "Clear", status: "Normal", explanation: "Lungs are filled with air and free of consolidation or fluid shadows." },
      { name: "Cardiothoracic Ratio", value: "0.48", unit: "", reference: "< 0.50", status: "Normal", explanation: "Ratio of heart size to chest width. Normal size rules out cardiomegaly (enlarged heart)." },
      { name: "Pleural Spaces", value: "Sharp Angles", unit: "", reference: "Sharp Angles", status: "Normal", explanation: "The corners of the lung fields are sharp, indicating no fluid accumulation (effusion)." },
      { name: "Bony Thorax", value: "Intact", unit: "", reference: "Intact", status: "Normal", explanation: "Ribs, clavicles, and vertebrae show no fractures or degenerative lesions." }
    ],
    questions: [
      "Does this rule out any pulmonary causes for my occasional cough?",
      "Are there any signs of previous lung infections or scarring?",
      "Are any further imaging studies necessary?"
    ],
    recommendations: "No active follow-up imaging is required. Maintain good cardiovascular health, avoid environmental pollutants/smoke, and consult your doctor if respiratory symptoms (like cough or shortness of breath) persist or worsen."
  },
  mri: {
    title: "Magnetic Resonance Imaging (MRI) - Lumbar Spine",
    type: "Lumbar Spine MRI",
    date: "2026-07-05",
    overallSummary: "The lumbar spine MRI reveals a mild degenerative disc bulge at the L4-L5 level with slight narrowing of the neural passageway (foraminal stenosis). No spinal cord compression or severe nerve root impingement is observed. Other vertebrae are normal.",
    healthScore: 72,
    severity: "Moderate",
    anomaliesCount: 1,
    values: [
      { name: "L4-L5 Disc Space", value: "Bulging (2mm)", unit: "", reference: "Intact", status: "Moderate", explanation: "The cushion between the L4 and L5 vertebrae protrudes slightly, which can occasionally touch adjacent nerves." },
      { name: "Spinal Canal Width", value: "12mm", unit: "", reference: "> 10mm", status: "Normal", explanation: "Space for the spinal cord. Adequate spacing indicates no spinal stenosis." },
      { name: "Vertebral Alignment", value: "Normal Lordosis", unit: "", reference: "Normal Alignment", status: "Normal", explanation: "The natural curve of your lower back is preserved, showing healthy posture alignment." },
      { name: "L5-S1 Disc Space", value: "Intact", unit: "", reference: "Intact", status: "Normal", explanation: "The disc between the last lumbar vertebra and the sacrum is healthy and hydrated." }
    ],
    questions: [
      "Could the L4-L5 disc bulge be the cause of my lower back stiffness or leg tingling?",
      "What physical therapy exercises or stretches should I perform or avoid?",
      "Is any surgical consultation needed, or can we treat this conservatively?"
    ],
    recommendations: "We recommend focusing on core-strengthening exercises, hamstring stretches, and physical therapy. Avoid heavy lifting and high-impact activities during acute flares. Seek a doctor's evaluation if you develop progressive leg weakness, numbness, or loss of bowel/bladder control."
  }
};

const HOSPITAL_DATABASE = [
  {
    id: "hosp-1",
    name: "City Central General Hospital & Trauma Center",
    address: "742 Evergreen Terrace, Downtown Health District",
    phone: "(555) 019-2831",
    distance: "1.2 miles",
    time: "5 mins",
    status: "Open 24/7",
    lat: 12.9716,
    lng: 79.1588,
    directions: [
      "Head North on Main Ave toward Medical Pkwy (0.4 miles).",
      "Turn right onto Emergency Dr (0.5 miles).",
      "Enter the hospital campus; the Emergency Room entrance is on your left (0.3 miles)."
    ]
  },
  {
    id: "hosp-2",
    name: "St. Jude Memorial Medical Center",
    address: "1090 Care Center Boulevard, Northside",
    phone: "(555) 014-9988",
    distance: "3.4 miles",
    time: "12 mins",
    status: "Open 24/7",
    lat: 12.9822,
    lng: 79.1685,
    directions: [
      "Merge onto Route 9 North (2.1 miles).",
      "Take Exit 14 for Care Center Blvd (0.8 miles).",
      "Turn left onto Hospital Road; the main building is straight ahead (0.5 miles)."
    ]
  },
  {
    id: "hosp-3",
    name: "Valley Urgent Care & Clinic",
    address: "405 Wellness Circle, Westside Plaza",
    phone: "(555) 017-7722",
    distance: "2.1 miles",
    time: "8 mins",
    status: "Open 8:00 AM - 10:00 PM",
    lat: 12.9602,
    lng: 79.1452,
    directions: [
      "Head West on Plaza Way toward 5th St (1.0 miles).",
      "Turn left onto Wellness Circle (0.9 miles).",
      "The clinic is located in the Westside Plaza, Suite 104 (0.2 miles)."
    ]
  }
];

const VOICE_DIALOGS = {
  welcome: "Hello, I am your LifeGuard AI Health Assistant. I can analyze your skin scans, explain medical reports, configure reminders, or help you book appointments. How can I help you today?",
  languages: {
    en: "English voice enabled.",
    es: "Voz en español activada. ¿En qué puedo ayudarte?",
    fr: "Voix française activée. Comment puis-je vous aider?",
    de: "Deutsche Stimme aktiviert. Wie kann ich Ihnen helfen?"
  },
  intents: [
    {
      keywords: ["rash", "arm", "skin", "eczema", "itch", "redness", "burn", "bite"],
      reply: "I can review a photo of the affected area and explain what I observe. My assessment is informational only and cannot confirm a diagnosis. If you have fever, severe pain, rapid spreading, or difficulty breathing, seek urgent medical care immediately."
    },
    {
      keywords: ["report", "blood", "x-ray", "mri", "laboratory", "test", "result"],
      reply: "You can upload a digital file or image of your medical report in the Report Analyzer tab. I will scan it, extract important clinical values, and highlight any anomalies outside the normal reference range."
    },
    {
      keywords: ["reminder", "medication", "pill", "remind", "medicine"],
      reply: "I can set up daily reminders for your medications. You can add them directly in your Dashboard under Medicine Reminders. Would you like me to guide you to the dashboard?"
    },
    {
      keywords: ["appointment", "book", "doctor", "specialist", "schedule", "visit"],
      reply: "You can book appointments with a local dermatologist or medical consultant in our Telehealth section. Simply select a date and available time slot to reserve your consultation."
    },
    {
      keywords: ["emergency", "hospitals", "danger", "urgent", "pain", "swelling", "breathing"],
      reply: "This may require urgent medical evaluation. Please call emergency services immediately or visit one of our nearby hospitals like City Central General. GPS directions and navigation are active on the Telehealth tab."
    }
  ],
  fallback: "I understand. I am here to assist with skin analyses, medical reports, and general healthcare queries. Please let me know if you would like to run a scan or discuss your health dashboard."
};

