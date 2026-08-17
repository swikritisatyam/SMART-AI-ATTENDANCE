/**
 * ChronosAI Trilingual Internationalization (i18n) Engine
 * Supports: English (en), Devanagari Hindi (hi), Conversational Hinglish (hing)
 */

const I18N_DICTIONARY = {
  en: {
    // Navigation
    "nav.brand": "ChronosAI Face Attendance",
    "nav.dashboard": "Operational Hub",
    "nav.scan": "Real-Time Check-In",
    "nav.admin": "Roster & Audit",
    "nav.live_telemetry": "SYSTEM ONLINE",
    
    // Dashboard (Index)
    "dash.title": "Workforce Attendance & Operational Telemetry",
    "dash.subtitle": "Real-time edge telemetry with Dual-Factor Anti-Spoofing validation.",
    "dash.stat_present": "Active Present",
    "dash.stat_ontime": "On-Time Ratio",
    "dash.stat_late": "Late Arrivals",
    "dash.stat_spoof": "Spoof Attempts Blocked",
    "dash.stat_enrolled": "Enrolled Personnel",
    "dash.shift_header": "Active Operational Shift",
    "dash.shift_window": "Operational Window",
    "dash.grace_window": "Grace Period",
    "dash.live_feed": "Live Check-In Activity Stream",
    "dash.empty_feed": "No check-in telemetry logged for today yet.",
    "dash.quick_scan_btn": "Launch Check-In Terminal",
    "dash.quick_admin_btn": "Open Audit Console",
    
    // Scanner (Page 1)
    "scan.title": "Dual-Factor Biometric Scanner",
    "scan.subtitle": "Point face toward the optical camera. Dual-Factor AI checks liveness & CNN embeddings.",
    "scan.webcam_connecting": "Initializing Secure Optical Stream...",
    "scan.camera_permission_err": "Camera access denied. Please grant webcam permissions.",
    "scan.hud_standby": "READY FOR BIOMETRIC SCAN",
    "scan.hud_analyzing": "ANALYZING DUAL-FACTOR SIGNALS...",
    "scan.hud_verified": "BIOMETRIC VERIFICATION CONFIRMED",
    "scan.hud_spoof_alert": "SECURITY ALERT: SPOOF DETECTED",
    "scan.factor1_label": "Factor 1: Facial Embedding Match",
    "scan.factor2_label": "Factor 2: Anti-Spoof Liveness Score",
    "scan.texture_label": "Laplacian Texture Variance",
    "scan.shift_verdict": "Shift Compliance Verdict",
    "scan.auto_scan_mode": "Automated Loop Scan",
    "scan.manual_scan_btn": "Manual Verify Snapshot",
    "scan.last_checkin_card": "Last Verified Identity",
    "scan.no_verification_yet": "Awaiting first biometric check-in...",
    "scan.audio_feedback": "Audio Feedback Chimes",

    // Admin & Roster (Page 2)
    "admin.title": "Roster & Security Audit Node",
    "admin.subtitle": "Manage enrolled biometric profiles, inspect timestamp markers, and export compliance data.",
    "admin.enroll_new_btn": "+ Enroll New Member",
    "admin.export_csv": "Export CSV",
    "admin.export_json": "Export JSON",
    "admin.filter_all": "All Entries",
    "admin.filter_ontime": "On-Time Only",
    "admin.filter_late": "Late Arrivals",
    "admin.filter_spoof": "Flagged Spoofs",
    "admin.col_timestamp": "Timestamp",
    "admin.col_user": "User & ID",
    "admin.col_department": "Department",
    "admin.col_similarity": "CNN Match",
    "admin.col_liveness": "Liveness Score",
    "admin.col_status": "Status Tag",
    "admin.col_actions": "Actions",
    
    // Modal
    "modal.enroll_title": "Enroll New Member Biometrics",
    "modal.fullname": "Full Name",
    "modal.employee_id": "Employee / Member ID",
    "modal.department": "Department / Unit",
    "modal.role": "Job Role / Title",
    "modal.capture_photo": "Capture Face via Webcam",
    "modal.save_btn": "Save & Index Biometrics",
    "modal.cancel_btn": "Cancel",

    // Status Tags
    "status.ontime": "ON-TIME",
    "status.late": "LATE ARRIVAL",
    "status.early": "EARLY SHIFT",
    "status.spoof": "SPOOF REJECTED",
    "status.unrecognized": "UNRECOGNIZED"
  },

  hi: {
    // Navigation
    "nav.brand": "क्रोनोस-एआई उपस्थिति प्रणाली",
    "nav.dashboard": "कार्यकारी डैशबोर्ड",
    "nav.scan": "चेहरा पहचान उपस्थिति",
    "nav.admin": "रोस्टर एवं ऑडिट",
    "nav.live_telemetry": "सिस्टम सक्रिय है",
    
    // Dashboard (Index)
    "dash.title": "कर्मचारी उपस्थिति एवं सुरक्षा डैशबोर्ड",
    "dash.subtitle": "दोहरे सत्यापन (Dual-Factor) और एंटी-स्पूफिंग तकनीक के साथ वास्तविक समय उपस्थिति।",
    "dash.stat_present": "कुल उपस्थित",
    "dash.stat_ontime": "समय पर उपस्थिति",
    "dash.stat_late": "देर से आगमन",
    "dash.stat_spoof": "रोके गए फर्जी प्रयास",
    "dash.stat_enrolled": "पंजीकृत सदस्य",
    "dash.shift_header": "सक्रिय कार्य पाली (Shift)",
    "dash.shift_window": "पाली का समय",
    "dash.grace_window": "छूट की अवधि",
    "dash.live_feed": "ताज़ा उपस्थिति गतिविधियाँ",
    "dash.empty_feed": "आज अभी तक कोई उपस्थिति दर्ज नहीं हुई है।",
    "dash.quick_scan_btn": "उपस्थिति स्कैनर खोलें",
    "dash.quick_admin_btn": "ऑडिट कंसोल देखें",
    
    // Scanner (Page 1)
    "scan.title": "बायोमेट्रिक चेहरा स्कैनर",
    "scan.subtitle": "कैमरे के सामने चेहरा रखें। एआई मॉडल चेहरे की पहचान और जीवंतता (Liveness) की जांच करेगा।",
    "scan.webcam_connecting": "कैमरा स्ट्रीम प्रारंभ हो रहा है...",
    "scan.camera_permission_err": "कैमरा अनुमति अस्वीकृत। कृपया वेबकैम अनुमति प्रदान करें।",
    "scan.hud_standby": "स्कैनिंग के लिए तैयार",
    "scan.hud_analyzing": "चेहरा एवं जीवंतता विश्लेषण जारी...",
    "scan.hud_verified": "सत्यापन सफल - उपस्थिति दर्ज",
    "scan.hud_spoof_alert": "सुरक्षा चेतावनी: फोटो या स्क्रीन स्पूफ!",
    "scan.factor1_label": "कारक 1: चेहरा मिलान दर",
    "scan.factor2_label": "कारक 2: एंटी-स्पूफ जीवंतता स्कोर",
    "scan.texture_label": "टेक्सचर भिन्नता सूचकांक",
    "scan.shift_verdict": "पाली समय स्थिति",
    "scan.auto_scan_mode": "स्वचालित स्कैन लूप",
    "scan.manual_scan_btn": "मैन्युअल स्कैन करें",
    "scan.last_checkin_card": "अंतिम सत्यापित पहचान",
    "scan.no_verification_yet": "पहले स्कैन की प्रतीक्षा...",
    "scan.audio_feedback": "ध्वनि संकेत (Audio Chimes)",

    // Admin & Roster (Page 2)
    "admin.title": "रोस्टर प्रबंधन एवं ऑडिट नोड",
    "admin.subtitle": "पंजीकृत बायोमेट्रिक प्रोफाइल प्रबंधित करें, उपस्थिति समय देखें और डेटा डाउनलोड करें।",
    "admin.enroll_new_btn": "+ नया सदस्य जोड़ें",
    "admin.export_csv": "CSV डाउनलोड",
    "admin.export_json": "JSON डाउनलोड",
    "admin.filter_all": "सभी रिकॉर्ड",
    "admin.filter_ontime": "समय पर",
    "admin.filter_late": "देर से आए",
    "admin.filter_spoof": "संदिग्ध / स्पूफ",
    "admin.col_timestamp": "समय / दिनांक",
    "admin.col_user": "सदस्य का नाम व ID",
    "admin.col_department": "विभाग",
    "admin.col_similarity": "CNN मिलान",
    "admin.col_liveness": "जीवंतता स्कोर",
    "admin.col_status": "स्थिति टैग",
    "admin.col_actions": "कार्रवाई",
    
    // Modal
    "modal.enroll_title": "नए सदस्य का बायोमेट्रिक पंजीकरण",
    "modal.fullname": "पूरा नाम",
    "modal.employee_id": "कर्मचारी / सदस्य ID",
    "modal.department": "विभाग",
    "modal.role": "पद / रोल",
    "modal.capture_photo": "वेबकैम से फोटो लें",
    "modal.save_btn": "बायोमेट्रिक सहेजें",
    "modal.cancel_btn": "रद्द करें",

    // Status Tags
    "status.ontime": "समय पर (ON-TIME)",
    "status.late": "देरी से (LATE)",
    "status.early": "समय से पूर्व",
    "status.spoof": "स्पूफ अस्वीकृत",
    "status.unrecognized": "अज्ञात चेहरा"
  },

  hing: {
    // Navigation
    "nav.brand": "ChronosAI Face Attendance",
    "nav.dashboard": "Operational Hub",
    "nav.scan": "Live Check-In Scanner",
    "nav.admin": "Roster & Logs",
    "nav.live_telemetry": "SYSTEM ONLINE HAI",
    
    // Dashboard (Index)
    "dash.title": "Real-time Workforce Attendance Portal",
    "dash.subtitle": "Dual-Factor Anti-Spoof AI ke saath fast aur secure attendance verification.",
    "dash.stat_present": "Log Present Hain",
    "dash.stat_ontime": "On-Time Ratio",
    "dash.stat_late": "Late Entries",
    "dash.stat_spoof": "Spoof Attempts Blocked",
    "dash.stat_enrolled": "Enrolled Team",
    "dash.shift_header": "Current Shift Timings",
    "dash.shift_window": "Shift Window",
    "dash.grace_window": "Grace Period",
    "dash.live_feed": "Live Check-In Activity Stream",
    "dash.empty_feed": "Aaj abhi tak koi check-in log nahi hua hai.",
    "dash.quick_scan_btn": "Check-In Scanner Kholo",
    "dash.quick_admin_btn": "Audit Logs Check Karo",
    
    // Scanner (Page 1)
    "scan.title": "Dual-Factor Face Scanner",
    "scan.subtitle": "Camera ke samne aao. AI model photo spoof aur real face ko instantly detect karega.",
    "scan.webcam_connecting": "Camera feed start ho rahi hai...",
    "scan.camera_permission_err": "Camera access block hai. Please webcam allow karo.",
    "scan.hud_standby": "SCANNING KE LIYE READY",
    "scan.hud_analyzing": "FACE AUR LIVENESS CHECK HO RAHI HAI...",
    "scan.hud_verified": "ATTENDANCE CONFIRM HO GAYI!",
    "scan.hud_spoof_alert": "ALERT: PHOTO/SCREEN SPOOF DETECTED",
    "scan.factor1_label": "Factor 1: Face Match Accuracy",
    "scan.factor2_label": "Factor 2: Real Liveness Score",
    "scan.texture_label": "Laplacian Texture Quality",
    "scan.shift_verdict": "Shift Timing Status",
    "scan.auto_scan_mode": "Auto Scan Loop",
    "scan.manual_scan_btn": "Photo Capture & Scan",
    "scan.last_checkin_card": "Last Verified Identity",
    "scan.no_verification_yet": "Abhi pehle scan ka wait ho raha hai...",
    "scan.audio_feedback": "Audio Beep Chimes",

    // Admin & Roster (Page 2)
    "admin.title": "Roster & Compliance Audit Hub",
    "admin.subtitle": "Registered users ko manage karo, time markers check karo aur attendance export karo.",
    "admin.enroll_new_btn": "+ Naya Member Add Karo",
    "admin.export_csv": "CSV File Download",
    "admin.export_json": "JSON File Download",
    "admin.filter_all": "Sabhi Logs",
    "admin.filter_ontime": "Sirf On-Time",
    "admin.filter_late": "Late Logins",
    "admin.filter_spoof": "Spoof Attempts",
    "admin.col_timestamp": "Time & Date",
    "admin.col_user": "Member Name & ID",
    "admin.col_department": "Department",
    "admin.col_similarity": "Face Match",
    "admin.col_liveness": "Liveness Score",
    "admin.col_status": "Status",
    "admin.col_actions": "Actions",
    
    // Modal
    "modal.enroll_title": "Naya Member Biometrics Register Karo",
    "modal.fullname": "Pura Naam",
    "modal.employee_id": "Employee ID",
    "modal.department": "Department",
    "modal.role": "Job Designation",
    "modal.capture_photo": "Camera Se Photo Lo",
    "modal.save_btn": "Biometrics Save Karo",
    "modal.cancel_btn": "Cancel",

    // Status Tags
    "status.ontime": "ON-TIME",
    "status.late": "LATE ARRIVAL",
    "status.early": "EARLY LOGIN",
    "status.spoof": "SPOOF BLOCKED",
    "status.unrecognized": "UNKNOWN FACE"
  }
};

