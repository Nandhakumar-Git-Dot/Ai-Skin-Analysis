/**
 * AI Skin Analysis - Main Application Controller
 * Manages SPA routing, HTML5 webcam streaming, image uploads, AI analysis (mocked/Gemini),
 * history logs, custom SVG charts, doctor consult interactions, and printing templates.
 */

// Application State
// Application State
const state = {
  history: [], // Stores both scans and reports
  settings: {
    liveGemini: false,
    apiKey: ""
  },
  consentChecked: false,
  reportConsentChecked: false,
  currentImageBase64: "",
  currentReportBase64: "",
  activeView: "dashboard-section",
  cameraStream: null,
  activeCall: false,
  chatMessages: [],
  latestScanResult: null,
  latestReportResult: null,
  reminders: [
    { id: "rem-1", name: "Salicylic Acid Cleanser", dosage: "Wash once in morning", time: "08:00", taken: false },
    { id: "rem-2", name: "Barrier Recovery Night Cream", dosage: "Apply thin layer", time: "22:00", taken: false }
  ],
  appointments: [
    { id: "apt-1", doctor: "Dr. Sarah Adams", type: "Telehealth", date: "2026-07-09", slot: "09:00 AM" }
  ],
  voiceActive: false,
  voiceMuted: false,
  voiceRecognition: null,
  selectedHospitalId: null
};

// DOM Elements
const els = {
  navItems: document.querySelectorAll('.nav-item'),
  sections: document.querySelectorAll('.view-section'),
  chkConsent: document.getElementById('chk-user-consent'),
  scanBodyArea: document.getElementById('scan-body-area'),
  simPresetGroup: document.getElementById('simulator-preset-group'),
  simPresetSelector: document.getElementById('sim-preset-selector'),
  viewfinder: document.getElementById('scan-viewfinder'),
  webcamVideo: document.getElementById('webcam-video'),
  laserLine: document.getElementById('scan-laser-line'),
  uploadPreviewBox: document.getElementById('upload-preview-box'),
  fileUploader: document.getElementById('file-uploader'),
  previewIcon: document.getElementById('preview-icon'),
  previewText: document.getElementById('preview-text'),
  imagePreview: document.getElementById('image-preview'),
  btnCameraToggle: document.getElementById('btn-camera-toggle'),
  btnCapture: document.getElementById('btn-capture'),
  btnTriggerScan: document.getElementById('btn-trigger-scan'),
  scanningProgressCard: document.getElementById('scanning-progress-card'),
  scanResultsCard: document.getElementById('scan-results-card'),
  resultsPlaceholder: document.getElementById('results-placeholder'),
  
  // Results details
  emergencyBanner: document.getElementById('emergency-warning-banner'),
  emergencyText: document.getElementById('emergency-warning-text'),
  resTitle: document.getElementById('result-assessment-title'),
  resDate: document.getElementById('result-scan-date'),
  resScoreRing: document.getElementById('result-score-ring'),
  resScoreNum: document.getElementById('result-score-number'),
  resImageWrapper: document.getElementById('image-highlights-wrapper'),
  resMainImage: document.getElementById('result-main-image'),
  resAssessmentText: document.getElementById('result-assessment-text'),
  resTableBody: document.getElementById('results-table-body'),
  resNotes: document.getElementById('result-user-notes'),
  btnSaveScan: document.getElementById('btn-save-scan'),
  btnPrintReport: document.getElementById('btn-print-report'),
  
  // Before vs After
  compareSliderGroup: document.getElementById('compare-slider-group'),
  compareBeforeImg: document.getElementById('compare-before-img'),
  compareAfterImg: document.getElementById('compare-after-img'),
  compareAfterClip: document.getElementById('compare-after-clip'),
  compareRangeInput: document.getElementById('compare-range-input'),
  compareDivider: document.getElementById('compare-handle-divider'),
  
  // Settings Modal
  settingsModal: document.getElementById('settings-modal'),
  btnSettingsToggle: document.getElementById('btn-settings-toggle'),
  btnSettingsClose: document.getElementById('btn-settings-close'),
  btnSettingsCancel: document.getElementById('btn-settings-cancel'),
  btnSettingsSave: document.getElementById('btn-settings-save'),
  chkLiveGemini: document.getElementById('chk-toggle-live-gemini'),
  geminiKeyGroup: document.getElementById('gemini-key-group'),
  geminiApiKey: document.getElementById('gemini-api-key'),
  btnResetApp: document.getElementById('btn-reset-app'),
  apiBadge: document.getElementById('api-mode-badge'),
  badgeText: document.getElementById('badge-text'),
  
  // Advisor view elements
  morningRoutineBox: document.getElementById('morning-routine-box'),
  nightRoutineBox: document.getElementById('night-routine-box'),
  lifestyleList: document.getElementById('lifestyle-suggestions-list'),
  productSlider: document.getElementById('product-slider-wrapper'),

  // History view elements
  historyChartWrapper: document.getElementById('history-chart-wrapper'),
  historyListContainer: document.getElementById('history-list-container'),
  btnClearHistory: document.getElementById('btn-clear-history'),

  // Doctor Consultation view
  btnStartCall: document.getElementById('btn-start-consultation-call'),
  docPlaceholder: document.getElementById('doctor-placeholder-graphic'),
  docVideoFeed: document.getElementById('doctor-video-feed'),
  userThumbnailBox: document.getElementById('user-thumbnail-box'),
  userVideoThumbnail: document.getElementById('user-video-thumbnail'),
  callOverlay: document.getElementById('video-call-status-overlay'),
  callControls: document.getElementById('video-call-controls-bar'),
  btnCallShareReport: document.getElementById('btn-call-share-report'),
  btnCallShareImage: document.getElementById('btn-call-share-image'),
  btnCallPrescribe: document.getElementById('btn-call-prescribe'),
  btnCallHangup: document.getElementById('btn-call-hangup'),
  btnBookAppointment: document.getElementById('btn-book-appointment'),
  bookingDate: document.getElementById('booking-date'),
  bookingSlot: document.getElementById('booking-slot'),
  chatContainer: document.getElementById('chat-messages-container'),
  chatUserInput: document.getElementById('chat-user-input'),
  btnChatSend: document.getElementById('btn-chat-send'),

  // Prescription Modal
  prescriptionModal: document.getElementById('prescription-modal'),
  btnPrescClose: document.getElementById('btn-prescription-close'),
  prescDiagnosis: document.getElementById('presc-diagnosis'),
  prescMedication: document.getElementById('presc-medication'),

  // Report Modal
  reportModal: document.getElementById('print-report-modal'),
  btnReportClose: document.getElementById('btn-report-close'),
  btnTriggerPrint: document.getElementById('btn-trigger-print'),
  reportIdText: document.getElementById('report-id-text'),
  reportDateText: document.getElementById('report-date-text'),
  reportImage: document.getElementById('report-image'),
  reportBodyArea: document.getElementById('report-body-area'),
  reportScore: document.getElementById('report-score'),
  reportSeverity: document.getElementById('report-severity'),
  reportAssessmentSummary: document.getElementById('report-assessment-summary'),
  reportLabelTitle: document.getElementById('report-label-title'),
  reportFindingsList: document.getElementById('report-findings-list'),
  reportAmList: document.getElementById('report-am-list'),
  reportPmList: document.getElementById('report-pm-list'),
  reportLifestyleList: document.getElementById('report-lifestyle-list'),
  reportReferralBlock: document.getElementById('report-referral-block'),
  reportReferralReason: document.getElementById('report-referral-reason'),

  // Dashboard elements
  dashOverallScoreBadge: document.getElementById('dash-overall-score-badge'),
  dashOverallScoreTxt: document.getElementById('dash-overall-score-txt'),
  dashOverallStatus: document.getElementById('dash-overall-status'),
  dashSkinScoreTxt: document.getElementById('dash-skin-score-txt'),
  dashSkinStatus: document.getElementById('dash-skin-status'),
  dashSkinScanCount: document.getElementById('dash-skin-scan-count'),
  dashReportScoreTxt: document.getElementById('dash-report-score-txt'),
  dashReportStatus: document.getElementById('dash-report-status'),
  dashReportCount: document.getElementById('dash-report-count'),
  remindersList: document.getElementById('reminders-list'),
  dashAppointmentsList: document.getElementById('dashboard-appointments-list'),
  dashRecentScreeningsGrid: document.getElementById('dash-recent-screenings-grid'),
  pillTodayCount: document.getElementById('pill-today-count'),
  remindMedName: document.getElementById('remind-med-name'),
  remindMedDosage: document.getElementById('remind-med-dosage'),
  remindMedTime: document.getElementById('remind-med-time'),
  btnAddReminder: document.getElementById('btn-add-reminder'),

  // Report Analyzer elements
  chkReportConsent: document.getElementById('chk-report-consent'),
  reportCategory: document.getElementById('report-category'),
  reportPresetSelector: document.getElementById('report-preset-selector'),
  reportUploadBox: document.getElementById('report-upload-box'),
  reportFileUploader: document.getElementById('report-file-uploader'),
  reportPreviewIcon: document.getElementById('report-preview-icon'),
  reportPreviewText: document.getElementById('report-preview-text'),
  reportFileNameDisplay: document.getElementById('report-file-name-display'),
  btnTriggerReportScan: document.getElementById('btn-trigger-report-scan'),
  reportProgressCard: document.getElementById('report-progress-card'),
  reportResultsCard: document.getElementById('report-results-card'),
  reportResultsPlaceholder: document.getElementById('report-results-placeholder'),
  repResultTitle: document.getElementById('rep-result-title'),
  repResultDate: document.getElementById('rep-result-date'),
  repScoreRing: document.getElementById('rep-score-ring'),
  repScoreNumber: document.getElementById('rep-score-number'),
  repSummaryText: document.getElementById('rep-summary-text'),
  repTableBody: document.getElementById('rep-table-body'),
  repRecText: document.getElementById('rep-rec-text'),
  repQuestionsList: document.getElementById('rep-questions-list'),
  btnSaveReport: document.getElementById('btn-save-report'),
  btnPrintReportRep: document.getElementById('btn-print-report-rep'),

  // Emergency & GPS elements
  btnEmergencyCall: document.getElementById('btn-emergency-call'),
  btnAlertFamily: document.getElementById('btn-alert-family'),
  emergencyAlertSent: document.getElementById('emergency-alert-sent'),
  hospitalsList: document.getElementById('hospitals-list'),
  gpsRouteLine: document.getElementById('gps-route-line'),
  hospMapPin: document.getElementById('hosp-map-pin'),
  gpsNavigationText: document.getElementById('gps-navigation-text'),
  gpsLatitudeTxt: document.getElementById('gps-latitude-txt'),
  gpsLongitudeTxt: document.getElementById('gps-longitude-txt'),

  // Voice Assistant elements
  btnVoiceAssistantTrigger: document.getElementById('btn-voice-assistant-trigger'),
  voiceAssistantPanel: document.getElementById('voice-assistant-panel'),
  voiceStatusIndicator: document.getElementById('voice-status-indicator'),
  voiceLangSelect: document.getElementById('voice-lang-select'),
  btnVoiceMute: document.getElementById('btn-voice-mute'),
  voiceMuteIcon: document.getElementById('voice-mute-icon'),
  btnVoiceClose: document.getElementById('btn-voice-close'),
  voiceTranscripts: document.getElementById('voice-transcripts'),
  voiceWavesVisualizer: document.getElementById('voice-waves-visualizer'),
  btnVoiceMicActive: document.getElementById('btn-voice-mic-active')
};

