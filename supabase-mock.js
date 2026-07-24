/**
 * Tamil Nadu Telemedicine Platform - Localization (i18n) Engine
 * Tamil (தமிழ்) & English Support
 */

const translations = {
  en: {
    // Header & Navigation
    appTitle: "Tamil Nadu Rural Telemedicine Network",
    govtDept: "Health & Family Welfare Department, Govt. of Tamil Nadu",
    personaPatient: "Patient Portal",
    personaANM: "Health Worker (ANM/VHN)",
    personaDoctor: "Doctor Desk",
    personaAdmin: "District Admin",
    lowBandwidth: "Low Bandwidth (2G/3G)",
    langToggle: "தமிழ்",
    loginBtnText: "Login / Create Account",
    logoutBtnText: "Logout",

    // Auth Modal
    authModalTitle: "Tamil Nadu Rural Telemedicine Portal",
    authModalSubtitle: "Secure Supabase OAuth 2.0 & Mobile OTP Gateway",

    // Common Buttons
    btnBook: "Schedule Tele-Consultation",
    btnJoinCall: "Join Video Call",
    btnRecordVitals: "Record Patient Vitals",
    btnPrintRx: "Print E-Prescription",
    btnReferral: "Flag District Hospital Referral",
    btnSave: "Save Record",
    btnCancel: "Cancel",
    btnSubmit: "Submit",
    btnLogout: "Logout",
    
    // Patient Portal
    patientWelcome: "Welcome to Rural Teleconsultation Services",
    selectSpecialty: "Select Medical Specialty",
    availableDoctors: "Available Specialist Doctors",
    myAppointments: "My Upcoming Consultations",
    pastPrescriptions: "Past Visit History & Prescriptions",
    symptomPrompt: "Describe your symptoms (Tamil or English)",

    // ANM Facilitator Portal
    anmKioskTitle: "PHC Village Health Nurse Kiosk - Assisted Portal",
    registerPatient: "Register New Patient",
    recordVitalsTitle: "Record Patient Vitals (BP, Sugar, Temp, Weight)",
    phcQueue: "Today's PHC Consultation Queue",
    vitalsBP: "Blood Pressure (mmHg)",
    vitalsSugar: "Blood Sugar (mg/dL)",
    vitalsTemp: "Temperature (°F)",
    vitalsWeight: "Weight (kg)",
    vitalsAlertBP: "High BP Alert (>139 mmHg)",
    vitalsAlertSugar: "High Glucose Alert (>140 mg/dL)",

    // Doctor Portal
    doctorDashboard: "Doctor Clinical Desk",
    patientContext: "Patient Health Summary & Vitals History",
    startConsultation: "Launch WebRTC Tele-Consultation",
    ePrescriptionBuilder: "Digital E-Prescription Builder",
    medicineName: "Medicine Name & Strength",
    dosage: "Dosage (e.g. 1-0-1)",
    duration: "Duration (Days)",
    instructions: "Usage Instructions (Tamil/English)",
    addMedicine: "+ Add Medicine Item",
    referralReason: "Reason for Tertiary Hospital Referral",

    // WebRTC Studio
    callStudioTitle: "Live Tele-Consultation Room",
    audioOnlyFallback: "Audio-Only Fallback Active (Weak Connection)",
    signalQuality: "Signal Quality",
    inCallChat: "In-Call Medical Chat",
    sendChatMsg: "Send message in Tamil/English...",

    // District Admin
    adminTitle: "District Healthcare Analytics & Admin Portal",
    totalConsultations: "Total Tele-Consultations",
    activePHCs: "Active Rural PHCs",
    doctorResponseTime: "Avg Consultation Time",
    dpdpAuditLog: "DPDP Act Compliance & Security Audit Trail"
  },

  ta: {
    // Header & Navigation
    appTitle: "தமிழ்நாடு கிராமப்புற தொலை மருத்துவ சேவை",
    govtDept: "மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத்துறை, தமிழ்நாடு அரசு",
    personaPatient: "நோயாளி தளம்",
    personaANM: "கிராம சுகாதார செவிலியர் (VHN/ANM)",
    personaDoctor: "மருத்துவர் தளம்",
    personaAdmin: "மாவட்ட நிர்வாகி",
    lowBandwidth: "குறைந்த இணைய வேகம் (2G/3G)",
    langToggle: "English",
    loginBtnText: "உள்நுழைக / கணக்கு தொடங்குக",
    logoutBtnText: "வெளியேறு",

    // Auth Modal
    authModalTitle: "தமிழ்நாடு கிராமப்புற தொலை மருத்துவ மையம்",
    authModalSubtitle: "பாதுகாப்பான OTP மற்றும் மின்னஞ்சல் நுழைவு வாயில்",

    // Common Buttons
    btnBook: "தொலை மருத்துவ முன்பதிவு செய்க",
    btnJoinCall: "வீடியோ அழைப்பில் இணையவும்",
    btnRecordVitals: "உடலளவீடுகளைப் பதிவு செய்க",
    btnPrintRx: "மருந்துச் சீட்டை அச்சிடுக",
    btnReferral: "மாவட்ட மருத்துவமனைக்கு பரிந்துரை செய்க",
    btnSave: "சேமிக்க",
    btnCancel: "ரத்து செய்",
    btnSubmit: "சமர்ப்பி",
    btnLogout: "வெளியேறு",

    // Patient Portal
    patientWelcome: "கிராமப்புற தொலை மருத்துவ சேவைக்கு நல்வரவு",
    selectSpecialty: "மருத்துவப் பிரிவைத் தேர்ந்தெடுக்கவும்",
    availableDoctors: "கிடைக்கக்கூடிய சிறப்பு மருத்துவர்கள்",
    myAppointments: "எனது முன்பதிவுகள்",
    pastPrescriptions: "கடந்த மருத்துவ வரலாறு மற்றும் மருந்துகள்",
    symptomPrompt: "உங்கள் உடலநலப் பிரச்சினையை விவரிக்கவும்",

    // ANM Facilitator Portal
    anmKioskTitle: "PHC கிராம சுகாதார செவிலியர் மையம்",
    registerPatient: "புதிய நோயாளியைப் பதிவு செய்க",
    recordVitalsTitle: "உடலளவீடுகளைப் பதிவு செய்க (இரத்த அழுத்தம், சர்க்கரை)",
    phcQueue: "இன்றைய நோயாளிகளின் வரிசை",
    vitalsBP: "இரத்த அழுத்தம் (BP mmHg)",
    vitalsSugar: "இரத்த சர்க்கரை அளவு (mg/dL)",
    vitalsTemp: "உடல் வெப்பநிலை (°F)",
    vitalsWeight: "உடல் எடை (kg)",
    vitalsAlertBP: "அதிக இரத்த அழுத்த எச்சரிக்கை",
    vitalsAlertSugar: "அதிக சர்க்கரை அளவு எச்சரிக்கை",

    // Doctor Portal
    doctorDashboard: "மருத்துவர் பணியிடம்",
    patientContext: "நோயாளியின் சுகாதார அறிக்கை & உடலளவீடுகள்",
    startConsultation: "தொலை மருத்துவ அழைப்பைத் தொடங்குக",
    ePrescriptionBuilder: "மின்னணு மருந்துச்சீட்டு உருவாக்குபவர்",
    medicineName: "மருந்தின் பெயர்",
    dosage: "அளவு (எ.கா: 1-0-1)",
    duration: "நாட்கள்",
    instructions: "பயன்பாட்டு முறைகள்",
    addMedicine: "+ மருந்தைச் சேர்க்கவும்",
    referralReason: "மேல் சிகிச்சைக்கான காரணம்",

    // WebRTC Studio
    callStudioTitle: "நேரலை தொலை மருத்துவ அறை",
    audioOnlyFallback: "குறைந்த இணைய வேகம் - ஒலி மட்டும் இயங்குகிறது",
    signalQuality: "இணைய வேகம்",
    inCallChat: "உரையாடல் தளம்",
    sendChatMsg: "செய்தி அனுப்பவும்...",

    // District Admin
    adminTitle: "மாவட்ட சுகாதார பகுப்பாய்வு மையம்",
    totalConsultations: "மொத்த தொலை மருத்துவ ஆலோசனைகள்",
    activePHCs: "செயல்பாட்டிலுள்ள ஆரம்ப சுகாதார நிலையங்கள்",
    doctorResponseTime: "சராசரி ஆலோசனை நேரம்",
    dpdpAuditLog: "சுகாதாரத் தரவு பாதுகாப்பு தணிக்கை பதிவேடு"
  }
};

class I18nEngine {
  constructor() {
    this.currentLang = localStorage.getItem('tn_telemed_lang') || 'en';
  }

  setLanguage(lang) {
    this.currentLang = lang;
    localStorage.setItem('tn_telemed_lang', lang);
    this.updateDOM();
  }

  toggleLanguage() {
    this.setLanguage(this.currentLang === 'en' ? 'ta' : 'en');
  }

  t(key) {
    return translations[this.currentLang][key] || translations['en'][key] || key;
  }

  updateDOM() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key && translations[this.currentLang][key]) {
        el.textContent = translations[this.currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && translations[this.currentLang][key]) {
        el.setAttribute('placeholder', translations[this.currentLang][key]);
      }
    });

    const langToggleBtn = document.getElementById('langToggleBtn');
    if (langToggleBtn) {
      langToggleBtn.textContent = this.t('langToggle');
    }
  }
}

window.i18n = new I18nEngine();