class I18nManager {
  constructor() {
    this.currentLang = localStorage.getItem("chronos_lang") || "en";
    this.init();
  }

  init() {
    document.addEventListener("DOMContentLoaded", () => {
      this.bindSelector();
      this.applyTranslations(this.currentLang);
    });
  }

  bindSelector() {
    const selector = document.getElementById("languageSelector");
    if (selector) {
      selector.value = this.currentLang;
      selector.addEventListener("change", (e) => {
        this.setLanguage(e.target.value);
      });
    }
  }

  setLanguage(lang) {
    if (!I18N_DICTIONARY[lang]) return;
    this.currentLang = lang;
    localStorage.setItem("chronos_lang", lang);
    this.applyTranslations(lang);
  }

  translate(key) {
    const langDict = I18N_DICTIONARY[this.currentLang] || I18N_DICTIONARY.en;
    return langDict[key] || I18N_DICTIONARY.en[key] || key;
  }

  applyTranslations(lang) {
    const langDict = I18N_DICTIONARY[lang] || I18N_DICTIONARY.en;
    const elements = document.querySelectorAll("[data-i18n]");
    
    elements.forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const translation = langDict[key] || I18N_DICTIONARY.en[key];
      if (translation) {
        if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
          el.placeholder = translation;
        } else {
          el.textContent = translation;
        }
      }
    });

    // Fire custom event for dynamic modules
    document.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang: this.currentLang } }));
  }
}

const i18n = new I18nManager();