// Initialize Application
function init() {
  loadData();
  setupEventListeners();
  updateView("dashboard-section");
  renderHistory();
  initAdvisorEmptyState();
  initChatEmptyState();
  renderDashboard();
  renderHospitals();
  initVoiceAssistant();

  // Set default calendar date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  els.bookingDate.value = tomorrow.toISOString().split('T')[0];
}

// Load configurations and history from LocalStorage
function loadData() {
  try {
    const storedHistory = localStorage.getItem("derma_ai_scans");
    if (storedHistory) {
      state.history = JSON.parse(storedHistory);
    } else {
      state.history = [];
    }

    const storedReminders = localStorage.getItem("derma_ai_reminders");
    if (storedReminders) {
      state.reminders = JSON.parse(storedReminders);
    }

    const storedApts = localStorage.getItem("derma_ai_appointments");
    if (storedApts) {
      state.appointments = JSON.parse(storedApts);
    }

    const storedSettings = localStorage.getItem("derma_ai_settings");
    if (storedSettings) {
      state.settings = JSON.parse(storedSettings);
      els.chkLiveGemini.checked = state.settings.liveGemini;
      els.geminiApiKey.value = state.settings.apiKey || "";
      if (state.settings.liveGemini) {
        els.geminiKeyGroup.style.display = "block";
        els.simPresetGroup.style.display = "none";
        els.apiBadge.classList.add("live-mode");
        els.badgeText.innerText = "Gemini Live Mode";
      }
    }
  } catch (e) {
    console.error("Error loading LocalStorage configurations", e);
  }
}

// Save data to LocalStorage
function saveData() {
  try {
    localStorage.setItem("derma_ai_scans", JSON.stringify(state.history));
    localStorage.setItem("derma_ai_settings", JSON.stringify(state.settings));
    localStorage.setItem("derma_ai_reminders", JSON.stringify(state.reminders));
    localStorage.setItem("derma_ai_appointments", JSON.stringify(state.appointments));
  } catch (e) {
    console.error("Error saving data to LocalStorage", e);
  }
}

// Router: Swap Views
function updateView(targetId) {
  state.activeView = targetId;
  els.sections.forEach(sec => {
    if (sec.id === targetId) {
      sec.classList.add("active");
    } else {
      sec.classList.remove("active");
    }
  });

  els.navItems.forEach(item => {
    if (item.getAttribute("data-target") === targetId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Camera cleanup if switching away from scan view
  if (targetId !== "scan-section" && state.cameraStream) {
    stopCamera();
  }

  // View specific render triggers
  if (targetId === "dashboard-section") {
    renderDashboard();
  } else if (targetId === "report-section") {
    renderReportTab();
  } else if (targetId === "history-section") {
    renderHistory();
  } else if (targetId === "advisor-section") {
    renderAdvisor();
  }
}

// Event Listeners
function setupEventListeners() {
  // Navigation sidebar
  els.navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const target = item.getAttribute("data-target");
      updateView(target);
    });
  });

  // Settings Modal controls
  els.btnSettingsToggle.addEventListener("click", () => {
    els.settingsModal.classList.add("active");
  });

  const closeSettings = () => {
    els.settingsModal.classList.remove("active");
    els.chkLiveGemini.checked = state.settings.liveGemini;
    els.geminiApiKey.value = state.settings.apiKey || "";
  };

  els.btnSettingsClose.addEventListener("click", closeSettings);
  els.btnSettingsCancel.addEventListener("click", closeSettings);

  els.chkLiveGemini.addEventListener("change", (e) => {
    if (e.target.checked) {
      els.geminiKeyGroup.style.display = "block";
    } else {
      els.geminiKeyGroup.style.display = "none";
    }
  });

  els.btnSettingsSave.addEventListener("click", () => {
    const isLive = els.chkLiveGemini.checked;
    const apiKey = els.geminiApiKey.value.trim();

    if (isLive && !apiKey) {
      alert("Please enter a valid Gemini API Key to enable Live Mode, or turn off Live Mode.");
      return;
    }

    state.settings.liveGemini = isLive;
    state.settings.apiKey = apiKey;
    saveData();

    if (isLive) {
      els.simPresetGroup.style.display = "none";
      els.apiBadge.classList.add("live-mode");
      els.badgeText.innerText = "Gemini Live Mode";
    } else {
      els.simPresetGroup.style.display = "block";
      els.apiBadge.classList.remove("live-mode");
      els.badgeText.innerText = "Simulation Mode";
    }

    els.settingsModal.classList.remove("active");
  });

  // Reset Application Data
  els.btnResetApp.addEventListener("click", () => {
    if (confirm("Are you sure you want to permanently delete all scans and reset settings?")) {
      localStorage.removeItem("derma_ai_scans");
      localStorage.removeItem("derma_ai_settings");
      state.history = [];
      state.settings = { liveGemini: false, apiKey: "" };
      els.chkLiveGemini.checked = false;
      els.geminiApiKey.value = "";
      els.simPresetGroup.style.display = "block";
      els.apiBadge.classList.remove("live-mode");
      els.badgeText.innerText = "Simulation Mode";
      
      // Reset UI Elements
      state.currentImageBase64 = "";
      els.imagePreview.src = "#";
      els.imagePreview.style.display = "none";
      els.previewIcon.style.display = "block";
      els.previewText.style.display = "block";
      els.btnTriggerScan.disabled = true;
      els.resultsPlaceholder.style.display = "flex";
      els.scanResultsCard.style.display = "none";
      els.chkConsent.checked = false;
      
      renderHistory();
      initAdvisorEmptyState();
      initChatEmptyState();
      alert("Application state has been reset successfully.");
    }
  });

  // Privacy Consent Change
  els.chkConsent.addEventListener("change", (e) => {
    state.consentChecked = e.target.checked;
    validateScanPrerequisites();
  });

  // Upload Box file selection
  els.uploadPreviewBox.addEventListener("click", () => {
    // Only upload if camera is not running
    if (!state.cameraStream) {
      els.fileUploader.click();
    }
  });

  els.fileUploader.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        state.currentImageBase64 = event.target.result;
        els.imagePreview.src = state.currentImageBase64;
        els.imagePreview.style.display = "block";
        els.previewIcon.style.display = "none";
        els.previewText.style.display = "none";
        validateScanPrerequisites();
      };
      reader.readAsDataURL(file);
    }
  });

  // Camera stream controls
  els.btnCameraToggle.addEventListener("click", () => {
    if (state.cameraStream) {
      stopCamera();
    } else {
      startCamera();
    }
  });

  els.btnCapture.addEventListener("click", () => {
    captureSnapshot();
  });

  // Trigger scan action
  els.btnTriggerScan.addEventListener("click", () => {
    executeScanAnalysis();
  });

  // Save Scan Result to history
  els.btnSaveScan.addEventListener("click", () => {
    saveCurrentScan();
  });

  // Open PDF / Printable Report Modal
  els.btnPrintReport.addEventListener("click", () => {
    populateReportModal();
    els.reportModal.classList.add("active");
  });

  els.btnReportClose.addEventListener("click", () => {
    els.reportModal.classList.remove("active");
  });

  // Native Browser Print Dialog
  els.btnTriggerPrint.addEventListener("click", () => {
    window.print();
  });

  // Before vs After slider drag handle binding
  els.compareRangeInput.addEventListener("input", (e) => {
    const val = e.target.value;
    els.compareAfterClip.style.setProperty("--compare-pos", `${val}%`);
    els.compareDivider.style.setProperty("--compare-pos", `${val}%`);
  });

  // Clear History
  els.btnClearHistory.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete all historic scans permanently? This cannot be undone.")) {
      state.history = [];
      saveData();
      renderHistory();
      alert("All records deleted.");
    }
  });

  // Consultation video controls
  els.btnStartCall.addEventListener("click", () => {
    if (!state.activeCall) {
      startConsultationCall();
    }
  });

  els.btnCallHangup.addEventListener("click", () => {
    endConsultationCall();
  });

  els.btnCallShareReport.addEventListener("click", () => {
    shareReportInChat();
  });

  els.btnCallShareImage.addEventListener("click", () => {
    shareImageInChat();
  });

  els.btnCallPrescribe.addEventListener("click", () => {
    openPrescriptionModal();
  });

  els.btnPrescClose.addEventListener("click", () => {
    els.prescriptionModal.classList.remove("active");
  });

  // Booking schedule simulation
  els.btnBookAppointment.addEventListener("click", () => {
    const dateVal = els.bookingDate.value;
    const selectSlot = els.bookingSlot.options[els.bookingSlot.selectedIndex].text;
    if (!dateVal) {
      alert("Please select a date for the appointment.");
      return;
    }
    
    // Add to appointments state
    const newApt = {
      id: "apt_" + Date.now(),
      doctor: selectSlot.split(" - ")[1].split(" (")[0],
      type: selectSlot.includes("Telehealth") ? "Telehealth" : "In-clinic",
      date: dateVal,
      slot: selectSlot.split(" - ")[0]
    };
    state.appointments.push(newApt);
    saveData();
    renderDashboard();
    
    alert(`Appointment successfully booked!\nDate: ${dateVal}\nSlot: ${selectSlot}\n\nWe have shared your screening history with the specialist.`);
  });

  // Interactive Chat elements
  els.btnChatSend.addEventListener("click", () => {
    sendMessageToDoctor();
  });

  els.chatUserInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      sendMessageToDoctor();
    }
  });

  // Dashboard medication reminders
  els.btnAddReminder.addEventListener("click", () => {
    addReminder();
  });

  // Report Analyzer event listeners
  els.chkReportConsent.addEventListener("change", (e) => {
    state.reportConsentChecked = e.target.checked;
    validateReportPrerequisites();
  });

  els.reportUploadBox.addEventListener("click", () => {
    els.reportFileUploader.click();
  });

  els.reportFileUploader.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      els.reportFileNameDisplay.innerText = file.name;
      els.reportFileNameDisplay.style.display = "block";
      els.reportPreviewIcon.style.display = "none";
      els.reportPreviewText.style.display = "none";
      
      const reader = new FileReader();
      reader.onload = (event) => {
        state.currentReportBase64 = event.target.result;
        validateReportPrerequisites();
      };
      reader.readAsDataURL(file);
    }
  });

  els.btnTriggerReportScan.addEventListener("click", () => {
    executeReportAnalysis();
  });

  els.btnSaveReport.addEventListener("click", () => {
    saveCurrentReport();
  });

  els.btnPrintReportRep.addEventListener("click", () => {
    window.print();
  });

  // Emergency elements
  els.btnAlertFamily.addEventListener("click", () => {
    alertEmergencyFamily();
  });

  // Voice Assistant elements
  els.btnVoiceAssistantTrigger.addEventListener("click", () => {
    toggleVoiceAssistant();
  });

  els.btnVoiceClose.addEventListener("click", () => {
    toggleVoiceAssistant(false);
  });

  els.btnVoiceMute.addEventListener("click", () => {
    toggleVoiceMute();
  });

  els.btnVoiceMicActive.addEventListener("click", () => {
    startVoiceListening();
  });

  els.voiceLangSelect.addEventListener("change", (e) => {
    const code = e.target.value.split('-')[0];
    const spoken = VOICE_DIALOGS.languages[code] || "Language configured.";
    speakVoiceAssistant(spoken);
  });
}

// Start Camera Stream
async function startCamera() {
  try {
    const constraints = {
      video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false
    };

    state.cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
    els.webcamVideo.srcObject = state.cameraStream;
    
    // UI adjustment
    els.viewfinder.style.display = "block";
    els.uploadPreviewBox.style.display = "none";
    els.btnCapture.style.display = "inline-flex";
    els.btnCameraToggle.innerHTML = '<i class="fa-solid fa-video-slash"></i> Stop Camera';
    
    state.currentImageBase64 = "";
    validateScanPrerequisites();
  } catch (err) {
    console.error("Camera access failed:", err);
    alert("Unable to open device camera. Please upload an image or check permissions.");
  }
}

// Stop Camera Stream
function stopCamera() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach(track => track.stop());
    state.cameraStream = null;
  }
  
  els.webcamVideo.srcObject = null;
  els.viewfinder.style.display = "none";
  els.uploadPreviewBox.style.display = "flex";
  els.btnCapture.style.display = "none";
  els.btnCameraToggle.innerHTML = '<i class="fa-solid fa-camera"></i> Start Camera';
  
  validateScanPrerequisites();
}

// Capture photo from video stream
function captureSnapshot() {
  if (!state.cameraStream) return;

  const canvas = document.createElement("canvas");
  canvas.width = els.webcamVideo.videoWidth || 640;
  canvas.height = els.webcamVideo.videoHeight || 480;
  
  const ctx = canvas.getContext("2d");
  // Mirror snapshot just like video stream
  ctx.translate(canvas.width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(els.webcamVideo, 0, 0, canvas.width, canvas.height);
  
  state.currentImageBase64 = canvas.toDataURL("image/jpeg");
  els.imagePreview.src = state.currentImageBase64;
  
  stopCamera();
  
  els.imagePreview.style.display = "block";
  els.previewIcon.style.display = "none";
  els.previewText.style.display = "none";
  
  validateScanPrerequisites();
}

// Ensure user has uploaded/captured and accepted privacy checkboxes
function validateScanPrerequisites() {
  const hasImage = !!state.currentImageBase64;
  const hasConsent = state.consentChecked;

  els.btnTriggerScan.disabled = !(hasImage && hasConsent);
}

// Run the core analysis scanning engine
async function executeScanAnalysis() {
  if (!state.currentImageBase64 || !state.consentChecked) return;

  // UI status update
  els.resultsPlaceholder.style.display = "none";
  els.scanResultsCard.style.display = "none";
  els.scanningProgressCard.style.display = "block";
  els.laserLine.style.display = "block";

  // If camera was running, turn off
  if (state.cameraStream) {
    stopCamera();
  }

  // 2.5 second simulated processing delay
  setTimeout(async () => {
    try {
      const area = els.scanBodyArea.value;

      if (state.settings.liveGemini && state.settings.apiKey) {
        // Run real Gemini API
        const base64Clean = state.currentImageBase64.replace(/^data:image\/\w+;base64,/, "");
        const mime = state.currentImageBase64.substring(state.currentImageBase64.indexOf(":") + 1, state.currentImageBase64.indexOf(";"));
        
        state.latestScanResult = await GEMINI_API.analyzeImage(base64Clean, mime, state.settings.apiKey, area);
      } else {
        // Run simulation preset
        const presetKey = els.simPresetSelector.value;
        // Deep copy simulator preset
        const rawPreset = SKIN_PRESETS[presetKey];
        state.latestScanResult = JSON.parse(JSON.stringify(rawPreset));
      }

      displayScanResults();

    } catch (err) {
      alert(err.message);
      els.resultsPlaceholder.style.display = "flex";
      els.scanningProgressCard.style.display = "none";
    } finally {
      els.laserLine.style.display = "none";
    }
  }, 2500);
}

// Populate and render AI outputs
function displayScanResults() {
  els.scanningProgressCard.style.display = "none";
  els.scanResultsCard.style.display = "block";

  const data = state.latestScanResult;
  const score = data.healthScore;

  // Set health score ring value
  els.resScoreRing.style.setProperty("--score-value", score);
  els.resScoreNum.innerText = score;

  // Classify score colors
  els.resScoreRing.className = "score-fill-ring " + (score >= 85 ? "good" : score >= 60 ? "fair" : "poor");

  // Title / Dates
  els.resTitle.innerText = data.title;
  els.resDate.innerText = `Scanned area: ${els.scanBodyArea.value} | Date: ${new Date().toLocaleDateString()}`;

  // Image and hotspots
  els.resMainImage.src = state.currentImageBase64;
  
  // Clear old hotspot markers
  const markers = els.resImageWrapper.querySelectorAll('.hotspot-marker');
  markers.forEach(m => m.remove());

  // Render hotspot markers
  data.concerns.forEach(con => {
    const marker = document.createElement('div');
    marker.className = `hotspot-marker ${con.severity.toLowerCase()}`;
    marker.style.left = `${con.x}%`;
    marker.style.top = `${con.y}%`;
    
    marker.innerHTML = `
      <div class="hotspot-inner"></div>
      <div class="hotspot-pulse"></div>
      <div class="hotspot-tooltip">
        <div class="tooltip-title">
          <span>${con.name}</span>
          <span class="severity-tag ${con.severity.toLowerCase()}">${con.severity}</span>
        </div>
        <p style="color: var(--text-secondary); font-size: 0.75rem; margin-top: 0.25rem;">${con.description}</p>
        <div style="font-size: 0.7rem; color: var(--accent-cyan); margin-top: 0.35rem; text-align: right;">
          Confidence: ${con.confidence}%
        </div>
      </div>
    `;
    els.resImageWrapper.appendChild(marker);
  });

  // Assessments text
  els.resAssessmentText.innerText = data.overallAssessment;

  // Dynamic characteristics rows
  els.resTableBody.innerHTML = "";
  if (data.concerns.length === 0) {
    els.resTableBody.innerHTML = '<tr><td colspan="3" style="padding: 1rem; text-align: center; color: var(--text-muted);">No skin concerns detected. Keep up your routine!</td></tr>';
  } else {
    data.concerns.forEach(con => {
      const row = document.createElement("tr");
      row.style.borderBottom = "1px solid var(--glass-border)";
      row.innerHTML = `
        <td style="padding: 0.5rem 0.75rem;"><strong>${con.name}</strong><br><span style="font-size: 0.75rem; color: var(--text-muted);">${con.description}</span></td>
        <td style="padding: 0.5rem 0.75rem;"><span class="severity-tag ${con.severity.toLowerCase()}">${con.severity}</span></td>
        <td style="padding: 0.5rem 0.75rem;">${con.confidence}%</td>
      `;
      els.resTableBody.appendChild(row);
    });
  }

  // Emergency Alert check
  if (data.emergencyAlert) {
    els.emergencyBanner.style.display = "flex";
    els.emergencyText.innerText = data.emergencyMessage;
    // Highlight alert modal immediately
    alert(`[EMERGENCY SKIN ALERT]:\n\n${data.emergencyMessage}`);
  } else {
    els.emergencyBanner.style.display = "none";
  }

  // Before vs After Slider configuration
  // Find a prior scan in history of the same body area
  const area = els.scanBodyArea.value;
  const previousScan = state.history
    .filter(item => item.bodyArea === area)
    .sort((a,b) => new Date(b.date) - new Date(a.date))[0];

  if (previousScan) {
    els.compareSliderGroup.style.display = "block";
    els.compareBeforeImg.src = previousScan.image;
    els.compareAfterImg.src = state.currentImageBase64;
    
    // Set slider middle position
    els.compareRangeInput.value = 50;
    els.compareAfterClip.style.setProperty("--compare-pos", "50%");
    els.compareDivider.style.setProperty("--compare-pos", "50%");
  } else {
    els.compareSliderGroup.style.display = "none";
  }

  // Reset notes field
  els.resNotes.value = "";

  // Auto update active skincare advice immediately
  renderAdvisor();
}

// Save Current Scan Report to History Array
function saveCurrentScan() {
  if (!state.latestScanResult) return;

  const notes = els.resNotes.value.trim();
  const newRecord = {
    id: "scan_" + Date.now(),
    date: new Date().toISOString(),
    bodyArea: els.scanBodyArea.value,
    image: state.currentImageBase64,
    preset: state.settings.liveGemini ? "gemini_live" : els.simPresetSelector.value,
    userNotes: notes,
    result: state.latestScanResult
  };

  state.history.push(newRecord);
  saveData();

  alert("Skin scan report has been saved to your timeline!");
  renderHistory();
}

// Generate printable modal structures
function populateReportModal() {
  if (!state.latestScanResult) return;

  const data = state.latestScanResult;
  
  els.reportIdText.innerText = "R-" + Math.floor(100000 + Math.random() * 900000);
  els.reportDateText.innerText = new Date().toLocaleDateString();
  els.reportImage.src = state.currentImageBase64;
  els.reportScore.innerText = data.healthScore;
  els.reportScore.className = (data.healthScore >= 85 ? "good" : data.healthScore >= 60 ? "fair" : "poor");
  
  els.reportSeverity.innerText = `${data.severity} Severity`;
  els.reportSeverity.className = "severity-tag " + data.severity.toLowerCase();

  els.reportAssessmentSummary.innerText = data.overallAssessment;
  els.reportLabelTitle.innerText = data.title;
  els.reportBodyArea.innerText = els.scanBodyArea.value;

  // Findings tags
  els.reportFindingsList.innerHTML = "";
  if (data.concerns.length === 0) {
    els.reportFindingsList.innerHTML = '<span class="severity-tag mild">No concerns detected</span>';
  } else {
    data.concerns.forEach(c => {
      const tag = document.createElement("span");
      tag.className = "severity-tag " + c.severity.toLowerCase();
      tag.innerText = `${c.name} (${c.severity})`;
      els.reportFindingsList.appendChild(tag);
    });
  }

  // routines
  els.reportAmList.innerHTML = "";
  data.routine.morning.forEach(r => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${r.step}:</strong> ${r.product} (${r.active})`;
    els.reportAmList.appendChild(li);
  });

  els.reportPmList.innerHTML = "";
  data.routine.night.forEach(r => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${r.step}:</strong> ${r.product} (${r.active})`;
    els.reportPmList.appendChild(li);
  });

  // lifestyle
  els.reportLifestyleList.innerHTML = "";
  data.lifestyle.forEach(l => {
    const li = document.createElement("li");
    li.innerText = l;
    els.reportLifestyleList.appendChild(li);
  });

  // referral recommendation
  if (data.referralRequired) {
    els.reportReferralBlock.style.display = "block";
    els.reportReferralReason.innerText = data.referralReason || "Dermatologist review recommended for atypical concerns.";
  } else {
    els.reportReferralBlock.style.display = "none";
  }
}

// Generate Personalized Skincare Advisor Views
function renderAdvisor() {
  const data = state.latestScanResult;
  if (!data) {
    initAdvisorEmptyState();
    return;
  }

  // Render Morning Routine
  els.morningRoutineBox.innerHTML = "";
  data.routine.morning.forEach((r, idx) => {
    const card = document.createElement("div");
    card.className = "routine-card";
    card.innerHTML = `
      <div class="routine-step">${idx + 1}</div>
      <div class="routine-details">
        <h4>${r.step}</h4>
        <p>${r.product}</p>
        <div class="routine-actives"><i class="fa-solid fa-flask"></i> Actives: ${r.active}</div>
      </div>
    `;
    els.morningRoutineBox.appendChild(card);
  });

  // Render Night Routine
  els.nightRoutineBox.innerHTML = "";
  data.routine.night.forEach((r, idx) => {
    const card = document.createElement("div");
    card.className = "routine-card";
    card.innerHTML = `
      <div class="routine-step">${idx + 1}</div>
      <div class="routine-details">
        <h4>${r.step}</h4>
        <p>${r.product}</p>
        <div class="routine-actives"><i class="fa-solid fa-flask"></i> Actives: ${r.active}</div>
      </div>
    `;
    els.nightRoutineBox.appendChild(card);
  });

  // Render Lifestyle Suggestions
  els.lifestyleList.innerHTML = "";
  data.lifestyle.forEach(l => {
    const li = document.createElement("li");
    li.style.display = "flex";
    li.style.gap = "0.75rem";
    li.style.fontSize = "0.9rem";
    li.style.lineHeight = "1.4";
    li.innerHTML = `
      <i class="fa-solid fa-circle-check" style="color: var(--accent-green); margin-top: 0.15rem;"></i>
      <span>${l}</span>
    `;
    els.lifestyleList.appendChild(li);
  });

  // Filter & Render product recommendations matching skin profile
  els.productSlider.innerHTML = "";
  
  // Extract search tags (e.g. skin types, categories) based on findings
  let targetSkinTypes = ["Normal"];
  let targetCategoryKeywords = [];

  if (data.title.toLowerCase().includes("acne")) {
    targetSkinTypes.push("Acne-prone", "Oily");
    targetCategoryKeywords.push("Face cleansers", "Serums", "Acne treatments");
  } else if (data.title.toLowerCase().includes("dry") || data.title.toLowerCase().includes("dandruff")) {
    targetSkinTypes.push("Dry", "Sensitive", "Eczema-prone");
    targetCategoryKeywords.push("Moisturizers", "Hydrating creams", "Body lotions");
  } else if (data.title.toLowerCase().includes("rash") || data.title.toLowerCase().includes("mole")) {
    targetSkinTypes.push("Sensitive", "Eczema-prone");
    targetCategoryKeywords.push("Moisturizers", "Hydrating creams", "Sunscreens");
  }

  const filteredProducts = PRODUCT_DATABASE.filter(p => {
    const matchesSkin = p.skinTypes.some(t => targetSkinTypes.includes(t));
    return matchesSkin;
  });

  filteredProducts.forEach(prod => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <div class="product-cat">${prod.category}</div>
        <div class="product-name" title="${prod.name}">${prod.name}</div>
        <div class="product-actives-tag"><i class="fa-solid fa-flask"></i> ${prod.actives}</div>
        <p style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.35; margin-bottom: 1rem;">
          ${prod.description}
        </p>
      </div>
      <div class="product-footer">
        <span class="product-price">${prod.price}</span>
        ${prod.medicated ? '<span class="severity-tag moderate" style="font-size:0.6rem;">Medicated</span>' : ''}
      </div>
    `;
    els.productSlider.appendChild(card);
  });

  if (filteredProducts.length === 0) {
    els.productSlider.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">No product recommendations at this time.</p>';
  }
}

function initAdvisorEmptyState() {
  els.morningRoutineBox.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 2rem;">Please scan your skin first to receive personalized routines.</p>';
  els.nightRoutineBox.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 2rem;">Please scan your skin first to receive personalized routines.</p>';
  els.lifestyleList.innerHTML = '<li style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 2rem;">No recommendations generated yet.</li>';
  els.productSlider.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 2rem; width: 100%;">Upload a scan to filter suitable products.</p>';
}

// Generate Timeline SVG Chart & Logs
function renderHistory() {
  els.historyListContainer.innerHTML = "";

  if (state.history.length === 0) {
    els.historyListContainer.innerHTML = '<div style="text-align: center; padding: 3rem; color: var(--text-muted); border: 1px dashed var(--glass-border); border-radius: 8px;">No historic scans found. Make your first scan today!</div>';
    els.historyChartWrapper.innerHTML = '<div style="margin: auto; color: var(--text-muted); font-size: 0.9rem;">No historic data points available for charting.</div>';
    return;
  }

  // Sort scans chronological
  const sortedScans = [...state.history].sort((a,b) => new Date(a.date) - new Date(b.date));

  // Build SVG Chart
  drawSvgChart(sortedScans);

  // Render Log Rows (Newest first)
  const listScans = [...state.history].sort((a,b) => new Date(b.date) - new Date(a.date));
  listScans.forEach(item => {
    const row = document.createElement("div");
    row.className = "history-item";
    row.innerHTML = `
      <div style="display: flex; align-items: center;">
        <img class="history-img-thumb" src="${item.image}" alt="Scan thumb">
        <div class="history-info">
          <div class="history-date">${new Date(item.date).toLocaleDateString()} at ${new Date(item.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
          <div class="history-label">${item.bodyArea} Scan - ${item.result.title} (Health: ${item.result.healthScore})</div>
          ${item.userNotes ? `<div style="font-size:0.75rem; color: var(--accent-cyan); margin-top:0.25rem;">Note: ${item.userNotes}</div>` : ""}
        </div>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn btn-sm" onclick="reviewHistoryItem('${item.id}')" title="Load scan to dashboard">
          <i class="fa-solid fa-folder-open"></i> Review
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteHistoryItem('${item.id}')" title="Delete scan permanently">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
    els.historyListContainer.appendChild(row);
  });
}

// Generate beautiful custom line path SVG
function drawSvgChart(scans) {
  const width = els.historyChartWrapper.clientWidth || 550;
  const height = 180;
  const paddingX = 40;
  const paddingY = 25;

  const pointsCount = scans.length;
  if (pointsCount < 2) {
    els.historyChartWrapper.innerHTML = '<div style="margin: auto; color: var(--text-muted); font-size: 0.9rem;"><i class="fa-solid fa-chart-line"></i> Perform at least two scans to render progress trends.</div>';
    return;
  }

  // Calculate coordinates
  const points = scans.map((scan, idx) => {
    const x = paddingX + (idx * (width - 2 * paddingX)) / (pointsCount - 1);
    const score = scan.result.healthScore;
    // Map score (0-100) to SVG height coordinates (paddingY to height-paddingY)
    // 100 corresponds to top (paddingY), 0 corresponds to bottom (height-paddingY)
    const y = height - paddingY - (score * (height - 2 * paddingY)) / 100;
    return { x, y, score, date: new Date(scan.date).toLocaleDateString() };
  });

  // Generate Polyline paths
  let pathD = `M ${points[0].x} ${points[0].y}`;
  let areaD = `M ${points[0].x} ${height - paddingY} L ${points[0].x} ${points[0].y}`;
  
  for (let i = 1; i < points.length; i++) {
    pathD += ` L ${points[i].x} ${points[i].y}`;
    areaD += ` L ${points[i].x} ${points[i].y}`;
  }
  areaD += ` L ${points[points.length - 1].x} ${height - paddingY} Z`;

  // Draw Grid Lines & text labels
  let svgContent = `
    <svg width="100%" height="${height}" style="overflow: visible;" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-cyan)" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="var(--accent-cyan)" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      
      <!-- Grid lines (Score 25, 50, 75, 100) -->
      <line x1="${paddingX}" y1="${height - paddingY}" x2="${width - paddingX}" y2="${height - paddingY}" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
      <line x1="${paddingX}" y1="${height - paddingY - (50 * (height - 2 * paddingY)) / 100}" x2="${width - paddingX}" y2="${height - paddingY - (50 * (height - 2 * paddingY)) / 100}" stroke="rgba(255,255,255,0.05)" stroke-width="1" />
      <line x1="${paddingX}" y1="${paddingY}" x2="${width - paddingX}" y2="${paddingY}" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
      
      <!-- Y labels -->
      <text x="${paddingX - 10}" y="${height - paddingY + 4}" fill="var(--text-muted)" font-size="10" text-anchor="end">0</text>
      <text x="${paddingX - 10}" y="${height - paddingY - (50 * (height - 2 * paddingY)) / 100 + 4}" fill="var(--text-muted)" font-size="10" text-anchor="end">50</text>
      <text x="${paddingX - 10}" y="${paddingY + 4}" fill="var(--text-muted)" font-size="10" text-anchor="end">100</text>

      <!-- Fill Area -->
      <path d="${areaD}" fill="url(#chartGlow)" />
      
      <!-- Stroke line -->
      <path d="${pathD}" fill="none" stroke="var(--accent-cyan)" stroke-width="3" filter="drop-shadow(0 0 4px rgba(var(--accent-cyan-rgb), 0.5))" />
  `;

  // Draw node markers
  points.forEach(pt => {
    svgContent += `
      <g>
        <circle cx="${pt.x}" cy="${pt.y}" r="5" fill="var(--bg-secondary)" stroke="var(--accent-cyan)" stroke-width="2" />
        <text x="${pt.x}" y="${pt.y - 12}" fill="var(--text-primary)" font-size="10" font-weight="700" text-anchor="middle">${pt.score}</text>
        <text x="${pt.x}" y="${height - paddingY + 16}" fill="var(--text-muted)" font-size="9" text-anchor="middle">${pt.date}</text>
      </g>
    `;
  });

  svgContent += `</svg>`;
  els.historyChartWrapper.innerHTML = svgContent;
}

// Global functions for list interaction (called from HTML elements)
window.reviewHistoryItem = function(scanId) {
  const item = state.history.find(s => s.id === scanId);
  if (!item) return;

  const isReport = !!item.result.values;

  if (isReport) {
    state.latestReportResult = item.result;
    state.currentReportBase64 = item.image;
    els.reportCategory.value = item.bodyArea;
    updateView("report-section");
    displayReportResults(item.result);
  } else {
    state.latestScanResult = item.result;
    state.currentImageBase64 = item.image;
    els.scanBodyArea.value = item.bodyArea;
    updateView("scan-section");
    displayScanResults();
    els.resNotes.value = item.userNotes || "";
  }
};

window.deleteHistoryItem = function(scanId) {
  if (!confirm("Are you sure you want to permanently delete this scan from history?")) return;

  state.history = state.history.filter(s => s.id !== scanId);
  saveData();
  renderHistory();
};

// ================= TELEHEALTH CONSULTATION CODE =================

function initChatEmptyState() {
  els.chatContainer.innerHTML = "";
  state.chatMessages = [
    { sender: "doctor", text: "Welcome to DermaAI telehealth console. Please click 'Start Video Consultation' or type your concern below." }
  ];
  renderChatBubbles();
}

function renderChatBubbles() {
  els.chatContainer.innerHTML = "";
  state.chatMessages.forEach(msg => {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${msg.sender}`;
    bubble.innerText = msg.text;
    els.chatContainer.appendChild(bubble);
  });
  
  // Scroll to bottom
  els.chatContainer.scrollTop = els.chatContainer.scrollHeight;
}

function startConsultationCall() {
  state.activeCall = true;
  
  // Adjust UI
  els.docPlaceholder.style.display = "none";
  els.docVideoFeed.style.display = "block";
  els.callOverlay.style.display = "flex";
  els.callControls.style.display = "flex";
  
  // Doctor video loops a simulated frame
  els.docVideoFeed.src = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=640&h=360"; // Board certified doctor model image
  
  // Connect user's camera to thumbnail if available
  startUserThumbnailStream();

  // Greeting from doctor
  setTimeout(() => {
    appendDoctorMessage(DOCTOR_DIALOGS.welcome);
  }, 1000);
}

async function startUserThumbnailStream() {
  try {
    const userStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    els.userThumbnailBox.style.display = "block";
    els.userVideoThumbnail.srcObject = userStream;
  } catch (err) {
    console.warn("User call camera failed to connect", err);
  }
}

function endConsultationCall() {
  state.activeCall = false;
  
  els.docPlaceholder.style.display = "flex";
  els.docVideoFeed.style.display = "none";
  els.userThumbnailBox.style.display = "none";
  els.callOverlay.style.display = "none";
  els.callControls.style.display = "none";
  
  // Stop user thumbnail tracks
  if (els.userVideoThumbnail.srcObject) {
    els.userVideoThumbnail.srcObject.getTracks().forEach(t => t.stop());
    els.userVideoThumbnail.srcObject = null;
  }

  appendDoctorMessage("Thank you for consulting. Your session is now closed. Feel free to download your report or book future visits.");
}

function shareReportInChat() {
  if (!state.latestScanResult) {
    alert("Please perform a scan before sharing reports.");
    return;
  }
  
  appendUserMessage(`[Shared assessment report: ${state.latestScanResult.title} | Score: ${state.latestScanResult.healthScore}]`);
  
  setTimeout(() => {
    appendDoctorMessage(`I've received your assessment report. I see that your skin health score is ${state.latestScanResult.healthScore}% with findings of ${state.latestScanResult.severity.toLowerCase()} severity. Let's talk about it. How are you feeling?`);
  }, 1200);
}

function shareImageInChat() {
  if (!state.currentImageBase64) {
    alert("No scanned image found to share.");
    return;
  }
  
  appendUserMessage(`[Shared current scan image of the ${els.scanBodyArea.value} region]`);
  
  setTimeout(() => {
    appendDoctorMessage("I received your skin scan photo. I'm examining the visual borders. Please tell me if this spot is itchy, dry, or has changed size rapidly.");
  }, 1200);
}

function openPrescriptionModal() {
  if (!state.latestScanResult) {
    els.prescDiagnosis.innerText = "General Screening";
    els.prescMedication.innerHTML = "<strong>No active scan report.</strong><br><span>Consult with a clinician to issue prescriptions.</span>";
  } else {
    const data = state.latestScanResult;
    els.prescDiagnosis.innerText = data.title;

    if (data.title.toLowerCase().includes("acne")) {
      els.prescMedication.innerHTML = `
        <strong>Adapalene 0.3% / Benzoyl Peroxide 2.5% Topical Gel</strong><br>
        <span>Disp: 1 pump bottle (45g)</span><br>
        <span>Sig: Apply pea-sized amount to active acne lesions at night. Wash face gently beforehand. Avoid mouth and eyes.</span>
      `;
    } else if (data.title.toLowerCase().includes("rash") || data.title.toLowerCase().includes("mole")) {
      els.prescMedication.innerHTML = `
        <strong>Hydrocortisone Valerate 0.2% Ointment</strong><br>
        <span>Disp: 1 tube (45g)</span><br>
        <span>Sig: Apply thin layer to affected skin area twice daily for 5 days. Discontinue if rash spreads.</span>
      `;
    } else {
      els.prescMedication.innerHTML = `
        <strong>Ketoconazole 2% Medicated Shampoo</strong><br>
        <span>Disp: 1 bottle (120ml)</span><br>
        <span>Sig: Massage into wet scalp, leave lather on for 5 minutes, rinse thoroughly. Use 3 times per week.</span>
      `;
    }
  }
  els.prescriptionModal.classList.add("active");
}

function sendMessageToDoctor() {
  const text = els.chatUserInput.value.trim();
  if (!text) return;

  appendUserMessage(text);
  els.chatUserInput.value = "";

  // Show typing loader
  const typingIndicator = document.createElement("div");
  typingIndicator.className = "chat-bubble doctor typing";
  typingIndicator.innerHTML = '<i class="fa-solid fa-ellipsis fa-fade"></i> Dr. Adams is writing...';
  els.chatContainer.appendChild(typingIndicator);
  els.chatContainer.scrollTop = els.chatContainer.scrollHeight;

  // Simulate doctor reply delay
  setTimeout(() => {
    typingIndicator.remove();
    const replyText = matchDoctorReply(text);
    appendDoctorMessage(replyText);
  }, 1500);
}

function appendUserMessage(text) {
  state.chatMessages.push({ sender: "user", text });
  renderChatBubbles();
}

function appendDoctorMessage(text) {
  state.chatMessages.push({ sender: "doctor", text });
  renderChatBubbles();
}

function matchDoctorReply(query) {
  const textLower = query.toLowerCase();
  for (const resp of DOCTOR_DIALOGS.responses) {
    const matched = resp.keywords.some(k => textLower.includes(k));
    if (matched) return resp.reply;
  }
  return DOCTOR_DIALOGS.fallback;
}

/* ================= DASHBOARD CORE LOGIC ================= */

function renderDashboard() {
  // Scans vs Reports history
  const skinHistory = state.history.filter(item => item.result && item.result.healthScore !== undefined && !item.result.values);
  const reportHistory = state.history.filter(item => item.result && item.result.values);

  // Latest scores
  const latestSkin = skinHistory.sort((a,b) => new Date(b.date) - new Date(a.date))[0];
  const latestReport = reportHistory.sort((a,b) => new Date(b.date) - new Date(a.date))[0];

  const skinScore = latestSkin ? latestSkin.result.healthScore : null;
  const reportScore = latestReport ? latestReport.result.healthScore : null;

  let overallScore = 90; // Default baseline
  if (skinScore !== null && reportScore !== null) {
    overallScore = Math.round((skinScore + reportScore) / 2);
  } else if (skinScore !== null) {
    overallScore = skinScore;
  } else if (reportScore !== null) {
    overallScore = reportScore;
  }

  // Display overall score
  if (els.dashOverallScoreTxt) {
    els.dashOverallScoreTxt.innerText = overallScore;
    els.dashOverallScoreBadge.innerText = overallScore;
    els.dashOverallStatus.innerText = overallScore >= 85 ? "Optimal Wellness" : overallScore >= 65 ? "Stable Health Status" : "Attention Needed";
    
    els.dashOverallScoreBadge.className = "score-badge-flat " + (overallScore >= 85 ? "good" : overallScore >= 65 ? "fair" : "poor");
  }

  // Skin metrics
  if (els.dashSkinScoreTxt) {
    els.dashSkinScoreTxt.innerText = skinScore !== null ? skinScore : "--";
    els.dashSkinStatus.innerText = latestSkin ? latestSkin.result.title : "No scan logs";
    els.dashSkinScanCount.innerText = `${skinHistory.length} Scan${skinHistory.length === 1 ? "" : "s"} logged`;
  }

  // Report metrics
  if (els.dashReportScoreTxt) {
    els.dashReportScoreTxt.innerText = reportScore !== null ? reportScore : "--";
    els.dashReportStatus.innerText = latestReport ? latestReport.result.title : "No report logs";
    els.dashReportCount.innerText = `${reportHistory.length} Report${reportHistory.length === 1 ? "" : "s"} logged`;
  }

  // Render Sparklines
  renderDashboardSparklines(skinHistory, reportHistory);

  // Render Reminders
  renderMedicationReminders();

  // Render Appointments
  renderDashboardAppointments();

  // Render Recent Screenings
  renderRecentScreenings();
}

function renderDashboardSparklines(skinHistory, reportHistory) {
  const drawSpark = (elemId, dataPoints) => {
    const elem = document.getElementById(elemId);
    if (!elem) return;
    if (dataPoints.length < 2) {
      elem.innerHTML = `<svg width="80" height="30"><line x1="0" y1="15" x2="80" y2="15" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" stroke-dasharray="2"/></svg>`;
      return;
    }
    const width = 80;
    const height = 30;
    const padding = 3;
    const pts = dataPoints.slice(-5).map((pt, idx) => {
      const x = padding + (idx * (width - 2 * padding)) / (Math.min(5, dataPoints.length) - 1);
      const y = height - padding - (pt.score * (height - 2 * padding)) / 100;
      return `${x},${y}`;
    }).join(" ");

    elem.innerHTML = `
      <svg width="${width}" height="${height}">
        <polyline fill="none" stroke="var(--accent-cyan)" stroke-width="2" points="${pts}" />
      </svg>
    `;
  };

  const skinPoints = [...skinHistory].sort((a,b) => new Date(a.date) - new Date(b.date)).map(s => ({ score: s.result.healthScore }));
  const reportPoints = [...reportHistory].sort((a,b) => new Date(a.date) - new Date(b.date)).map(r => ({ score: r.result.healthScore }));
  
  // Overall Points
  const allPoints = [];
  const maxLen = Math.max(skinPoints.length, reportPoints.length);
  for (let i = 0; i < maxLen; i++) {
    const s = skinPoints[i]?.score;
    const r = reportPoints[i]?.score;
    if (s !== undefined && r !== undefined) allPoints.push({ score: Math.round((s + r) / 2) });
    else if (s !== undefined) allPoints.push({ score: s });
    else if (r !== undefined) allPoints.push({ score: r });
  }

  drawSpark("dash-sparkline-overall", allPoints);
  drawSpark("dash-sparkline-skin", skinPoints);
  drawSpark("dash-sparkline-reports", reportPoints);
}

function renderMedicationReminders() {
  if (!els.remindersList) return;
  els.remindersList.innerHTML = "";

  const pending = state.reminders.filter(r => !r.taken).length;
  els.pillTodayCount.innerText = `${pending} Pending Today`;
  els.pillTodayCount.className = "severity-tag " + (pending > 0 ? "moderate" : "mild");

  if (state.reminders.length === 0) {
    els.remindersList.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 1.5rem 0;">No active reminders. Add one below!</div>`;
    return;
  }

  state.reminders.forEach(rem => {
    const item = document.createElement("div");
    item.className = "routine-card";
    item.style.padding = "0.75rem";
    item.style.justifyContent = "space-between";
    item.style.alignItems = "center";
    if (rem.taken) item.style.opacity = "0.5";

    item.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <input type="checkbox" ${rem.taken ? "checked" : ""} onchange="toggleReminder('${rem.id}')" style="width: 18px; height: 18px; cursor: pointer;" aria-label="Mark reminder taken">
        <div>
          <strong style="${rem.taken ? "text-decoration: line-through; color: var(--text-muted);" : ""}">${rem.name}</strong>
          <div style="font-size: 0.75rem; color: var(--text-secondary);">${rem.dosage}</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <span style="font-size: 0.8rem; font-family: monospace; color: var(--accent-cyan);"><i class="fa-regular fa-clock"></i> ${rem.time}</span>
        <button class="btn btn-icon btn-sm" onclick="deleteReminder('${rem.id}')" style="width: 26px; height: 26px; border: none; background: transparent; color: var(--accent-red);" title="Remove Reminder">
          <i class="fa-solid fa-trash-can" style="font-size: 0.8rem;"></i>
        </button>
      </div>
    `;
    els.remindersList.appendChild(item);
  });
}

function addReminder() {
  const name = els.remindMedName.value.trim();
  const dosage = els.remindMedDosage.value.trim() || "As directed";
  const time = els.remindMedTime.value;

  if (!name) {
    alert("Please enter a medication name.");
    return;
  }

  const newRem = {
    id: "rem_" + Date.now(),
    name,
    dosage,
    time,
    taken: false
  };

  state.reminders.push(newRem);
  saveData();
  renderDashboard();

  // Clear inputs
  els.remindMedName.value = "";
  els.remindMedDosage.value = "";
}

window.toggleReminder = function(id) {
  const rem = state.reminders.find(r => r.id === id);
  if (rem) {
    rem.taken = !rem.taken;
    saveData();
    renderDashboard();
  }
};

window.deleteReminder = function(id) {
  state.reminders = state.reminders.filter(r => r.id !== id);
  saveData();
  renderDashboard();
};

function renderDashboardAppointments() {
  if (!els.dashAppointmentsList) return;
  els.dashAppointmentsList.innerHTML = "";

  if (state.appointments.length === 0) {
    els.dashAppointmentsList.innerHTML = `<div style="text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 1.5rem 0;">No upcoming appointments. Schedule one in Telehealth!</div>`;
    return;
  }

  state.appointments.forEach(apt => {
    const card = document.createElement("div");
    card.className = "history-item";
    card.style.padding = "0.75rem";
    card.style.margin = "0";

    card.innerHTML = `
      <div style="display: flex; gap: 0.75rem; align-items: center;">
        <i class="fa-solid fa-user-doctor" style="font-size: 1.8rem; color: var(--accent-purple);"></i>
        <div>
          <strong style="font-size: 0.88rem;">${apt.doctor}</strong>
          <div style="font-size: 0.75rem; color: var(--text-secondary);">${apt.type} Consult | ${apt.date} at ${apt.slot}</div>
        </div>
      </div>
      <button class="btn btn-danger btn-sm" onclick="cancelAppointment('${apt.id}')" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">Cancel</button>
    `;
    els.dashAppointmentsList.appendChild(card);
  });
}

window.cancelAppointment = function(id) {
  if (confirm("Are you sure you want to cancel this appointment?")) {
    state.appointments = state.appointments.filter(a => a.id !== id);
    saveData();
    renderDashboard();
  }
};

function renderRecentScreenings() {
  if (!els.dashRecentScreeningsGrid) return;
  els.dashRecentScreeningsGrid.innerHTML = "";

  const recents = [...state.history].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  if (recents.length === 0) {
    els.dashRecentScreeningsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); font-size: 0.85rem; padding: 2rem; border: 1px dashed var(--glass-border); border-radius: 8px;">
        No recent scans or report logs. Choose Skin Scanner or Report Analyzer to begin!
      </div>
    `;
    return;
  }

  recents.forEach(item => {
    const isReport = !!item.result.values;
    const card = document.createElement("div");
    card.className = "glass-card";
    card.style.padding = "1rem";
    card.style.margin = "0";
    card.style.display = "flex";
    card.style.flexDirection = "column";
    card.style.justifyContent = "space-between";
    card.style.cursor = "pointer";
    card.onclick = () => {
      if (isReport) {
        state.latestReportResult = item.result;
        state.currentReportBase64 = item.image;
        updateView("report-section");
        displayReportResults(item.result);
      } else {
        reviewHistoryItem(item.id);
      }
    };

    card.innerHTML = `
      <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
          <span class="severity-tag ${isReport ? "mild" : "moderate"}" style="font-size: 0.6rem;">${isReport ? "Medical Report" : "Skin Scan"}</span>
          <span style="font-size: 0.75rem; color: var(--text-muted);">${new Date(item.date).toLocaleDateString()}</span>
        </div>
        <strong style="display: block; font-size: 0.9rem; margin-bottom: 0.25rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${item.result.title}">${item.result.title}</strong>
        <p style="font-size: 0.75rem; color: var(--text-secondary); line-height: 1.3; height: 35px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">
          ${item.result.overallSummary || item.result.overallAssessment}
        </p>
      </div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; border-top: 1px solid var(--glass-border); padding-top: 0.5rem;">
        <span style="font-size: 0.75rem; color: var(--text-muted);">${isReport ? item.bodyArea : "Scanned " + item.bodyArea}</span>
        <strong style="color: ${item.result.healthScore >= 85 ? "var(--accent-green)" : item.result.healthScore >= 65 ? "var(--accent-yellow)" : "var(--accent-red)"}; font-size: 0.9rem;">Score: ${item.result.healthScore}</strong>
      </div>
    `;
    els.dashRecentScreeningsGrid.appendChild(card);
  });
}

/* ================= REPORT ANALYZER CORE LOGIC ================= */

function renderReportTab() {
  validateReportPrerequisites();
  if (state.latestReportResult) {
    displayReportResults(state.latestReportResult);
  } else {
    els.reportResultsCard.style.display = "none";
    els.reportResultsPlaceholder.style.display = "flex";
  }
}

function validateReportPrerequisites() {
  const hasDoc = !!state.currentReportBase64;
  const hasConsent = state.reportConsentChecked;
  els.btnTriggerReportScan.disabled = !(hasDoc && hasConsent);
}

async function executeReportAnalysis() {
  if (!state.currentReportBase64 || !state.reportConsentChecked) return;

  els.reportResultsPlaceholder.style.display = "none";
  els.reportResultsCard.style.display = "none";
  els.reportProgressCard.style.display = "block";

  setTimeout(async () => {
    try {
      if (state.settings.liveGemini && state.settings.apiKey) {
        // Live Gemini API for Report OCR / Analysis
        const base64Clean = state.currentReportBase64.replace(/^data:image\/\w+;base64,/, "").replace(/^data:application\/pdf;base64,/, "");
        const mime = state.currentReportBase64.substring(state.currentReportBase64.indexOf(":") + 1, state.currentReportBase64.indexOf(";"));
        const category = els.reportCategory.value;

        state.latestReportResult = await analyzeReportWithGemini(base64Clean, mime, state.settings.apiKey, category);
      } else {
        // Preset Simulation
        const presetKey = els.reportPresetSelector.value;
        state.latestReportResult = JSON.parse(JSON.stringify(REPORT_PRESETS[presetKey]));
      }

      displayReportResults(state.latestReportResult);
      renderDashboard(); // Update dashboard metric counts

    } catch (err) {
      alert("Report Analysis Failed: " + err.message);
      els.reportResultsPlaceholder.style.display = "flex";
    } finally {
      els.reportProgressCard.style.display = "none";
    }
  }, 2500);
}

async function analyzeReportWithGemini(base64Data, mimeType, apiKey, category) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const prompt = `You are an expert clinical laboratory OCR report interpreter.
Analyze the uploaded document image or file which is a "${category}".
Execute accurate OCR extraction, identify clinical markers, compare them against standard reference ranges, simplify terminology, and output a structured diagnostic report.

CRITICAL MEDICAL SAFETY:
1. State clearly that this is an AI interpretation and the patient must verify findings with a physician.
2. Provide a health score (0-100) indicating general metric alignment (fewer anomalies = higher score).
3. Identify abnormal values as "High", "Low", or "Moderate Bulge", etc., and standard values as "Normal".

Return strictly a JSON object conforming to this schema:
{
  "title": "Short descriptive title (e.g. Lipids Elevation & Normal Thyroid)",
  "type": "Report type category name",
  "date": "Date of report or current date",
  "overallSummary": "A concise paragraph explaining results in simple language.",
  "healthScore": 0-100,
  "severity": "None" | "Mild" | "Moderate" | "Severe",
  "anomaliesCount": number of parameters outside range,
  "values": [
    {
      "name": "Parameter name (e.g. Hemoglobin, LDL)",
      "value": "Numeric value or text string",
      "unit": "e.g. mg/dL, or empty",
      "reference": "Expected range (e.g. 13.5 - 17.5)",
      "status": "Normal" | "High" | "Low" | "Moderate",
      "explanation": "Short simple explanation of what this test marker does."
    }
  ],
  "questions": [
    "3 to 4 helpful questions for the patient to ask their doctor"
  ],
  "recommendations": "General non-prescriptive health recommendations (diet, lifestyle, hydration)."
}`;

  const requestBody = {
    contents: [
      {
        parts: [
          { text: prompt },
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
    }
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `HTTP ${response.status}`);
  }

  const responseData = await response.json();
  const textOutput = responseData.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!textOutput) throw new Error("Empty response from Gemini.");
  
  return JSON.parse(textOutput);
}

function displayReportResults(data) {
  els.reportResultsPlaceholder.style.display = "none";
  els.reportResultsCard.style.display = "block";

  els.repResultTitle.innerText = data.title;
  els.repResultDate.innerText = `Category: ${data.type} | Analyzed: ${new Date().toLocaleDateString()}`;

  // Score circle
  els.repScoreRing.style.setProperty("--score-value", data.healthScore);
  els.repScoreNumber.innerText = data.healthScore;
  els.repScoreRing.className = "score-fill-ring " + (data.healthScore >= 85 ? "good" : data.healthScore >= 65 ? "fair" : "poor");

  // Summary
  els.repSummaryText.innerText = data.overallSummary;

  // Table rows
  els.repTableBody.innerHTML = "";
  data.values.forEach(val => {
    const row = document.createElement("tr");
    row.style.borderBottom = "1px solid var(--glass-border)";
    const statusClass = val.status.toLowerCase(); // high, low, moderate -> severity classes

    row.innerHTML = `
      <td style="padding: 0.6rem 0.75rem;"><strong>${val.name}</strong><br><span style="font-size: 0.7rem; color: var(--text-muted);">${val.explanation}</span></td>
      <td style="padding: 0.6rem 0.75rem; text-align: right;"><strong>${val.value}</strong> ${val.unit}</td>
      <td style="padding: 0.6rem 0.75rem; text-align: center; color: var(--text-muted);">${val.reference || "--"}</td>
      <td style="padding: 0.6rem 0.75rem; text-align: center;"><span class="severity-tag ${statusClass === 'normal' ? 'mild' : statusClass === 'high' || statusClass === 'low' ? 'severe' : 'moderate'}">${val.status}</span></td>
    `;
    els.repTableBody.appendChild(row);
  });

  // Recommendations and Questions
  els.repRecText.innerText = data.recommendations;
  els.repQuestionsList.innerHTML = "";
  data.questions.forEach(q => {
    const li = document.createElement("li");
    li.style.marginBottom = "0.25rem";
    li.innerText = q;
    els.repQuestionsList.appendChild(li);
  });
}

function saveCurrentReport() {
  if (!state.latestReportResult) return;

  const newReportRecord = {
    id: "scan_" + Date.now(), // keeps id matching reviewHistoryItem criteria or render history loader
    date: new Date().toISOString(),
    bodyArea: els.reportCategory.value,
    image: state.currentReportBase64 || "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=200",
    preset: state.settings.liveGemini ? "gemini_report" : els.reportPresetSelector.value,
    userNotes: `Type: ${state.latestReportResult.type} | Anomalies flagged: ${state.latestReportResult.anomaliesCount}`,
    result: state.latestReportResult
  };

  state.history.push(newReportRecord);
  saveData();
  alert("Medical report analysis saved to timeline!");
  renderHistory();
}

/* ================= EMERGENCY GPS & CLINIC LOOKUP ================= */

function renderHospitals() {
  if (!els.hospitalsList) return;
  els.hospitalsList.innerHTML = "";

  HOSPITAL_DATABASE.forEach(hosp => {
    const row = document.createElement("div");
    row.className = "history-item";
    row.style.padding = "0.75rem";
    row.style.margin = "0 0 0.5rem 0";
    row.style.cursor = "pointer";
    row.id = `hosp-row-${hosp.id}`;
    row.onclick = () => selectHospital(hosp.id);

    row.innerHTML = `
      <div style="flex: 1;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
          <strong style="font-size: 0.85rem; color: var(--text-primary);">${hosp.name}</strong>
          <span style="font-size: 0.75rem; color: var(--accent-cyan); font-weight: bold;">${hosp.distance}</span>
        </div>
        <div style="font-size: 0.75rem; color: var(--text-secondary);">${hosp.address}</div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.35rem; font-size: 0.7rem;">
          <span style="color: var(--text-muted);"><i class="fa-solid fa-phone"></i> ${hosp.phone}</span>
          <span style="color: ${hosp.status.includes('24/7') ? 'var(--accent-green)' : 'var(--accent-yellow)'}; font-weight: 600;">${hosp.status}</span>
        </div>
      </div>
    `;
    els.hospitalsList.appendChild(row);
  });
}

function selectHospital(id) {
  state.selectedHospitalId = id;
  const hosp = HOSPITAL_DATABASE.find(h => h.id === id);
  if (!hosp) return;

  // Highlight row
  HOSPITAL_DATABASE.forEach(h => {
    const row = document.getElementById(`hosp-row-${h.id}`);
    if (row) {
      if (h.id === id) {
        row.style.borderColor = "var(--accent-cyan)";
        row.style.background = "rgba(6, 182, 212, 0.05)";
      } else {
        row.style.borderColor = "var(--glass-border)";
        row.style.background = "transparent";
      }
    }
  });

  // Display map navigation
  if (els.gpsRouteLine && els.hospMapPin) {
    els.gpsRouteLine.style.display = "block";
    els.hospMapPin.style.display = "block";
    
    // Set map pin center coordinate based on selected hospital
    const pin = document.getElementById("hosp-map-pin").querySelector("circle");
    if (id === "hosp-1") { pin.setAttribute("cx", "220"); pin.setAttribute("cy", "50"); }
    else if (id === "hosp-2") { pin.setAttribute("cx", "180"); pin.setAttribute("cy", "40"); }
    else if (id === "hosp-3") { pin.setAttribute("cx", "140"); pin.setAttribute("cy", "80"); }
    
    // Update directions box
    const firstStep = hosp.directions[0];
    els.gpsNavigationText.innerHTML = `<strong>Drive to ${hosp.name}:</strong> ${firstStep} (${hosp.time} total transit)`;
    
    // Update GPS coordinates
    els.gpsLatitudeTxt.innerText = `LAT: ${hosp.lat.toFixed(4)}° N`;
    els.gpsLongitudeTxt.innerText = `LNG: ${hosp.lng.toFixed(4)}° E`;
  }
}

function alertEmergencyFamily() {
  els.emergencyAlertSent.style.display = "block";
  setTimeout(() => {
    els.emergencyAlertSent.style.display = "none";
  }, 6000);
}

/* ================= VOICE ASSISTANT CORE LOGIC ================= */

function initVoiceAssistant() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    state.voiceRecognition = new SpeechRecognition();
    state.voiceRecognition.continuous = false;
    state.voiceRecognition.interimResults = false;

    state.voiceRecognition.onstart = () => {
      els.voiceStatusIndicator.className = "voice-indicator-dot active";
      els.voiceWavesVisualizer.style.display = "flex";
      els.btnVoiceMicActive.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Listening...';
    };

    state.voiceRecognition.onend = () => {
      els.voiceStatusIndicator.className = "voice-indicator-dot";
      els.voiceWavesVisualizer.style.display = "none";
      els.btnVoiceMicActive.innerHTML = '<i class="fa-solid fa-microphone"></i> Tap to Speak';
    };

    state.voiceRecognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      appendVoiceTranscript("user", text);
      processVoiceInput(text);
    };

    state.voiceRecognition.onerror = (e) => {
      console.warn("Speech recognition error:", e);
      els.voiceStatusIndicator.className = "voice-indicator-dot";
      els.voiceWavesVisualizer.style.display = "none";
      els.btnVoiceMicActive.innerHTML = '<i class="fa-solid fa-microphone"></i> Tap to Speak';
    };
  } else {
    console.warn("Web Speech Recognition API not supported in this browser.");
  }
}

function toggleVoiceAssistant(show = null) {
  const willShow = show !== null ? show : !state.voiceActive;
  state.voiceActive = willShow;

  if (willShow) {
    els.voiceAssistantPanel.classList.add("active");
    speakVoiceAssistant(VOICE_DIALOGS.welcome);
  } else {
    els.voiceAssistantPanel.classList.remove("active");
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }
}

function toggleVoiceMute() {
  state.voiceMuted = !state.voiceMuted;
  if (state.voiceMuted) {
    els.voiceMuteIcon.className = "fa-solid fa-volume-xmark";
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } else {
    els.voiceMuteIcon.className = "fa-solid fa-volume-high";
    speakVoiceAssistant("Voice output enabled.");
  }
}

function startVoiceListening() {
  if (state.voiceRecognition) {
    try {
      state.voiceRecognition.start();
    } catch (e) {
      // recognition already running
      state.voiceRecognition.stop();
    }
  } else {
    // Simulated speech recognition fallback prompt
    const simulatedText = prompt("Speech recognition is simulated. Enter what you want to say:", "I have a skin rash on my arm.");
    if (simulatedText) {
      appendVoiceTranscript("user", simulatedText);
      processVoiceInput(simulatedText);
    }
  }
}

function appendVoiceTranscript(sender, text) {
  const container = els.voiceTranscripts;
  if (!container) return;

  const bubble = document.createElement("div");
  bubble.className = `voice-bubble ${sender}`;
  bubble.innerText = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function processVoiceInput(text) {
  const textLower = text.toLowerCase();
  let matchedReply = null;

  // Match keyword intents
  for (const intent of VOICE_DIALOGS.intents) {
    const match = intent.keywords.some(k => textLower.includes(k));
    if (match) {
      matchedReply = intent.reply;
      break;
    }
  }

  // Fallback
  if (!matchedReply) {
    matchedReply = VOICE_DIALOGS.fallback;
  }

  // Process triggers based on text keywords
  if (textLower.includes("reminder") || textLower.includes("medication") || textLower.includes("pill")) {
    setTimeout(() => updateView("dashboard-section"), 1500);
  } else if (textLower.includes("appointment") || textLower.includes("book") || textLower.includes("doctor")) {
    setTimeout(() => updateView("consultation-section"), 1500);
  } else if (textLower.includes("report") || textLower.includes("blood") || textLower.includes("x-ray")) {
    setTimeout(() => updateView("report-section"), 1500);
  } else if (textLower.includes("scan") || textLower.includes("skin") || textLower.includes("photo")) {
    setTimeout(() => updateView("scan-section"), 1500);
  }

  setTimeout(() => {
    appendVoiceTranscript("assistant", matchedReply);
    speakVoiceAssistant(matchedReply);
  }, 800);
}

function speakVoiceAssistant(text) {
  if (state.voiceMuted) return;

  if (window.speechSynthesis) {
    window.speechSynthesis.cancel(); // Cancel any running speaking
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = els.voiceLangSelect.value;
    
    // Try to find a nice voice for the selected language
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(v => v.lang.startsWith(els.voiceLangSelect.value.split('-')[0]));
    if (matchingVoice) {
      utter.voice = matchingVoice;
    }

    window.speechSynthesis.speak(utter);
  }
}

// Window load init
window.addEventListener("DOMContentLoaded", init);
