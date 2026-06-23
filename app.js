/**
 * GovAssist India - Client Application Controller
 * Handles SPA routing, bilingual translation, authentication management, 
 * eligibility engine calculations, and local AI chatbot responder.
 */

// ==========================================
// 1. Bilingual Translations Dictionary
// ==========================================
const TRANSLATIONS = {
  en: {
    "nav-tagline": "Know Your Benefits",
    "nav-home": "Home",
    "nav-dashboard": "Dashboard",
    "nav-favorites": "Favorites",
    "notif-title": "Notifications",
    "notif-clear": "Clear All",
    "notif-empty": "No new notifications",
    "btn-login": "Log In",
    "btn-signup": "Sign Up",
    "menu-profile": "My Profile",
    "menu-dashboard": "My Schemes",
    "menu-logout": "Log Out",
    "verify-email-banner": "Please verify your email address to unlock custom scheme matching.",
    "btn-resend-verification": "Resend Verification Email",
    "btn-check-verification": "I Have Verified",
    "hero-tag": "Official Citizens Benefits Portal",
    "hero-title": "Empowering Citizens to <span class='accent-text'>Know Your Benefits</span>",
    "hero-desc": "Discover welfare schemes you qualify for across Education, Health, Farming, and Housing. View required checklists and get guided to the official application links.",
    "btn-start-now": "Start Check Eligibility",
    "btn-view-schemes": "Log In to Dashboard",
    "hero-privacy-note": "Privacy First: We do NOT collect Aadhaar numbers or copy sensitive personal documents.",
    "visual-matching": "Instant Scheme Matcher",
    "visual-matched-text": "3 Eligible Schemes Found",
    "feature-header": "How GovAssist India Helps You",
    "feature-subheader": "A secure, transparent interface designed to bridge the information gap.",
    "feat-title-1": "Eligibility Engine",
    "feat-desc-1": "Fill out your community, education, age, state, and occupation. Instantly view matching schemes tailored to your exact demographic profile.",
    "feat-title-2": "No Document Uploads",
    "feat-desc-2": "We respect your data privacy. We provide checklist outlines of required documents (Aadhaar, income certificate) but NEVER ask you to upload them.",
    "feat-title-3": "Direct Official Redirection",
    "feat-desc-3": "Say goodbye to middle-men scams. When you're ready to apply, we redirect you safely with clear links directly to official government (.gov.in) web portals.",
    "trust-title": "Security & Information Integrity",
    "trust-desc": "We compile policies directly from verified gazettes and official announcements. Our links point directly to departments like Ministry of Agriculture, Ministry of Social Justice, and Tamil Nadu e-Governance agency.",
    "disclaimer-badge": "Disclaimer",
    "global-disclaimer": "Scheme details and eligibility may change. Please verify all information with the official government website before applying.",
    "tab-login": "Login",
    "tab-signup": "Sign Up",
    "field-email": "Email Address",
    "field-password": "Password",
    "link-forgot-pass": "Forgot Password?",
    "btn-login-submit": "Log In",
    "field-name": "Full Name",
    "field-confirm-password": "Confirm Password",
    "btn-signup-submit": "Create Account",
    "auth-privacy-warning": "By signing up, you agree that this portal will not be used for document collection.",
    "forgot-title": "Reset Password",
    "forgot-subtitle": "Enter your registered email address and we'll send you a password reset link.",
    "btn-reset-password": "Send Reset Link",
    "link-back-login": "Back to Login",
    "prof-title": "Citizen Profile Setup",
    "prof-subtitle": "Complete your profile details. Our engine uses this data to map your eligibility. We do not share this data with external services.",
    "prof-state": "State of Residence *",
    "prof-age": "Age (Years) *",
    "prof-gender": "Gender *",
    "prof-community": "Community Category *",
    "prof-income": "Annual Family Income (₹) *",
    "prof-education": "Highest Education *",
    "prof-occupation": "Current Occupation *",
    "prof-status-tags": "Select Status/Tag Categories (Check all that apply):",
    "btn-save-profile": "Save Profile & View Eligible Schemes",
    "dash-welcome": "Welcome,",
    "dash-subtitle": "Below are the welfare policies matching your current profile.",
    "dash-matching-for": "Matching Profile",
    "btn-edit-profile-quick": "Edit",
    "filter-title": "Filters",
    "filter-reset": "Reset",
    "filter-search": "Search Schemes",
    "filter-state": "State",
    "filter-state-all": "All States & Central",
    "filter-category": "Category",
    "filter-cat-all": "All Categories",
    "cat-edu": "Education",
    "cat-women": "Women Welfare",
    "cat-farmer": "Farmers",
    "cat-housing": "Housing",
    "cat-employ": "Employment",
    "cat-pension": "Pension",
    "filter-education": "Education Qualification",
    "filter-edu-all": "Any Qualification",
    "filter-occupation": "Occupation",
    "filter-occ-all": "Any Occupation",
    "filter-income": "Annual Income Limit",
    "tab-eligible": "Eligible Schemes",
    "tab-all": "All Available Schemes",
    "tab-favorites-dash": "My Favorites",
    "doc-quick-title": "Document Checklist Reference",
    "doc-quick-desc": "Ensure you have the following documents ready before applying on official channels. Do NOT upload these documents anywhere on our site.",
    "empty-schemes-title": "No matching schemes found",
    "empty-schemes-desc": "Try relaxing your filters or updating your profile to match different criteria.",
    "fav-page-title": "My Saved Favorites",
    "fav-page-subtitle": "Quick access to schemes you bookmarked for later.",
    "btn-back-dashboard": "Back to Dashboard",
    "empty-fav-title": "No favorite schemes bookmarked",
    "empty-fav-desc": "Click the star icon on any scheme card to save it here for fast retrieval.",
    "ai-trigger-label": "GovAssist AI",
    "ai-status": "Active Citizen Guide",
    "ai-welcome-msg": "Hello! I am **GovAssist AI**, your citizens benefit assistant. I can guide you through schemes, check eligibility, list documents, and provide application guidelines.",
    "ai-disclaimer-note": "Disclaimer: Responses are guidance only. Verify facts on official sites.",
    "mod-benefits": "Benefits",
    "mod-eligibility": "Eligibility Criteria",
    "mod-docs": "Required Documents",
    "mod-apply-steps": "How To Apply",
    "mod-updated": "Last Updated:",
    "mod-warning-text": "Apply on official sites only. Do not submit files here.",
    "btn-close": "Close",
    "btn-apply-portal": "Apply on Official Portal",
    "disc-mod-title": "Official Portal Redirect",
    "disc-mod-header": "Important Safety Disclaimer",
    "disc-mod-body": "Scheme details and eligibility may change. Please verify all information with the official government website before applying.",
    "disc-mod-warning": "Do NOT upload your Aadhaar card or send sensitive documents to unauthorized third parties.",
    "btn-cancel": "Cancel",
    "btn-proceed": "Proceed to Official Site"
  },
  ta: {
    "nav-tagline": "உங்களது நலத்திட்டங்களை அறிந்து கொள்ளுங்கள்",
    "nav-home": "முகப்பு",
    "nav-dashboard": "தகவலகம்",
    "nav-favorites": "விருப்பங்கள்",
    "notif-title": "அறிவிப்புகள்",
    "notif-clear": "அனைத்தையும் நீக்கு",
    "notif-empty": "புதிய அறிவிப்புகள் இல்லை",
    "btn-login": "உள்நுழை",
    "btn-signup": "பதிவு செய்",
    "menu-profile": "எனது சுயவிவரம்",
    "menu-dashboard": "எனது திட்டங்கள்",
    "menu-logout": "வெளியேறு",
    "verify-email-banner": "தனிப்பயனாக்கப்பட்ட திட்ட பொருத்தத்தை அணுக உங்கள் மின்னஞ்சல் முகவரியைச் சரிபார்க்கவும்.",
    "btn-resend-verification": "சரிபார்ப்பு மின்னஞ்சலை மீண்டும் அனுப்பு",
    "btn-check-verification": "நான் சரிபார்த்துவிட்டேன்",
    "hero-tag": "அதிகாரப்பூர்வ குடிமக்கள் நலத்திட்ட தளம்",
    "hero-title": "குடிமக்கள் தங்கள் நன்மைகளை அறிய <span class='accent-text'>வழிகாட்டுதல்</span>",
    "hero-desc": "கல்வி, சுகாதாரம், விவசாயம் மற்றும் வீட்டுவசதி ஆகியவற்றில் நீங்கள் தகுதிபெறும் நலத்திட்டங்களைக் கண்டறியவும். ஆவணப் பட்டியல்களைப் பார்த்து அதிகாரப்பூர்வ விண்ணப்ப இணைப்புகளுக்கு வழிகாட்டலைப் பெறுக.",
    "btn-start-now": "தகுதியைச் சரிபார்க்கவும்",
    "btn-view-schemes": "டாஷ்போர்டில் உள்நுழையவும்",
    "hero-privacy-note": "தனியுரிமைக்கு முன்னுரிமை: நாங்கள் ஆதார் எண்களையோ அல்லது முக்கியமான தனிப்பட்ட ஆவணங்களையோ சேகரிப்பதில்லை.",
    "visual-matching": "உடனடி திட்டப் பொருத்தம்",
    "visual-matched-text": "3 தகுதியான திட்டங்கள் கண்டறியப்பட்டன",
    "feature-header": "கோவ்அசிஸ்ட் இந்தியா உங்களுக்கு எவ்வாறு உதவுகிறது",
    "feature-subheader": "தகவல் இடைவெளியைக் குறைக்க வடிவமைக்கப்பட்ட ஒரு பாதுகாப்பான, வெளிப்படையான இடைமுகம்.",
    "feat-title-1": "தகுதி பொருத்தும் பொறி",
    "feat-desc-1": "உங்களது சமூகம், கல்வி, வயது, மாநிலம் மற்றும் தொழில் விவரங்களை நிரப்பவும். உங்களது சுயவிவரத்திற்குப் பொருந்தக்கூடிய திட்டங்களை உடனடியாகப் பெறுக.",
    "feat-title-2": "ஆவண பதிவேற்றம் இல்லை",
    "feat-desc-2": "உங்கள் தரவு தனியுரிமையை நாங்கள் மதிக்கிறோம். தேவையான ஆவணங்களின் பட்டியல்களை வழங்குகிறோம், ஆனால் அவற்றை ஒருபோதும் பதிவேற்றச் சொல்வதில்லை.",
    "feat-title-3": "அதிகாரப்பூர்வ நேரடி வழிகாட்டல்",
    "feat-desc-3": "இடைத்தரகர் மோசடிகளுக்கு விடைபெறுங்கள். நீங்கள் விண்ணப்பிக்கத் தயாராக இருக்கும்போது, அதிகாரப்பூர்வ அரசு இணையதளங்களுக்கு பாதுகாப்பாக உங்களை வழிநடத்துகிறோம்.",
    "trust-title": "பாதுகாப்பு மற்றும் தகவல் உண்மைத்தன்மை",
    "trust-desc": "அரசாங்க அறிவிப்புகள் மற்றும் அதிகாரப்பூர்வ வெளியீடுகளிலிருந்து தகவல்களை நாங்கள் சேகரிக்கிறோம். எங்களது இணைப்புகள் விவசாய அமைச்சகம், சமூக நீதி அமைச்சகம், தமிழ்நாடு மின்-ஆளுமை முகமை போன்ற அதிகாரப்பூர்வ துறைகளுக்கு நேரடி வழிகாட்டுகிறது.",
    "disclaimer-badge": "பொறுப்புத் துறப்பு",
    "global-disclaimer": "திட்ட விவரங்கள் மற்றும் தகுதிகள் மாறக்கூடும். விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அரசாங்க இணையதளத்தில் அனைத்து தகவல்களையும் சரிபார்க்கவும்.",
    "tab-login": "உள்நுழைவு",
    "tab-signup": "பதிவுசெய்க",
    "field-email": "மின்னஞ்சல் முகவரி",
    "field-password": "கடவுச்சொல்",
    "link-forgot-pass": "கடவுச்சொல்லை மறந்தீர்களா?",
    "btn-login-submit": "உள்நுழைக",
    "field-name": "முழு பெயர்",
    "field-confirm-password": "கடவுச்சொல்லை உறுதிப்படுத்துக",
    "btn-signup-submit": "கணக்கை உருவாக்கு",
    "auth-privacy-warning": "பதிவு செய்வதன் மூலம், இந்த தளம் ஆவண சேகரிப்புக்கு பயன்படுத்தப்படாது என்பதை ஒப்புக்கொள்கிறீர்கள்.",
    "forgot-title": "கடவுச்சொல்லை மீட்டமை",
    "forgot-subtitle": "பதிவு செய்யப்பட்ட மின்னஞ்சல் முகவரியை உள்ளிடவும், கடவுச்சொல் மீட்டமைப்பு இணைப்பை உங்களுக்கு அனுப்புவோம்.",
    "btn-reset-password": "மீட்டமைப்பு இணைப்பை அனுப்பு",
    "link-back-login": "உள்நுழைவுக்குத் திரும்பு",
    "prof-title": "குடிமகன் சுயவிவர அமைப்பு",
    "prof-subtitle": "சுயவிவர விவரங்களை நிரப்பவும். தகுதியை மதிப்பிட எங்கள் பொருத்துதல் பொறி இந்தத் தரவைப் பயன்படுத்துகிறது. நாங்கள் இந்த தரவை பிறருக்கு பகிர மாட்டோம்.",
    "prof-state": "வசிக்கும் மாநிலம் *",
    "prof-age": "வயது (ஆண்டுகள்) *",
    "prof-gender": "பாலினம் *",
    "prof-community": "சமூகப் பிரிவு *",
    "prof-income": "ஆண்டு குடும்ப வருமானம் (₹) *",
    "prof-education": "உயர்ந்த கல்வித் தகுதி *",
    "prof-occupation": "தற்போதைய தொழில் *",
    "prof-status-tags": "நிலை/வகை லேபிள்களைத் தேர்ந்தெடுக்கவும் (பொருந்துபவை அனைத்தையும் டிக் செய்யவும்):",
    "btn-save-profile": "சுயவிவரத்தைச் சேமித்து தகுதியான திட்டங்களைப் பார்க்கவும்",
    "dash-welcome": "வரவேற்கிறோம்,",
    "dash-subtitle": "உங்கள் தற்போதைய சுயவிவரத்துடன் பொருந்தக்கூடிய நலத்திட்டங்கள் கீழே கொடுக்கப்பட்டுள்ளன.",
    "dash-matching-for": "பொருந்தும் சுயவிவரம்",
    "btn-edit-profile-quick": "திருத்து",
    "filter-title": "வடிகட்டிகள்",
    "filter-reset": "மீட்டமை",
    "filter-search": "திட்டங்களைத் தேடு",
    "filter-state": "மாநிலம்",
    "filter-state-all": "அனைத்து மாநிலங்கள் மற்றும் மத்திய அரசு",
    "filter-category": "பிரிவு",
    "filter-cat-all": "அனைத்துப் பிரிவுகளும்",
    "cat-edu": "கல்வி",
    "cat-women": "மகளிர் நலன்",
    "cat-farmer": "விவசாயிகள்",
    "cat-housing": "வீட்டுவசதி",
    "cat-employ": "வேலைவாய்ப்பு",
    "cat-pension": "ஓய்வூதியம்",
    "filter-education": "கல்வித் தகுதி",
    "filter-edu-all": "ஏதேனும் ஒரு தகுதி",
    "filter-occupation": "தொழில்",
    "filter-occ-all": "ஏதேனும் ஒரு தொழில்",
    "filter-income": "ஆண்டு வருமான வரம்பு",
    "tab-eligible": "தகுதியான திட்டங்கள்",
    "tab-all": "கிடைக்கக்கூடிய அனைத்து திட்டங்கள்",
    "tab-favorites-dash": "எனக்கு பிடித்தவை",
    "doc-quick-title": "ஆவண சரிபார்ப்பு பட்டியல் குறிப்பு",
    "doc-quick-desc": "அதிகாரப்பூர்வ வழிகளில் விண்ணப்பிக்கும் முன் பின்வரும் ஆவணங்களை தயாராக வைத்திருக்கவும். இந்த ஆவணங்களை எங்கள் தளத்தில் எங்கும் பதிவேற்ற வேண்டாம்.",
    "empty-schemes-title": "பொருந்தக்கூடிய திட்டங்கள் ஏதும் இல்லை",
    "empty-schemes-desc": "வடிகட்டிகளைத் தளர்த்தவும் அல்லது சுயவிவரத்தை மாற்றவும்.",
    "fav-page-title": "எனது சேமிக்கப்பட்ட விருப்பங்கள்",
    "fav-page-subtitle": "விருப்பப்பட்டியலில் நீங்கள் சேர்த்த திட்டங்களை இங்கே பார்க்கலாம்.",
    "btn-back-dashboard": "டாஷ்போர்டுக்குத் திரும்பு",
    "empty-fav-title": "விருப்பப்பட்டியலில் திட்டங்கள் எதுவும் இல்லை",
    "empty-fav-desc": "சேமிக்க விரும்பும் திட்டத்தின் நட்சத்திர குறியீட்டை அழுத்தவும்.",
    "ai-trigger-label": "கோவ்அசிஸ்ட் AI",
    "ai-status": "உதவி புரிய தயார்",
    "ai-welcome-msg": "வணக்கம்! நான் **கோவ்அசிஸ்ட் AI**. அரசு நலத்திட்டங்கள், தகுதி விவரங்கள், தேவைப்படும் ஆவணங்கள் மற்றும் விண்ணப்பிக்கும் முறைகள் பற்றி என்னிடம் கேட்கலாம்.",
    "ai-disclaimer-note": "குறிப்பு: இந்த பதில்கள் வழிகாட்டுதலுக்கு மட்டுமே. அதிகாரப்பூர்வ தளங்களில் விவரங்களை சரிபார்க்கவும்.",
    "mod-benefits": "திட்டத்தின் நன்மைகள்",
    "mod-eligibility": "தகுதி வரம்புகள்",
    "mod-docs": "தேவையான ஆவணங்கள்",
    "mod-apply-steps": "விண்ணப்பிக்கும் முறை",
    "mod-updated": "கடைசியாக புதுப்பிக்கப்பட்டது:",
    "mod-warning-text": "அதிகாரப்பூர்வ தளங்களில் மட்டுமே விண்ணப்பிக்கவும். கோப்புகளை இங்கே சமர்ப்பிக்க வேண்டாம்.",
    "btn-close": "மூடு",
    "btn-apply-portal": "அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்கவும்",
    "disc-mod-title": "அதிகாரப்பூர்வ தளத்திற்கு வழிமாற்றல்",
    "disc-mod-header": "முக்கிய பாதுகாப்பு பொறுப்புத் துறப்பு",
    "disc-mod-body": "திட்ட விவரங்கள் மற்றும் தகுதிகள் மாறக்கூடும். விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ அரசாங்க இணையதளத்தில் அனைத்து தகவல்களையும் சரிபார்க்கவும்.",
    "disc-mod-warning": "அங்கீகரிக்கப்படாத மூன்றாம் தரப்பினருக்கு உங்கள் ஆதார் அட்டை அல்லது முக்கியமான ஆவணங்களை அனுப்பவோ பதிவேற்றவோ வேண்டாம்.",
    "btn-cancel": "ரத்துசெய்",
    "btn-proceed": "அரசு தளம் செல்லவும்"
  }
};

// ==========================================
// 2. Dual-Language Schemes Database (12 Schemes)
// ==========================================
const SCHEMES_DB = [
  {
    id: "pm_kisan",
    categoryKey: "farmer",
    officialLink: "https://pmkisan.gov.in/",
    minAge: 18,
    maxAge: 120,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 300000,
    educations: ["All"],
    occupations: ["Farmer"],
    tags: { isFarmer: true },
    en: {
      name: "PM Kisan Samman Nidhi",
      category: "Farmer Schemes",
      benefits: "Financial assistance of ₹6,000 per year, paid in three equal installments of ₹2,000 directly into the bank accounts of farmers.",
      eligibility: "Small and marginal farmers who own cultivable land and have an annual family income below ₹3 Lakhs.",
      documents: ["Aadhaar Card", "Land Ownership Papers (Patta/Chitta)", "Bank Passbook", "Passport Photo"],
      steps: [
        "Visit the official PM-Kisan portal.",
        "Click on 'New Farmer Registration' and enter your Aadhaar number.",
        "Fill out the registration form with land details and bank information.",
        "Submit the form. The local authorities will verify the records."
      ],
      updated: "June 2026"
    },
    ta: {
      name: "பிரதமர் கிசான் சம்மான் நிதி",
      category: "விவசாயிகள் நலத்திட்டங்கள்",
      benefits: "ஆண்டுக்கு ₹6,000 நிதியுதவி, மூன்று சம தவணைகளாக தலா ₹2,000 நேரடியாக விவசாயிகளின் வங்கி கணக்கில் செலுத்தப்படும்.",
      eligibility: "விவசாய நிலம் வைத்திருக்கும் மற்றும் குடும்ப ஆண்டு வருமானம் ₹3 லட்சத்திற்கு குறைவாக உள்ள சிறு, குறு விவசாயிகள்.",
      documents: ["ஆதார் அட்டை", "நில உரிமை ஆவணங்கள் (பட்டா/சிட்டா)", "வங்கி கணக்கு புத்தகம்", "பாஸ்போர்ட் புகைப்படம்"],
      steps: [
        "அதிகாரப்பூர்வ பிரதமர் கிசான் இணையதளத்திற்குச் செல்லவும்.",
        "New Farmer Registration என்பதைத் தேர்ந்தெடுத்து ஆதார் எண்ணை உள்ளிடவும்.",
        "நிலத்தின் விவரங்கள் மற்றும் வங்கி கணக்கு தகவல்களுடன் விண்ணப்பப் படிவத்தை நிரப்பவும்.",
        "விண்ணப்பத்தை சமர்ப்பிக்கவும். உள்ளூர் அதிகாரிகள் சரிபார்த்து ஒப்புதல் அளிப்பர்."
      ],
      updated: "ஜூன் 2026"
    }
  },
  {
    id: "pudhumai_penn",
    categoryKey: "women",
    officialLink: "https://www.pudhumaipenn.tn.gov.in/",
    minAge: 17,
    maxAge: 35,
    genders: ["Female"],
    states: ["Tamil Nadu"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 400000,
    educations: ["12th Pass", "Diploma", "Graduate"],
    occupations: ["Student"],
    tags: { isStudent: true, isWomen: true },
    en: {
      name: "Moovalur Ramamirtham Ammaiyar Pudhumai Penn Scheme",
      category: "Women Welfare Schemes",
      benefits: "Monthly assistance of ₹1,000 deposited directly to the bank accounts of female students.",
      eligibility: "Girl students who studied from Class 6 to 12 in Government schools in Tamil Nadu and are currently pursuing higher education.",
      documents: ["Aadhaar Card", "School TC (Class 6-12 Government school proof)", "10th & 12th Marksheets", "College Admission Card", "Bank Passbook"],
      steps: [
        "Apply through the designated nodal desk at your college.",
        "Provide school study certificates (6th to 12th in govt schools).",
        "Fill out banking and Aadhaar details.",
        "The college admin will upload details to the Pudhumai Penn portal for approval."
      ],
      updated: "May 2026"
    },
    ta: {
      name: "புதுமைப் பெண் திட்டம் (மூவலூர் ராமாமிர்தம் அம்மையார்)",
      category: "மகளிர் நலத்திட்டங்கள்",
      benefits: "உயர் கல்வி பயிலும் மாணவிகளுக்கு மாதந்தோறும் ₹1,000 நிதியுதவி நேரடியாக வங்கி கணக்கில் செலுத்தப்படும்.",
      eligibility: "தமிழ்நாட்டில் 6 முதல் 12-ஆம் வகுப்பு வரை அரசுப் பள்ளிகளில் படித்து தற்போது கல்லூரிகளில் உயர் கல்வி பயிலும் மாணவிகள்.",
      documents: ["ஆதார் அட்டை", "பள்ளி மாற்றுச் சான்றிதழ் (TC)", "10 மற்றும் 12-ஆம் வகுப்பு மதிப்பெண் பட்டியல்கள்", "கல்லூரி சேர்க்கை அட்டை", "வங்கி கணக்கு புத்தகம்"],
      steps: [
        "உங்கள் கல்லூரியில் உள்ள திட்ட ஒருங்கிணைப்பாளரிடம் விண்ணப்பிக்கவும்.",
        "அரசுப் பள்ளியில் படித்ததற்கான சான்றுகளைச் சமர்ப்பிக்கவும்.",
        "வங்கி விவரங்கள் மற்றும் ஆதார் எண்களை இணைக்கவும்.",
        "கல்லூரி நிர்வாகம் புதுமைப் பெண் தளம் வழியாக விவரங்களைப் பதிவேற்றி ஒப்புதல் பெறும்."
      ],
      updated: "மே 2026"
    }
  },
  {
    id: "pm_mudra",
    categoryKey: "employment",
    officialLink: "https://www.mudra.org.in/",
    minAge: 18,
    maxAge: 65,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 10000000,
    educations: ["All"],
    occupations: ["Self Employed", "Farmer", "Unemployed"],
    tags: {},
    en: {
      name: "PM Mudra Yojana (PMMY)",
      category: "Employment Schemes",
      benefits: "Collateral-free business loans up to ₹10 Lakhs in three categories: Shishu (up to ₹50K), Kishore (up to ₹5L), and Tarun (up to ₹10L).",
      eligibility: "Any Indian citizen who has a business plan for a non-farm income-generating activity, such as trade, manufacturing, or service sector.",
      documents: ["Identity Proof (Voter ID/PAN/Driving License)", "Business Address Proof", "Equipment Quotations", "Business Registration / License", "Passport Photo"],
      steps: [
        "Prepare a business plan and machinery purchase quotations.",
        "Approach any public/private sector bank or apply online through the Udyami Mitra portal.",
        "Fill out the Mudra Loan application form corresponding to your category.",
        "Submit documents. The bank will process and disburse the loan after sanctioning."
      ],
      updated: "April 2026"
    },
    ta: {
      name: "பிரதமர் முத்ரா யோஜனா (PMMY)",
      category: "வேலைவாய்ப்பு திட்டங்கள்",
      benefits: "சொத்துப் பிணையம் இல்லாத தொழில் கடன்கள் ₹10 லட்சம் வரை: சிசு (₹50,000 வரை), கிஷோர் (₹5 லட்சம் வரை), தருண் (₹10 லட்சம் வரை) ஆகிய மூன்று பிரிவுகளில் வழங்கப்படும்.",
      eligibility: "உற்பத்தி, வர்த்தகம் அல்லது சேவைத் துறையில் புதிய தொழில் தொடங்க அல்லது விரிவாக்கம் செய்ய விரும்பும் இந்திய குடிமக்கள்.",
      documents: ["அடையாளச் சான்று (வாக்காளர் அட்டை/பான் அட்டை)", "தொழில் முகவரிச் சான்று", "இயந்திரங்கள் வாங்குவதற்கான விலைப்பட்டியல்", "தொழில் உரிமம்/பதிவுச் சான்று", "பாஸ்போர்ட் புகைப்படம்"],
      steps: [
        "தொழில் திட்டம் மற்றும் இயந்திரங்களின் விலைப்பட்டியலை தயார் செய்யவும்.",
        "ஏதேனும் ஒரு பொதுத்துறை/தனியார் வங்கி அல்லது உத்யமி மித்ரா இணையதளம் வழியாக விண்ணப்பிக்கவும்.",
        "உங்களது தேவைக்கான முத்ரா கடன் விண்ணப்பப் படிவத்தை நிரப்பவும்.",
        "ஆவணங்களை சமர்ப்பிக்கவும். வங்கி சரிபார்த்து கடனை வழங்கும்."
      ],
      updated: "ஏப்ரல் 2026"
    }
  },
  {
    id: "pmay_urban",
    categoryKey: "housing",
    officialLink: "https://pmaymis.gov.in/",
    minAge: 18,
    maxAge: 99,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 600000,
    educations: ["All"],
    occupations: ["Self Employed", "Salaried", "Unemployed", "Farmer"],
    tags: {},
    en: {
      name: "Pradhan Mantri Awas Yojana - Urban (PMAY-U)",
      category: "Housing Schemes",
      benefits: "Interest subsidy of up to 6.5% on home loans for EWS and LIG categories, and financial grant of ₹1.5 Lakh for house construction.",
      eligibility: "Families with annual income below ₹6 Lakhs who do not own a pucca house in any part of India.",
      documents: ["Aadhaar Card", "Income Certificate / Salary Slip", "Affidavit of not owning a pucca house", "Bank Passbook", "Land ownership proof (if applying for self-construction)"],
      steps: [
        "Visit the official PMAY Urban website.",
        "Under 'Citizen Assessment', select the appropriate application category.",
        "Enter Aadhaar details and fill in the comprehensive application form.",
        "Submit and download the system-generated application receipt for tracking."
      ],
      updated: "March 2026"
    },
    ta: {
      name: "பிரதம மந்திரி அவாஸ் யோஜனா - நகர்ப்புறம் (PMAY-U)",
      category: "வீட்டுவசதி திட்டங்கள்",
      benefits: "நடுத்தர மற்றும் ஏழை எளிய மக்களுக்கு வீட்டுக்கடன்களுக்கான வட்டி விகிதத்தில் 6.5% வரை மானியம் மற்றும் வீடு கட்ட ₹1.5 லட்சம் நிதியுதவி.",
      eligibility: "ஆண்டு வருமானம் ₹6 லட்சத்திற்கு குறைவாக உள்ள மற்றும் இந்தியாவிற்குள் எங்கும் சொந்தமாக பக்கா வீடு இல்லாத குடும்பங்கள்.",
      documents: ["ஆதார் அட்டை", "வருமானச் சான்றிதழ் / சம்பளச் சீட்டு", "சொந்த வீடு இல்லை என்பதற்கான சுய அறிவிப்புப் பத்திரம்", "வங்கி கணக்கு புத்தகம்"],
      steps: [
        "அதிகாரப்பூர்வ PMAY Urban இணையதளத்திற்குச் செல்லவும்.",
        "Citizen Assessment பிரிவில் பொருத்தமான பிரிவைத் தேர்ந்தெடுக்கவும்.",
        "ஆதார் எண்ணை உள்ளிட்டு, விண்ணப்பப் படிவத்தை முழுமையாக நிரப்பவும்.",
        "சமர்ப்பித்து, விண்ணப்ப ரசீதை டவுன்லோடு செய்து கொள்ளவும்."
      ],
      updated: "மார்ச் 2026"
    }
  },
  {
    id: "old_age_pension",
    categoryKey: "pension",
    officialLink: "https://nsap.nic.in/",
    minAge: 60,
    maxAge: 120,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 150000,
    educations: ["All"],
    occupations: ["Retired", "Unemployed"],
    tags: { isSeniorCitizen: true },
    en: {
      name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
      category: "Pension Schemes",
      benefits: "Monthly pension of ₹200 (for age 60-79) or ₹500 (for age 80+). State governments add matching shares to total ₹1,000+ per month.",
      eligibility: "Senior citizens aged 60 years and above who belong to households below the poverty line (BPL).",
      documents: ["Aadhaar Card", "Age Proof (School certificate / Voter ID)", "BPL Card / Income Certificate", "Bank Passbook", "Passport Photo"],
      steps: [
        "Download the application from the NSAP portal or obtain from local Revenue office (Tahsildar office).",
        "Fill out the application and attach BPL card & age proof.",
        "Submit it to the Block Development Officer (BDO) or Gram Panchayat office.",
        "Physical verification will be done before pension disbursement starts."
      ],
      updated: "January 2026"
    },
    ta: {
      name: "இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியத் திட்டம் (IGNOAPS)",
      category: "ஓய்வூதிய திட்டங்கள்",
      benefits: "60-79 வயதுடைய முதியவர்களுக்கு மாத ஓய்வூதியம் ₹200, 80 வயதுக்கு மேற்பட்டோருக்கு ₹500 (மாநில அரசு கூடுதல் பங்களிப்பு வழங்கி மொத்தம் ₹1,000+ ஆகக் கிடைக்கும்).",
      eligibility: "60 வயது மற்றும் அதற்கு மேற்பட்ட, வறுமைக் கோட்டிற்கு கீழ் (BPL) உள்ள முதியவர்கள்.",
      documents: ["ஆதார் அட்டை", "வயதுச் சான்று (பள்ளி சான்றிதழ் / வாக்காளர் அட்டை)", "வறுமைக் கோட்டு அட்டை (BPL) / வருமானச் சான்று", "வங்கி கணக்கு புத்தகம்"],
      steps: [
        "NSAP தளம் அல்லது உள்ளூர் வட்டாட்சியர் (Tahsildar) அலுவலகத்தில் விண்ணப்பத்தைப் பெறவும்.",
        "படிவத்தை பூர்த்தி செய்து BPL அட்டை மற்றும் வயதுச் சான்றை இணைக்கவும்.",
        "வட்டார வளர்ச்சி அலுவலர் (BDO) அல்லது கிராம பஞ்சாயத்து அலுவலகத்தில் சமர்ப்பிக்கவும்.",
        "அதிகாரிகளின் சரிபார்ப்பிற்குப் பிறகு ஓய்வூதியம் வழங்கப்படும்."
      ],
      updated: "ஜனவரி 2026"
    }
  },
  {
    id: "tn_postmatric",
    categoryKey: "education",
    officialLink: "https://www.schooledu.tn.gov.in/",
    minAge: 15,
    maxAge: 30,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu"],
    communities: ["SC", "ST"],
    maxIncome: 250000,
    educations: ["10th Pass", "12th Pass", "Diploma"],
    occupations: ["Student"],
    tags: { isStudent: true },
    en: {
      name: "TN Post Matric Scholarship for SC/ST Students",
      category: "Education Schemes",
      benefits: "Complete reimbursement of compulsory non-refundable tuition fees and maintenance allowance up to ₹1,200 per month.",
      eligibility: "SC/ST students in Tamil Nadu pursuing post-matric courses (class 11, 12, diploma, degree) in government/aided colleges, with family income under ₹2.5L.",
      documents: ["Aadhaar Card", "Community Certificate", "Income Certificate (obtained recently)", "Marksheet of previous examination", "College Fee Structure Statement", "Bank Passbook"],
      steps: [
        "Register online on the TN scholarship portal.",
        "Enter educational history, income details, and community certificate number.",
        "Upload scanned copy of marksheets and bank details.",
        "Submit the printed application form to your college scholarship officer."
      ],
      updated: "October 2025"
    },
    ta: {
      name: "ஆதிதிராவிடர் மற்றும் பழங்குடியினர் போஸ்ட் மெட்ரிக் கல்வி உதவித்தொகை",
      category: "கல்வி திட்டங்கள்",
      benefits: "கட்டாயக் கட்டணங்கள் முழுமையாக திருப்பித் தரப்படும் மற்றும் மாதாந்திர பராமரிப்புப் படி ₹1,200 வரை வழங்கப்படும்.",
      eligibility: "தமிழ்நாட்டில் 11, 12-ஆம் வகுப்பு, டிப்ளமோ அல்லது பட்டப்படிப்பு படிக்கும் SC/ST மாணவர்கள், குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சத்திற்குள் இருக்க வேண்டும்.",
      documents: ["ஆதார் அட்டை", "சமூகச் சான்றிதழ் (Community Certificate)", "வருமானச் சான்றிதழ்", "முந்தைய வகுப்பு மதிப்பெண் பட்டியல்", "வங்கி கணக்கு புத்தகம்"],
      steps: [
        "தமிழ்நாடு கல்வி உதவித்தொகை இணையதளத்தில் பதிவு செய்யவும்.",
        "கல்வி விவரங்கள், வருமான விவரங்கள் மற்றும் சமூகச் சான்றிதழ் எண்ணை உள்ளிடவும்.",
        "விண்ணப்பத்தை ஆன்லைனில் சமர்ப்பித்து, அதன் நகலை கல்லூரி உதவித்தொகை பிரிவில் சமர்ப்பிக்கவும்."
      ],
      updated: "அக்டோபர் 2025"
    }
  },
  {
    id: "nmms_scholarship",
    categoryKey: "education",
    officialLink: "https://scholarships.gov.in/",
    minAge: 12,
    maxAge: 16,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 350000,
    educations: ["Below 10th"],
    occupations: ["Student"],
    tags: { isStudent: true },
    en: {
      name: "National Means-cum-Merit Scholarship (NMMS)",
      category: "Education Schemes",
      benefits: "Scholarship of ₹12,000 per year (₹1,000/month) from Class 9 to Class 12 to continue secondary education.",
      eligibility: "Students studying in Class 9, who scored at least 55% in Class 8 and whose parental annual income is under ₹3.5 Lakhs.",
      documents: ["Aadhaar Card", "Class 8 Marksheet", "Income Certificate", "Community Certificate", "Bank Passbook"],
      steps: [
        "Register on the National Scholarship Portal (NSP).",
        "Apply for the state-level NMMS selection exam.",
        "Pass the written examination (Mental Ability Test & Scholastic Aptitude Test).",
        "Selected candidates must apply on NSP annually for renewal."
      ],
      updated: "September 2025"
    },
    ta: {
      name: "தேசிய திறனாய்வுத் தேர்வு கல்வி உதவித்தொகை (NMMS)",
      category: "கல்வி திட்டங்கள்",
      benefits: "9-ஆம் வகுப்பு முதல் 12-ஆம் வகுப்பு வரை படிப்பதற்கு ஆண்டுக்கு ₹12,000 (மாதம் ₹1,000) கல்வி உதவித்தொகை.",
      eligibility: "அரசு/அரசு உதவிபெறும் பள்ளிகளில் 9-ஆம் வகுப்பு படிக்கும் மாணவர்கள், 8-ஆம் வகுப்பில் 55% மதிப்பெண் பெற்றிருக்க வேண்டும், பெற்றோர் வருமானம் ₹3.5 லட்சத்திற்குள் இருக்க வேண்டும்.",
      documents: ["ஆதார் அட்டை", "8-ஆம் வகுப்பு மதிப்பெண் பட்டியல்", "வருமானச் சான்றிதழ்", "வங்கி கணக்கு புத்தகம்"],
      steps: [
        "தேசிய கல்வி உதவித்தொகை இணையதளத்தில் (NSP) பதிவு செய்யவும்.",
        "மாநில அளவிலான NMMS நுழைவுத் தேர்விற்கு விண்ணப்பிக்கவும்.",
        "எழுதப்பட்ட திறனாய்வுத் தேர்வில் தேர்ச்சி பெற வேண்டும்.",
        "தேர்ச்சி பெற்ற மாணவர்கள் தங்களது உதவித்தொகை பெற NSP தளத்தில் புதுப்பிக்க வேண்டும்."
      ],
      updated: "செப்டம்பர் 2025"
    }
  },
  {
    id: "tn_free_bicycle",
    categoryKey: "education",
    officialLink: "https://www.tn.gov.in/",
    minAge: 14,
    maxAge: 18,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 10000000,
    educations: ["10th Pass"],
    occupations: ["Student"],
    tags: { isStudent: true },
    en: {
      name: "Tamil Nadu Free Bicycle Scheme",
      category: "Education Schemes",
      benefits: "Free bicycle provided to students to ease commutation barriers and reduce school dropouts.",
      eligibility: "Students studying in Class 11 in Government, Government-Aided, and partly-aided schools in Tamil Nadu.",
      documents: ["School Identity Card", "Aadhaar Card", "Bonafide Student Certificate from Headmaster"],
      steps: [
        "No individual online application is required.",
        "Details are compiled directly by the school Headmaster.",
        "The school uploads the student nominal roll on the EMIS TN portal.",
        "Bicycles are distributed directly inside the school premises."
      ],
      updated: "November 2025"
    },
    ta: {
      name: "தமிழக அரசின் இலவச மிதிவண்டி வழங்கும் திட்டம்",
      category: "கல்வி திட்டங்கள்",
      benefits: "பள்ளிக்கு எளிதாக பயணம் செய்யவும், இடைநிற்றலைக் குறைக்கவும் இலவச மிதிவண்டி வழங்கப்படுகிறது.",
      eligibility: "தமிழ்நாட்டில் அரசு மற்றும் அரசு உதவிபெறும் பள்ளிகளில் 11-ஆம் வகுப்பு பயிலும் மாணவ, மாணவிகள்.",
      documents: ["பள்ளி அடையாள அட்டை", "ஆதார் அட்டை", "தலைமையாசிரியரின் மாணவர் சான்றிதழ்"],
      steps: [
        "மாணவர்கள் தனியாக விண்ணப்பிக்கத் தேவையில்லை.",
        "பள்ளி தலைமையாசிரியர் மூலமாக விவரங்கள் சேகரிக்கப்படும்.",
        "விவரங்கள் EMIS இணையதளத்தில் பதிவேற்றப்பட்டு மிதிவண்டிகள் பள்ளியிலேயே நேரடியாக வழங்கப்படும்."
      ],
      updated: "நவம்பர் 2025"
    }
  },
  {
    id: "coop_scholarship",
    categoryKey: "education",
    officialLink: "https://www.tn.gov.in/",
    minAge: 16,
    maxAge: 25,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 300000,
    educations: ["10th Pass", "12th Pass", "Diploma"],
    occupations: ["Student"],
    tags: { isStudent: true },
    en: {
      name: "TN Co-operative Education Scholarship",
      category: "Education Schemes",
      benefits: "Scholarship of up to ₹5,000 per academic year for pursuing professional and collegiate degrees.",
      eligibility: "Children of registered members of Co-operative Societies in Tamil Nadu, with family income under ₹3 Lakhs.",
      documents: ["Co-operative Society Member Proof", "College Bonafide Certificate", "Marksheet of qualifying exam", "Income Certificate", "Bank Passbook"],
      steps: [
        "Obtain the physical scholarship form from your local Co-operative Society office.",
        "Get membership verification seal from the society president/secretary.",
        "Fill out application and attach collegiate documents.",
        "Submit it back to the Co-operative Society for financial sanction."
      ],
      updated: "December 2025"
    },
    ta: {
      name: "கூட்டுறவு கல்வி உதவித்தொகை",
      category: "கல்வி திட்டங்கள்",
      benefits: "பட்டப்படிப்பு, டிப்ளமோ பயிலும் மாணவர்களுக்கு கல்வி ஆண்டிற்கு ₹5,000 வரை நிதியுதவி.",
      eligibility: "தமிழ்நாடு கூட்டுறவுச் சங்கங்களில் உறுப்பினர்களாக உள்ளவர்களின் பிள்ளைகள், குடும்ப வருமானம் ₹3 லட்சத்திற்குள் இருக்க வேண்டும்.",
      documents: ["கூட்டுறவுச் சங்க உறுப்பினர் சான்று", "கல்லூரி சேர்க்கை சான்றிதழ்", "மதிப்பெண் பட்டியல்", "வருமானச் சான்றிதழ்", "வங்கி கணக்கு புத்தகம்"],
      steps: [
        "உள்ளூர் கூட்டுறவுச் சங்க அலுவலகத்தில் விண்ணப்பப் படிவத்தைப் பெறவும்.",
        "சங்கத் தலைவரிடம் உறுப்பினர் சரிபார்ப்பு கையொப்பம் பெறவும்.",
        "விண்ணப்பத்தை பூர்த்தி செய்து கல்லூரி சான்றுகளுடன் சங்கத்தில் சமர்ப்பிக்கவும்."
      ],
      updated: "டிசம்பர் 2025"
    }
  },
  {
    id: "free_sewing_machine",
    categoryKey: "women",
    officialLink: "https://www.tn.gov.in/",
    minAge: 20,
    maxAge: 40,
    genders: ["Female"],
    states: ["Tamil Nadu"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 72000,
    educations: ["All"],
    occupations: ["Unemployed", "Self Employed"],
    tags: { isWomen: true },
    en: {
      name: "Free Sewing Machine Scheme (Sathyavani Muthu Ammaiyar Memorial)",
      category: "Women Welfare Schemes",
      benefits: "Free sewing machine provided to economically backward women to support self-employment.",
      eligibility: "Women aged 20 to 40 with annual family income under ₹72,000. Preference for widows, destitute, and differently-abled women.",
      documents: ["Aadhaar Card", "Income Certificate", "Age Certificate (Proof of age 20-40)", "Sewing Training Certificate (minimum 6 months course)", "Widow/Destitute Certificate (if applicable)"],
      steps: [
        "Visit the District Social Welfare Office (DSWO) or download form online.",
        "Attach sewing course certificate and income/caste papers.",
        "Submit application to DSWO office in your district.",
        "Physical inspection/verification will occur before sewing machine delivery."
      ],
      updated: "February 2026"
    },
    ta: {
      name: "இலவச தையல் இயந்திரம் வழங்கும் திட்டம் (சத்தியவாணி முத்து அம்மையார் நினைவு)",
      category: "மகளிர் நலத்திட்டங்கள்",
      benefits: "பொருளாதாரத்தில் பின்தங்கிய பெண்கள் சுயதொழில் செய்ய இலவச தையல் இயந்திரம் வழங்கப்படுகிறது.",
      eligibility: "20 முதல் 40 வயதுக்குட்பட்ட பெண்கள், குடும்ப வருமானம் ஆண்டிற்கு ₹72,000-க்குள் இருக்க வேண்டும். விதவைகள், ஆதரவற்றோருக்கு முன்னுரிமை.",
      documents: ["ஆதார் அட்டை", "வருமானச் சான்றிதழ்", "வயதுச் சான்றிதழ்", "தையல் பயிற்சி சான்றிதழ் (குறைந்தது 6 மாத கால படிப்பு)", "விதவை சான்று (பொருந்துமெனில்)"],
      steps: [
        "மாவட்ட சமூக நல அலுவலகத்தில் விண்ணப்பத்தைப் பெறவும் அல்லது பதிவிறக்கம் செய்யவும்.",
        "தையல் பயிற்சி சான்றிதழ் மற்றும் இதர சான்றுகளை இணைக்கவும்.",
        "விண்ணப்பத்தை மாவட்ட சமூக நல அலுவலகத்தில் சமர்ப்பிக்கவும்."
      ],
      updated: "பிப்ரவரி 2026"
    }
  },
  {
    id: "pmsby_insurance",
    categoryKey: "employment",
    officialLink: "https://www.jansuraksha.gov.in/",
    minAge: 18,
    maxAge: 70,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 10000000,
    educations: ["All"],
    occupations: ["Self Employed", "Salaried", "Unemployed", "Farmer", "Retired"],
    tags: {},
    en: {
      name: "Pradhan Mantri Suraksha Bima Yojana (PMSBY)",
      category: "Employment Schemes",
      benefits: "Accidental death and full disability insurance cover of ₹2 Lakhs, partial disability cover of ₹1 Lakh. Premium is only ₹20 per year.",
      eligibility: "All bank account holders aged between 18 and 70 years who give consent for auto-debit of premium.",
      documents: ["Aadhaar Card", "Bank Passbook (matching bank details)", "Nominee details"],
      steps: [
        "Log in to your bank's net banking portal.",
        "Search for 'Social Security Schemes' and select PMSBY.",
        "Choose account number, fill in Nominee details, and authorize auto-debit.",
        "Alternatively, visit your bank branch and submit the physical enrollment form."
      ],
      updated: "May 2026"
    },
    ta: {
      name: "பிரதம மந்திரி சுரக்ஷா பீமா யோஜனா (PMSBY)",
      category: "வேலைவாய்ப்பு திட்டங்கள்",
      benefits: "விபத்து மரணம் மற்றும் முழு ஊனத்திற்கு ₹2 லட்சம் காப்பீடு, பகுதி ஊனத்திற்கு ₹1 லட்சம் காப்பீடு. ஆண்டு பிரீமியம் வெறும் ₹20 மட்டுமே.",
      eligibility: "18 முதல் 70 வயதுடைய வங்கிக் கணக்கு வைத்திருக்கும் அனைத்து குடிமக்களும் இதற்குத் தகுதியானவர்கள் (பிரீமியம் தானாக கழிக்க ஒப்புதல் அளிக்க வேண்டும்).",
      documents: ["ஆதார் அட்டை", "வங்கி கணக்கு புத்தகம்", "வாரிசுதாரர் (Nominee) விவரங்கள்"],
      steps: [
        "உங்கள் வங்கியின் நெட் பேங்கிங் பக்கத்தில் உள்நுழையவும்.",
        "Social Security Schemes பிரிவில் PMSBY என்பதைத் தேர்ந்தெடுக்கவும்.",
        "வாரிசுதாரர் விவரங்களை உள்ளிட்டு, தானியங்கி கட்டணம் கழிப்புக்கு ஒப்புதல் வழங்கவும்.",
        "அல்லது, வங்கி கிளையில் நேரடியாகப் படிவத்தை சமர்ப்பிக்கலாம்."
      ],
      updated: "மே 2026"
    }
  },
  {
    id: "nskfdc_loan",
    categoryKey: "employment",
    officialLink: "https://nskfdc.nic.in/",
    minAge: 18,
    maxAge: 60,
    genders: ["Male", "Female", "Other"],
    states: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Kerala", "Maharashtra", "Delhi", "Uttar Pradesh", "Other"],
    communities: ["General", "OBC", "BC", "MBC", "SC", "ST"],
    maxIncome: 300000,
    educations: ["All"],
    occupations: ["Unemployed", "Self Employed"],
    tags: { isDifferentlyAbled: true },
    en: {
      name: "National Safai Karamcharis Finance Loan (NSKFDC)",
      category: "Employment Schemes",
      benefits: "Highly subsidized micro-loans (interest rate 4% to 6% per annum) for purchase of sanitation machinery, small vehicles, or micro-businesses.",
      eligibility: "Safai Karamcharis (cleaners/scavengers) and their direct dependents, with family income below ₹3 Lakhs.",
      documents: ["Aadhaar Card", "Occupational Certificate from Local Body (Municipality/Panchayat)", "Bank Passbook", "Business quotation/plan", "Passport Photo"],
      steps: [
        "Obtain verification certificate of occupation from local municipality commissioner or village officer.",
        "Apply through the State Channelising Agency (SCA) or designated regional rural banks.",
        "Fill out application and submit business proposal.",
        "Once verified, loan is credited to the supplier/machinery vendor."
      ],
      updated: "April 2026"
    },
    ta: {
      name: "தூய்மைப் பணியாளர்களுக்கான தேசிய நிதி உதவிக் கடன் (NSKFDC)",
      category: "வேலைவாய்ப்பு திட்டங்கள்",
      benefits: "சுயதொழில் தொடங்க அல்லது தூய்மைப் பணி கருவிகள் வாங்க மிகக் குறைந்த வட்டியில் (4% முதல் 6% வரை) கடனுதவி.",
      eligibility: "தூய்மைப் பணியாளர்கள் மற்றும் அவர்களைச் சார்ந்த குடும்ப உறுப்பினர்கள், குடும்ப வருமானம் ₹3 லட்சத்திற்குள் இருக்க வேண்டும்.",
      documents: ["ஆதார் அட்டை", "உள்ளூர் அமைப்பிடமிருந்து பெறப்பட்ட தொழில் சான்றிதழ்", "வங்கி கணக்கு புத்தகம்", "தொழில் திட்டம் மற்றும் விலைப்பட்டியல்"],
      steps: [
        "மாநகராட்சி/நகராட்சி/ஊராட்சி அதிகாரியிடமிருந்து தூய்மைப் பணி செய்வதற்கான சான்றிதழைப் பெறவும்.",
        "மாநில மாற்று முகமை (State Channelising Agency) அல்லது கூட்டுறவு வங்கிகளில் விண்ணப்பிக்கவும்.",
        "விண்ணப்பத்துடன் தொழில் திட்டத்தைச் சமர்ப்பிக்கவும். சரிபார்த்த பின் கடன் வழங்கப்படும்."
      ],
      updated: "ஏப்ரல் 2026"
    }
  }
];

// ==========================================
// 3. Mock Authentication and Firestore Layer
// ==========================================
class MockAuthService {
  constructor() {
    this.currentUser = JSON.parse(localStorage.getItem('govassist_current_user')) || null;
    this.listeners = [];
  }

  onAuthStateChanged(callback) {
    this.listeners.push(callback);
    callback(this.currentUser);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notifyListeners() {
    this.listeners.forEach(callback => callback(this.currentUser));
  }

  createUserWithEmailAndPassword(email, password, displayName = "Citizen") {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let users = JSON.parse(localStorage.getItem('govassist_mock_users')) || [];
        if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
          return reject({ message: "Email address is already in use by another account." });
        }
        
        const newUser = {
          uid: 'mock_uid_' + Math.random().toString(36).substr(2, 9),
          email: email,
          displayName: displayName,
          emailVerified: false,
          createdAt: new Date().toISOString()
        };

        users.push({ ...newUser, password: password });
        localStorage.setItem('govassist_mock_users', JSON.stringify(users));

        this.currentUser = newUser;
        localStorage.setItem('govassist_current_user', JSON.stringify(newUser));
        this.notifyListeners();
        
        resolve({ user: newUser });
      }, 800);
    });
  }

  signInWithEmailAndPassword(email, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let users = JSON.parse(localStorage.getItem('govassist_mock_users')) || [];
        const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        if (!found) {
          return reject({ message: "Invalid email address or password combination." });
        }

        const loggedUser = {
          uid: found.uid,
          email: found.email,
          displayName: found.displayName,
          emailVerified: found.emailVerified,
          createdAt: found.createdAt
        };

        this.currentUser = loggedUser;
        localStorage.setItem('govassist_current_user', JSON.stringify(loggedUser));
        this.notifyListeners();

        resolve({ user: loggedUser });
      }, 800);
    });
  }

  signOut() {
    return new Promise((resolve) => {
      this.currentUser = null;
      localStorage.removeItem('govassist_current_user');
      this.notifyListeners();
      resolve();
    });
  }

  sendPasswordResetEmail(email) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        let users = JSON.parse(localStorage.getItem('govassist_mock_users')) || [];
        const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        if (!found) {
          return reject({ message: "User email address not found in system." });
        }
        resolve();
      }, 600);
    });
  }

  verifyEmailMock() {
    if (this.currentUser) {
      this.currentUser.emailVerified = true;
      localStorage.setItem('govassist_current_user', JSON.stringify(this.currentUser));
      
      // Update in global list
      let users = JSON.parse(localStorage.getItem('govassist_mock_users')) || [];
      const index = users.findIndex(u => u.uid === this.currentUser.uid);
      if (index !== -1) {
        users[index].emailVerified = true;
        localStorage.setItem('govassist_mock_users', JSON.stringify(users));
      }
      this.notifyListeners();
    }
  }
}

class MockFirestoreService {
  getUserProfile(uid) {
    return new Promise((resolve) => {
      const profiles = JSON.parse(localStorage.getItem('govassist_profiles')) || {};
      resolve(profiles[uid] || null);
    });
  }

  saveUserProfile(uid, data) {
    return new Promise((resolve) => {
      const profiles = JSON.parse(localStorage.getItem('govassist_profiles')) || {};
      profiles[uid] = {
        uid: uid,
        ...data,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('govassist_profiles', JSON.stringify(profiles));
      resolve();
    });
  }

  toggleFavorite(uid, schemeId) {
    return new Promise((resolve) => {
      const profiles = JSON.parse(localStorage.getItem('govassist_profiles')) || {};
      if (!profiles[uid]) {
        profiles[uid] = { uid: uid, favorites: [] };
      }
      if (!profiles[uid].favorites) {
        profiles[uid].favorites = [];
      }
      
      const idx = profiles[uid].favorites.indexOf(schemeId);
      if (idx === -1) {
        profiles[uid].favorites.push(schemeId);
      } else {
        profiles[uid].favorites.splice(idx, 1);
      }
      
      localStorage.setItem('govassist_profiles', JSON.stringify(profiles));
      resolve(profiles[uid].favorites);
    });
  }
}

// Instantiate wrappers
const mockAuth = new MockAuthService();
const mockDb = new MockFirestoreService();

// ==========================================
// 4. Combined Wrapper Layer (Real Firebase & Fallbacks)
// ==========================================
const AppAuth = {
  onAuthStateChanged(callback) {
    if (window.isFirebaseAvailable) {
      return window.auth.onAuthStateChanged(callback);
    } else {
      return mockAuth.onAuthStateChanged(callback);
    }
  },
  
  signUp(name, email, password) {
    if (window.isFirebaseAvailable) {
      return window.auth.createUserWithEmailAndPassword(email, password)
        .then((cred) => {
          return cred.user.updateProfile({ displayName: name }).then(() => {
            // Send real email verification
            cred.user.sendEmailVerification();
            // Create empty profile doc
            return window.db.collection('users').doc(cred.user.uid).set({
              uid: cred.user.uid,
              email: email,
              displayName: name,
              profileCompleted: false,
              favorites: []
            }).then(() => cred);
          });
        });
    } else {
      return mockAuth.createUserWithEmailAndPassword(email, password, name)
        .then((cred) => {
          return mockDb.saveUserProfile(cred.user.uid, {
            email: email,
            displayName: name,
            profileCompleted: false,
            favorites: []
          }).then(() => cred);
        });
    }
  },

  logIn(email, password) {
    if (window.isFirebaseAvailable) {
      return window.auth.signInWithEmailAndPassword(email, password);
    } else {
      return mockAuth.signInWithEmailAndPassword(email, password);
    }
  },

  logOut() {
    if (window.isFirebaseAvailable) {
      return window.auth.signOut();
    } else {
      return mockAuth.signOut();
    }
  },

  sendPasswordReset(email) {
    if (window.isFirebaseAvailable) {
      return window.auth.sendPasswordResetEmail(email);
    } else {
      return mockAuth.sendPasswordResetEmail(email);
    }
  },

  triggerEmailVerifyCheck() {
    if (window.isFirebaseAvailable) {
      // Reload current user to check if verified
      const user = window.auth.currentUser;
      if (user) {
        return user.reload().then(() => user.emailVerified);
      }
      return Promise.resolve(false);
    } else {
      mockAuth.verifyEmailMock();
      return Promise.resolve(true);
    }
  },

  resendVerificationEmail() {
    if (window.isFirebaseAvailable) {
      const user = window.auth.currentUser;
      if (user) {
        return user.sendEmailVerification();
      }
      return Promise.reject({ message: "No active session." });
    } else {
      return Promise.resolve(); // Instant simulated resend
    }
  }
};

const AppDb = {
  getProfile(uid) {
    if (window.isFirebaseAvailable) {
      return window.db.collection('users').doc(uid).get().then(doc => {
        return doc.exists ? doc.data() : null;
      });
    } else {
      return mockDb.getUserProfile(uid);
    }
  },

  saveProfile(uid, data) {
    if (window.isFirebaseAvailable) {
      return window.db.collection('users').doc(uid).set(data, { merge: true });
    } else {
      return mockDb.saveUserProfile(uid, data);
    }
  },

  toggleFavorite(uid, schemeId) {
    if (window.isFirebaseAvailable) {
      const userRef = window.db.collection('users').doc(uid);
      return window.db.runTransaction((transaction) => {
        return transaction.get(userRef).then((doc) => {
          if (!doc.exists) {
            throw "User profile document does not exist!";
          }
          let favorites = doc.data().favorites || [];
          const index = favorites.indexOf(schemeId);
          if (index === -1) {
            favorites.push(schemeId);
          } else {
            favorites.splice(index, 1);
          }
          transaction.update(userRef, { favorites: favorites });
          return favorites;
        });
      });
    } else {
      return mockDb.toggleFavorite(uid, schemeId);
    }
  }
};

// ==========================================
// 5. Global State
// ==========================================
let currentUser = null;
let userProfile = null;
let currentLang = localStorage.getItem('govassist_lang') || 'en';
let activeDashTab = 'eligible'; // 'eligible', 'all', 'favorites'
let notificationList = [
  { id: 1, title_en: "Pudhumai Penn application cycle updated for 2026", title_ta: "புதுமைப் பெண் விண்ணப்ப சுழற்சி 2026-க்காக புதுப்பிக்கப்பட்டது", time_en: "1 hour ago", time_ta: "1 மணிநேரத்திற்கு முன்பு", unread: true },
  { id: 2, title_en: "PM Kisan 17th Installment released online", title_ta: "பிரதமர் கிசான் 17வது தவணை ஆன்லைனில் வெளியிடப்பட்டது", time_en: "1 day ago", time_ta: "1 நாளுக்கு முன்பு", unread: true },
  { id: 3, title_en: "Tamil Nadu Free Bicycle Scheme added to portal", title_ta: "தமிழக அரசின் இலவச மிதிவண்டி திட்டம் இணைக்கப்பட்டது", time_en: "3 days ago", time_ta: "3 நாட்களுக்கு முன்பு", unread: false }
];

// ==========================================
// 6. Init & Routing
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  // Bind Language Toggle
  document.getElementById('lang-toggle-btn').addEventListener('click', toggleLanguage);
  updateLanguageDisplay();

  // Navigation Routing listener
  window.addEventListener('hashchange', router);
  router();

  // Bind Auth Listeners
  AppAuth.onAuthStateChanged((user) => {
    currentUser = user;
    if (user) {
      // Toggle navbar views
      document.querySelectorAll('.auth-only').forEach(el => el.classList.remove('hidden'));
      document.getElementById('guest-actions').classList.add('hidden');
      document.getElementById('user-actions').classList.remove('hidden');
      document.getElementById('user-display-name').textContent = user.displayName || "Citizen";
      document.getElementById('dropdown-user-name').textContent = user.displayName || "Citizen";
      document.getElementById('dropdown-user-email').textContent = user.email;
      document.getElementById('user-avatar').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || "Citizen")}&background=0b3c5d&color=fff`;

      // Check Verification Status
      updateVerificationBanner(user.emailVerified);

      // Load Profile
      AppDb.getProfile(user.uid).then(profile => {
        userProfile = profile;
        updateProfileStatusBadge();
        
        // If profile is incomplete, force them to profile edit wizard
        if (!profile || !profile.profileCompleted) {
          showNotification("Please complete your profile to see eligible benefits.", "warning");
          window.location.hash = "#profile-edit";
        } else {
          // Pre-fill profile wizard form
          prefillProfileForm(profile);
          // Run eligibility matchmaking
          renderDashboard();
        }
      });
    } else {
      // Guest status
      userProfile = null;
      document.querySelectorAll('.auth-only').forEach(el => el.classList.add('hidden'));
      document.getElementById('guest-actions').classList.remove('hidden');
      document.getElementById('user-actions').classList.add('hidden');
      updateVerificationBanner(true); // Hide verification banner

      // If they are on a protected view, redirect to home
      const protectedHashes = ['#dashboard', '#favorites', '#profile-edit'];
      if (protectedHashes.includes(window.location.hash)) {
        window.location.hash = "#home";
      }
    }
  });

  // Bind dropdown toggles
  document.getElementById('user-menu-trigger').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('dropdown-menu').classList.toggle('active');
  });

  document.getElementById('notif-trigger').addEventListener('click', (e) => {
    e.stopPropagation();
    document.getElementById('notif-dropdown').classList.toggle('active');
    // Mark notifications as read
    notificationList.forEach(n => n.unread = false);
    renderNotifications();
  });

  document.addEventListener('click', () => {
    document.getElementById('dropdown-menu').classList.remove('active');
    document.getElementById('notif-dropdown').classList.remove('active');
  });

  // Mobile menu toggle
  document.getElementById('mobile-menu-toggle').addEventListener('click', () => {
    const navMenu = document.getElementById('nav-menu');
    navMenu.style.display = (navMenu.style.display === 'flex') ? 'none' : 'flex';
    navMenu.style.flexDirection = 'column';
    navMenu.style.position = 'absolute';
    navMenu.style.top = 'var(--header-height)';
    navMenu.style.left = '0';
    navMenu.style.width = '100%';
    navMenu.style.backgroundColor = '#ffffff';
    navMenu.style.borderBottom = '1px solid var(--border)';
    navMenu.style.padding = '10px 0';
  });

  // Form Submit Binders
  bindAuthForms();
  bindProfileForm();
  bindDashboardFilters();
  bindNotifications();
  bindAIWidget();
  bindModals();
}

// Router Logic
function router() {
  const hash = window.location.hash || '#home';
  
  // Close mobile menus on route change
  if (window.innerWidth <= 768) {
    document.getElementById('nav-menu').style.display = 'none';
  }

  // Deactivate all sections
  document.querySelectorAll('.view-section').forEach(section => {
    section.classList.remove('active');
  });

  // Activate destination section
  const targetSection = document.querySelector(hash);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update active nav-links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === hash) {
      link.classList.add('active');
    }
  });

  // Scroll to top
  window.scrollTo(0, 0);

  // View specific setups
  if (hash === '#dashboard' && currentUser) {
    if (userProfile && userProfile.annualIncome) {
      const incomeSlider = document.getElementById('filter-income');
      if (incomeSlider) {
        incomeSlider.value = userProfile.annualIncome;
        document.getElementById('income-slider-val').textContent = userProfile.annualIncome >= 1000000 ? "₹10,00,000+" : `₹${userProfile.annualIncome.toLocaleString('en-IN')}`;
      }
    }
    renderDashboard();
  } else if (hash === '#favorites' && currentUser) {
    renderFavorites();
  }
}

// ==========================================
// 7. Translation rendering
// ==========================================
function toggleLanguage() {
  currentLang = (currentLang === 'en') ? 'ta' : 'en';
  localStorage.setItem('govassist_lang', currentLang);
  updateLanguageDisplay();
}

function updateLanguageDisplay() {
  const btnText = document.getElementById('lang-btn-text');
  btnText.textContent = (currentLang === 'en') ? 'தமிழ்' : 'English';

  // Iterate translated items
  document.querySelectorAll('.lang-trans').forEach(el => {
    const key = el.getAttribute('data-key');
    if (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) {
      el.innerHTML = TRANSLATIONS[currentLang][key];
    }
  });

  // Update form inputs placeholders
  const searchInput = document.getElementById('filter-search');
  if (searchInput) {
    searchInput.placeholder = (currentLang === 'en') ? "Search by name, tags..." : "திட்டங்கள், தகுதிகள் தேடு...";
  }

  const chatInput = document.getElementById('chat-input');
  if (chatInput) {
    chatInput.placeholder = (currentLang === 'en') ? "Type your query here..." : "கேள்விகளை இங்கே டைப் செய்யவும்...";
  }

  // Refresh dynamic dashboard, favorites and chatbot if they are active
  if (currentUser) {
    renderDashboard();
    renderFavorites();
    updateProfileStatusBadge();
    updateQuickProfileBadge();
  }
  renderNotifications();
}

// ==========================================
// 8. Auth logic
// ==========================================
function bindAuthForms() {
  // Tabs toggle
  document.getElementById('tab-login-btn').addEventListener('click', () => {
    document.getElementById('tab-login-btn').classList.add('active');
    document.getElementById('tab-signup-btn').classList.remove('active');
    document.getElementById('auth-login-box').classList.remove('hidden');
    document.getElementById('auth-signup-box').classList.add('hidden');
  });

  document.getElementById('tab-signup-btn').addEventListener('click', () => {
    document.getElementById('tab-signup-btn').classList.add('active');
    document.getElementById('tab-login-btn').classList.remove('active');
    document.getElementById('auth-signup-box').classList.remove('hidden');
    document.getElementById('auth-login-box').classList.add('hidden');
  });

  // Login Form
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value;

    AppAuth.logIn(email, pass)
      .then(() => {
        showNotification(currentLang === 'en' ? "Welcome back! Login successful." : "மகிழ்ச்சி! உள்நுழைவு வெற்றிகரமாக முடிந்தது.", "success");
        window.location.hash = "#dashboard";
        document.getElementById('login-form').reset();
      })
      .catch(err => {
        showNotification(err.message, "danger");
      });
  });

  // Signup Form
  document.getElementById('signup-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const pass = document.getElementById('signup-password').value;
    const confirmPass = document.getElementById('signup-confirm-password').value;

    if (pass.length < 6) {
      showNotification(currentLang === 'en' ? "Password must be at least 6 characters." : "கடவுச்சொல் குறைந்தது 6 எழுத்துக்களைக் கொண்டிருக்க வேண்டும்.", "danger");
      return;
    }
    if (pass !== confirmPass) {
      showNotification(currentLang === 'en' ? "Passwords do not match." : "கடவுச்சொற்கள் பொருந்தவில்லை.", "danger");
      return;
    }

    AppAuth.signUp(name, email, pass)
      .then(() => {
        showNotification(currentLang === 'en' ? "Registration successful! Verification email sent." : "பதிவு வெற்றிகரமாக முடிந்தது! சரிபார்ப்பு மின்னஞ்சல் அனுப்பப்பட்டுள்ளது.", "success");
        window.location.hash = "#profile-edit";
        document.getElementById('signup-form').reset();
      })
      .catch(err => {
        showNotification(err.message, "danger");
      });
  });

  // Forgot Password Form
  document.getElementById('forgot-password-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('forgot-email').value.trim();

    AppAuth.sendPasswordReset(email)
      .then(() => {
        showNotification(currentLang === 'en' ? "Password reset link sent to your email." : "கடவுச்சொல் மீட்டமைப்பு இணைப்பு உங்கள் மின்னஞ்சலுக்கு அனுப்பப்பட்டது.", "success");
        window.location.hash = "#login";
        document.getElementById('forgot-password-form').reset();
      })
      .catch(err => {
        showNotification(err.message, "danger");
      });
  });

  // Logout trigger
  document.getElementById('logout-btn').addEventListener('click', () => {
    AppAuth.logOut().then(() => {
      showNotification(currentLang === 'en' ? "Logged out successfully." : "வெளியேற்றம் வெற்றிகரமாக முடிந்தது.", "success");
      window.location.hash = "#home";
    });
  });

  // Resend and check verification buttons
  document.getElementById('resend-verification-btn').addEventListener('click', () => {
    AppAuth.resendVerificationEmail()
      .then(() => {
        showNotification(currentLang === 'en' ? "Verification email resent." : "சரிபார்ப்பு மின்னஞ்சல் மீண்டும் அனுப்பப்பட்டது.", "success");
      })
      .catch(err => showNotification(err.message, "danger"));
  });

  document.getElementById('check-verification-btn').addEventListener('click', () => {
    AppAuth.triggerEmailVerifyCheck().then(isVerified => {
      if (isVerified) {
        showNotification(currentLang === 'en' ? "Email verified!" : "மின்னஞ்சல் சரிபார்க்கப்பட்டது!", "success");
        updateVerificationBanner(true);
        if (currentUser) {
          currentUser.emailVerified = true;
        }
        renderDashboard();
      } else {
        showNotification(currentLang === 'en' ? "Email is not verified yet. Please check your inbox/spam folder." : "மின்னஞ்சல் இன்னும் சரிபார்க்கப்படவில்லை. ஸ்பேம் கோப்புறையை சரிபார்க்கவும்.", "warning");
      }
    });
  });
}

function updateVerificationBanner(isVerified) {
  const banner = document.getElementById('verification-banner');
  if (isVerified) {
    banner.classList.add('hidden');
  } else {
    banner.classList.remove('hidden');
  }
}

function updateProfileStatusBadge() {
  const badge = document.getElementById('profile-status-badge');
  if (badge) {
    if (userProfile && userProfile.profileCompleted) {
      badge.textContent = currentLang === 'en' ? "Profile Completed" : "சுயவிவரம் முடிந்தது";
      badge.className = "profile-completed-badge completed";
    } else {
      badge.textContent = currentLang === 'en' ? "Profile Incomplete" : "சுயவிவரம் முடியாதது";
      badge.className = "profile-completed-badge";
    }
  }
}

// ==========================================
// 9. Profile Setup Wizard
// ==========================================
function bindProfileForm() {
  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentUser) return;

    const age = parseInt(document.getElementById('prof-age').value);
    const income = parseInt(document.getElementById('prof-income').value);

    if (isNaN(age) || age < 1 || age > 120) {
      showNotification(currentLang === 'en' ? "Please enter a valid age." : "சரியான வயதை உள்ளிடவும்.", "danger");
      return;
    }
    if (isNaN(income) || income < 0) {
      showNotification(currentLang === 'en' ? "Please enter a valid annual income." : "சரியான குடும்ப வருமானத்தை உள்ளிடவும்.", "danger");
      return;
    }

    const updatedProfile = {
      uid: currentUser.uid,
      email: currentUser.email,
      displayName: currentUser.displayName,
      profileCompleted: true,
      state: document.getElementById('prof-state').value,
      age: age,
      gender: document.getElementById('prof-gender').value,
      community: document.getElementById('prof-community').value,
      annualIncome: income,
      education: document.getElementById('prof-education').value,
      occupation: document.getElementById('prof-occupation').value,
      tags: {
        isStudent: document.getElementById('tag-student').checked,
        isFarmer: document.getElementById('tag-farmer').checked,
        isWomen: document.getElementById('tag-women').checked,
        isSeniorCitizen: document.getElementById('tag-senior').checked,
        isDifferentlyAbled: document.getElementById('tag-disabled').checked
      },
      favorites: userProfile ? (userProfile.favorites || []) : []
    };

    AppDb.saveProfile(currentUser.uid, updatedProfile)
      .then(() => {
        userProfile = updatedProfile;
        updateProfileStatusBadge();
        updateQuickProfileBadge();
        showNotification(currentLang === 'en' ? "Profile updated successfully!" : "சுயவிவரம் வெற்றிகரமாக சேமிக்கப்பட்டது!", "success");
        window.location.hash = "#dashboard";
      })
      .catch(err => showNotification(err.message, "danger"));
  });
}

function prefillProfileForm(profile) {
  if (!profile) return;
  if (profile.state) document.getElementById('prof-state').value = profile.state;
  if (profile.age) document.getElementById('prof-age').value = profile.age;
  if (profile.gender) document.getElementById('prof-gender').value = profile.gender;
  if (profile.community) document.getElementById('prof-community').value = profile.community;
  if (profile.annualIncome) document.getElementById('prof-income').value = profile.annualIncome;
  if (profile.education) document.getElementById('prof-education').value = profile.education;
  if (profile.occupation) document.getElementById('prof-occupation').value = profile.occupation;

  if (profile.tags) {
    document.getElementById('tag-student').checked = !!profile.tags.isStudent;
    document.getElementById('tag-farmer').checked = !!profile.tags.isFarmer;
    document.getElementById('tag-women').checked = !!profile.tags.isWomen;
    document.getElementById('tag-senior').checked = !!profile.tags.isSeniorCitizen;
    document.getElementById('tag-disabled').checked = !!profile.tags.isDifferentlyAbled;
  }
}

function updateQuickProfileBadge() {
  const quickDesc = document.getElementById('quick-profile-desc');
  const titleName = document.getElementById('dash-user-name-title');
  if (currentUser) {
    titleName.textContent = currentUser.displayName || "Citizen";
  }
  if (quickDesc && userProfile) {
    const state = userProfile.state || "Central";
    const edu = userProfile.education || "";
    const comm = userProfile.community || "";
    quickDesc.textContent = `${state} • ${edu} • ${comm}`;
  }
}

// ==========================================
// 10. Eligibility Matching Engine & Filter
// ==========================================
function evaluateEligibility(scheme, profile) {
  if (!profile) return false;

  // 1. Age criteria
  if (profile.age < scheme.minAge || profile.age > scheme.maxAge) return false;

  // 2. Gender criteria
  if (scheme.genders !== 'All' && !scheme.genders.includes(profile.gender)) return false;

  // 3. State criteria
  if (!scheme.states.includes(profile.state)) return false;

  // 4. Community criteria
  if (scheme.communities !== 'All' && !scheme.communities.includes(profile.community)) return false;

  // 5. Income criteria
  if (profile.annualIncome > scheme.maxIncome) return false;

  // 6. Education criteria
  if (scheme.educations[0] !== 'All' && !scheme.educations.includes(profile.education)) return false;

  // 7. Occupation criteria
  if (scheme.occupations[0] !== 'All' && !scheme.occupations.includes(profile.occupation)) return false;

  // 8. Specific tag checks
  if (scheme.tags) {
    for (const key in scheme.tags) {
      if (scheme.tags[key] && !profile.tags[key]) {
        return false;
      }
    }
  }

  return true;
}

function renderDashboard() {
  updateQuickProfileBadge();
  const container = document.getElementById('schemes-list-container');
  const emptyState = document.getElementById('schemes-empty-state');
  if (!container) return;

  container.innerHTML = '';
  
  // Verification locked state for Eligible schemes tab
  if (activeDashTab === 'eligible' && currentUser && !currentUser.emailVerified) {
    container.innerHTML = `
      <div class="verification-locked-state py-5 text-center w-100 card border-top" style="border-radius: var(--radius-md); padding: 40px; background-color: var(--bg-card); display: flex; flex-direction: column; align-items: center; justify-content: center; box-shadow: var(--shadow-sm); grid-column: span 12;">
        <div class="mb-4" style="font-size: 3.5rem; color: var(--danger);">
          <i class="fa-solid fa-envelope-open-text"></i>
        </div>
        <h3 class="mb-2" style="font-family: var(--font-title); font-size: 1.4rem; color: var(--primary-dark); font-weight: 700;">
          \${currentLang === 'en' ? 'Email Verification Required' : 'மின்னஞ்சல் சரிபார்ப்பு தேவை'}
        </h3>
        <p class="text-gray mb-4" style="max-width: 500px; line-height: 1.6; font-size: 0.95rem;">
          \${currentLang === 'en' 
            ? 'Please verify your email address to unlock personalized scheme matching based on your profile.' 
            : 'உங்கள் சுயவிவரத்தின் அடிப்படையில் தனிப்பயனாக்கப்பட்ட திட்ட பொருத்தத்தைப் பார்க்க உங்கள் மின்னஞ்சல் முகவரியைச் சரிபார்க்கவும்.'}
        </p>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; justify-content: center;">
          <button class="btn btn-primary" onclick="AppAuth.resendVerificationEmail().then(() => showNotification(currentLang === 'en' ? 'Verification email resent.' : 'சரிபார்ப்பு மின்னஞ்சல் மீண்டும் அனுப்பப்பட்டது.', 'success')).catch(err => showNotification(err.message, 'danger'))">
            <i class="fa-solid fa-paper-plane"></i> \${currentLang === 'en' ? 'Resend Verification Email' : 'சரிபார்ப்பு மின்னஞ்சலை மீண்டும் அனுப்பு'}
          </button>
          <button class="btn btn-outline" onclick="AppAuth.triggerEmailVerifyCheck().then(isVerified => { if (isVerified) { showNotification(currentLang === 'en' ? 'Email verified!' : 'மின்னஞ்சல் சரிபார்க்கப்பட்டது!', 'success'); updateVerificationBanner(true); if (currentUser) { currentUser.emailVerified = true; } renderDashboard(); } else { showNotification(currentLang === 'en' ? 'Email is not verified yet.' : 'மின்னஞ்சல் இன்னும் சரிபார்க்கப்படவில்லை.', 'warning'); } })">
            <i class="fa-solid fa-circle-check"></i> \${currentLang === 'en' ? 'I Have Verified' : 'நான் சரிபார்த்துவிட்டேன்'}
          </button>
        </div>
      </div>
    `;
    if (emptyState) emptyState.classList.add('hidden');
    const eligibleCountEl = document.getElementById('eligible-schemes-count');
    if (eligibleCountEl) eligibleCountEl.textContent = '0';
    return;
  }
  
  // Filter settings
  const keyword = document.getElementById('filter-search').value.toLowerCase();
  const stateVal = document.getElementById('filter-state').value;
  const catVal = document.getElementById('filter-category').value;
  const eduVal = document.getElementById('filter-education').value;
  const occVal = document.getElementById('filter-occupation').value;
  const incomeVal = parseInt(document.getElementById('filter-income').value);

  // Document fragment for performance
  let eligibleCount = 0;
  let favoritesCount = userProfile ? (userProfile.favorites || []).length : 0;
  
  SCHEMES_DB.forEach(scheme => {
    // Check dynamic eligibility matching status
    const isEligible = evaluateEligibility(scheme, userProfile);
    if (isEligible) eligibleCount++;

    // Apply dashboard filters
    // 1. Tab filtering
    if (activeDashTab === 'eligible' && !isEligible) return;
    if (activeDashTab === 'favorites') {
      const isFav = userProfile && userProfile.favorites && userProfile.favorites.includes(scheme.id);
      if (!isFav) return;
    }

    // 2. Sidebar Search
    const localized = scheme[currentLang];
    const matchesKeyword = localized.name.toLowerCase().includes(keyword) || 
                           localized.category.toLowerCase().includes(keyword) || 
                           localized.benefits.toLowerCase().includes(keyword);
    if (!matchesKeyword) return;

    // 3. State filter
    if (stateVal !== 'All') {
      if (stateVal === 'Central' && scheme.states.length < 8) return; // Central schemes are valid for all states (represented by length of states)
      if (stateVal === 'Tamil Nadu' && !scheme.states.includes('Tamil Nadu')) return;
      if (stateVal === 'Other' && scheme.states.includes('Tamil Nadu') && scheme.states.length === 1) return;
    }

    // 4. Category filter
    if (catVal !== 'All' && scheme.en.category !== catVal) return;

    // 5. Education filter
    if (eduVal !== 'All' && scheme.educations[0] !== 'All' && !scheme.educations.includes(eduVal)) return;

    // 6. Occupation filter
    if (occVal !== 'All' && scheme.occupations[0] !== 'All' && !scheme.occupations.includes(occVal)) return;

    // 7. Income limit slider
    if (scheme.maxIncome < incomeVal) return;

    // Render the card
    const card = createSchemeCard(scheme, isEligible);
    container.appendChild(card);
  });

  // Update counts
  document.getElementById('eligible-schemes-count').textContent = eligibleCount;
  document.getElementById('fav-schemes-count').textContent = favoritesCount;

  // Empty state handling
  if (container.children.length === 0) {
    emptyState.classList.remove('hidden');
  } else {
    emptyState.classList.add('hidden');
  }
}

function createSchemeCard(scheme, isEligible) {
  const localized = scheme[currentLang];
  const card = document.createElement('div');
  card.className = `scheme-card ${isEligible ? 'eligible-border' : ''}`;
  
  const isFav = userProfile && userProfile.favorites && userProfile.favorites.includes(scheme.id);

  card.innerHTML = `
    <div>
      <div class="scheme-card-header">
        <span class="scheme-card-cat cat-${scheme.categoryKey}-badge">${localized.category}</span>
        <button class="fav-card-btn ${isFav ? 'favorited' : ''}" data-id="${scheme.id}" aria-label="Toggle Favorite">
          <i class="fa-solid fa-star"></i>
        </button>
      </div>
      <h3>${localized.name}</h3>
      <div class="scheme-card-body">
        <div class="info-item">
          <strong>${currentLang === 'en' ? 'Benefits:' : 'நன்மைகள்:'}</strong>
          <span class="text-gray">${localized.benefits.substr(0, 100)}${localized.benefits.length > 100 ? '...' : ''}</span>
        </div>
        <div class="info-item">
          <strong>${currentLang === 'en' ? 'Eligibility:' : 'தகுதி:'}</strong>
          <span class="text-gray">${localized.eligibility.substr(0, 80)}${localized.eligibility.length > 80 ? '...' : ''}</span>
        </div>
      </div>
    </div>
    <div class="scheme-card-footer">
      <span class="scheme-updated-date">${currentLang === 'en' ? 'Updated:' : 'புதுப்பிக்கப்பட்டது:'} ${localized.updated}</span>
      <button class="btn btn-outline btn-xs view-details-btn" data-id="${scheme.id}">${currentLang === 'en' ? 'View Details' : 'விவரங்களைப் பார்'} <i class="fa-solid fa-chevron-right"></i></button>
    </div>
  `;

  // Favoriting bind
  card.querySelector('.fav-card-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    if (!currentUser) return;
    AppDb.toggleFavorite(currentUser.uid, scheme.id).then(newFavorites => {
      userProfile.favorites = newFavorites;
      showNotification(isFav ? 
        (currentLang === 'en' ? "Removed from favorites." : "விருப்பப்பட்டியலிலிருந்து நீக்கப்பட்டது.") : 
        (currentLang === 'en' ? "Saved to favorites!" : "விருப்பப்பட்டியலில் சேர்க்கப்பட்டது!"), 
        "success"
      );
      renderDashboard();
      renderFavorites();
    });
  });

  // Detail Modal Bind
  card.querySelector('.view-details-btn').addEventListener('click', () => {
    openSchemeDetailModal(scheme);
  });

  return card;
}

function renderFavorites() {
  const container = document.getElementById('favorites-list-container');
  const emptyState = document.getElementById('favorites-empty-state');
  if (!container) return;

  container.innerHTML = '';
  
  if (!userProfile || !userProfile.favorites || userProfile.favorites.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  SCHEMES_DB.forEach(scheme => {
    const isFav = userProfile.favorites.includes(scheme.id);
    if (!isFav) return;

    const isEligible = evaluateEligibility(scheme, userProfile);
    const card = createSchemeCard(scheme, isEligible);
    container.appendChild(card);
  });
}

function bindDashboardFilters() {
  // Tab Switch clicks
  document.getElementById('tab-eligible-schemes').addEventListener('click', () => {
    setDashboardTab('eligible');
  });
  document.getElementById('tab-all-schemes').addEventListener('click', () => {
    setDashboardTab('all');
  });
  document.getElementById('tab-favorite-schemes').addEventListener('click', () => {
    setDashboardTab('favorites');
  });

  // Filter input listeners
  document.getElementById('filter-search').addEventListener('input', renderDashboard);
  document.getElementById('filter-state').addEventListener('change', renderDashboard);
  document.getElementById('filter-category').addEventListener('change', renderDashboard);
  document.getElementById('filter-education').addEventListener('change', renderDashboard);
  document.getElementById('filter-occupation').addEventListener('change', renderDashboard);

  const slider = document.getElementById('filter-income');
  slider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    document.getElementById('income-slider-val').textContent = val >= 1000000 ? "₹10,00,000+" : `₹${val.toLocaleString('en-IN')}`;
    renderDashboard();
  });

  // Reset Filters
  document.getElementById('reset-filters-btn').addEventListener('click', () => {
    document.getElementById('filter-search').value = '';
    document.getElementById('filter-state').value = 'All';
    document.getElementById('filter-category').value = 'All';
    document.getElementById('filter-education').value = 'All';
    document.getElementById('filter-occupation').value = 'All';
    slider.value = 500000;
    document.getElementById('income-slider-val').textContent = "₹5,00,000";
    renderDashboard();
  });
}

function setDashboardTab(tabName) {
  activeDashTab = tabName;
  document.querySelectorAll('.dash-tab-btn').forEach(btn => btn.classList.remove('active'));
  
  if (tabName === 'eligible') {
    document.getElementById('tab-eligible-schemes').classList.add('active');
  } else if (tabName === 'all') {
    document.getElementById('tab-all-schemes').classList.add('active');
  } else if (tabName === 'favorites') {
    document.getElementById('tab-favorite-schemes').classList.add('active');
  }
  
  renderDashboard();
}

// ==========================================
// 11. Modals & Applications
// ==========================================
let currentSelectedScheme = null;

function bindModals() {
  // Details Modal close triggers
  document.getElementById('close-modal-btn').addEventListener('click', closeSchemeDetailModal);
  document.getElementById('modal-close-footer-btn').addEventListener('click', closeSchemeDetailModal);
  
  // Apply Button Trigger
  document.getElementById('modal-apply-btn').addEventListener('click', () => {
    if (currentSelectedScheme) {
      openDisclaimerConfirmModal(currentSelectedScheme);
    }
  });

  // Disclaimer close triggers
  document.getElementById('disc-cancel-btn').addEventListener('click', () => {
    document.getElementById('disclaimer-confirm-modal').classList.remove('active');
  });

  // Proceed Redirect
  document.getElementById('disc-proceed-btn').addEventListener('click', () => {
    if (currentSelectedScheme) {
      window.open(currentSelectedScheme.officialLink, '_blank', 'noopener,noreferrer');
      document.getElementById('disclaimer-confirm-modal').classList.remove('active');
      closeSchemeDetailModal();
    }
  });
}

function openSchemeDetailModal(scheme) {
  currentSelectedScheme = scheme;
  const localized = scheme[currentLang];

  document.getElementById('modal-scheme-cat').textContent = localized.category;
  document.getElementById('modal-scheme-cat').className = `scheme-detail-cat badge cat-${scheme.categoryKey}-badge`;
  document.getElementById('modal-scheme-title').textContent = localized.name;
  document.getElementById('modal-scheme-benefits').textContent = localized.benefits;
  document.getElementById('modal-scheme-eligibility').textContent = localized.eligibility;
  document.getElementById('modal-scheme-updated').textContent = localized.updated;

  // Render Documents
  const docsUl = document.getElementById('modal-scheme-docs');
  docsUl.innerHTML = '';
  localized.documents.forEach(doc => {
    const li = document.createElement('li');
    li.innerHTML = `<i class="fa-solid fa-square-check text-success"></i> ${doc}`;
    docsUl.appendChild(li);
  });

  // Render Steps
  const stepsOl = document.getElementById('modal-scheme-steps');
  stepsOl.innerHTML = '';
  localized.steps.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    stepsOl.appendChild(li);
  });

  document.getElementById('scheme-detail-modal').classList.add('active');
}

function closeSchemeDetailModal() {
  document.getElementById('scheme-detail-modal').classList.remove('active');
}

function openDisclaimerConfirmModal(scheme) {
  document.getElementById('redirect-url-preview').textContent = `URL: ${scheme.officialLink}`;
  document.getElementById('disclaimer-confirm-modal').classList.add('active');
}

// ==========================================
// 12. Notification Center
// ==========================================
function bindNotifications() {
  document.getElementById('clear-notif-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    notificationList = [];
    renderNotifications();
    showNotification(currentLang === 'en' ? "Notifications cleared." : "அறிவிப்புகள் நீக்கப்பட்டன.", "success");
  });
}

function renderNotifications() {
  const container = document.getElementById('notif-list');
  const badge = document.getElementById('notif-badge');
  if (!container) return;

  container.innerHTML = '';
  let unreadCount = 0;

  if (notificationList.length === 0) {
    container.innerHTML = `<div class="notif-empty">${currentLang === 'en' ? 'No new notifications' : 'புதிய அறிவிப்புகள் இல்லை'}</div>`;
    badge.classList.add('hidden');
    return;
  }

  notificationList.forEach(item => {
    if (item.unread) unreadCount++;

    const div = document.createElement('div');
    div.className = `notif-item ${item.unread ? 'unread' : ''}`;
    div.innerHTML = `
      <div class="notif-item-title">${currentLang === 'en' ? item.title_en : item.title_ta}</div>
      <div class="notif-item-time"><i class="fa-regular fa-clock"></i> ${currentLang === 'en' ? item.time_en : item.time_ta}</div>
    `;
    container.appendChild(div);
  });

  if (unreadCount > 0) {
    badge.textContent = unreadCount;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

// ==========================================
// 13. GovAssist AI Assistant (Chatbot)
// ==========================================
function bindAIWidget() {
  const wrapper = document.getElementById('ai-widget-wrapper');
  const trigger = document.getElementById('ai-widget-trigger');
  const chatWindow = document.getElementById('ai-chat-window');
  const closeBtn = document.getElementById('close-chat-btn');
  const form = document.getElementById('chat-input-form');
  const chatInput = document.getElementById('chat-input');

  trigger.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
  });

  closeBtn.addEventListener('click', () => {
    chatWindow.classList.remove('active');
  });

  // Handle suggestion chips
  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      submitUserQuery(query);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;
    submitUserQuery(query);
    chatInput.value = '';
  });
}

function submitUserQuery(query) {
  appendChatMessage(query, true);

  // Mock processing delay for dynamic feeling
  setTimeout(() => {
    const reply = generateAIResponse(query);
    appendChatMessage(reply, false);
  }, 600);
}

function appendChatMessage(text, isUser = false) {
  const container = document.getElementById('chat-messages-container');
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${isUser ? 'message-user' : 'message-bot'}`;
  
  // Format markdown-like bold text **text** into <strong>text</strong>
  const formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n/g, '<br>');

  msgDiv.innerHTML = `<div class="message-content">${formattedText}</div>`;
  
  // Insert before the suggestions list if suggestion chips exist
  const suggestions = document.getElementById('prompt-suggestions');
  if (suggestions && !isUser) {
    container.insertBefore(msgDiv, suggestions);
  } else {
    container.appendChild(msgDiv);
  }

  container.scrollTop = container.scrollHeight;
}

function generateAIResponse(query) {
  const q = query.toLowerCase();
  
  // Intent 1: "completed diploma and belong to BC category. What schemes am I eligible for?"
  if (q.includes('diploma') && q.includes('bc')) {
    const matches = SCHEMES_DB.filter(s => (s.educations.includes('Diploma') || s.educations.includes('All')) && s.communities.includes('BC'));
    if (matches.length > 0) {
      let reply = currentLang === 'en' ? 
        "Based on your diploma level education and BC category, you qualify for the following guidelines:\n\n" :
        "உங்கள் டிப்ளமோ கல்வி மற்றும் BC சமூகப் பிரிவின் அடிப்படையில் பின்வரும் திட்டங்களுக்கு நீங்கள் தகுதிபெற வாய்ப்புள்ளது:\n\n";
      
      matches.forEach(s => {
        const loc = s[currentLang];
        reply += `• **${loc.name}** (${loc.category})\n  *Benefits:* ${loc.benefits}\n  *Apply:* [Official Portal](${s.officialLink})\n\n`;
      });
      reply += currentLang === 'en' ? 
        "\n*Disclaimer: Please verify details on the official links before applying.*" :
        "\n*குறிப்பு: விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ தளம் சென்று தகவல்களை சரிபார்க்கவும்.*";
      return reply;
    }
  }

  // Intent 2: "What documents are required for PM Mudra Loan?"
  if (q.includes('mudra') && (q.includes('document') || q.includes('doc') || q.includes('ஆவணம்'))) {
    const mudra = SCHEMES_DB.find(s => s.id === 'pm_mudra');
    if (mudra) {
      const loc = mudra[currentLang];
      let reply = currentLang === 'en' ?
        `**PM Mudra Loan Required Documents Checklist:**\n\n` :
        `**முத்ரா கடன் திட்டத்திற்குத் தேவையான ஆவணங்கள்:**\n\n`;
      
      loc.documents.forEach(doc => {
        reply += `- ${doc}\n`;
      });
      reply += currentLang === 'en' ? 
        `\n**How to Apply:**\n${loc.steps.join('\n')}\n\nOfficial Link: ${mudra.officialLink}` :
        `\n**விண்ணப்பிக்கும் முறை:**\n${loc.steps.join('\n')}\n\nஅரசு தளம்: ${mudra.officialLink}`;
      return reply;
    }
  }

  // Intent 3: "How do I apply for PM Kisan?"
  if (q.includes('kisan') || q.includes('விவசாயி')) {
    const kisan = SCHEMES_DB.find(s => s.id === 'pm_kisan');
    if (kisan) {
      const loc = kisan[currentLang];
      let reply = currentLang === 'en' ?
        `**PM Kisan Samman Nidhi - Steps to Apply:**\n\n` :
        `**பிரதமர் கிசான் திட்டத்திற்கு விண்ணப்பிக்கும் முறைகள்:**\n\n`;
      
      loc.steps.forEach((step, idx) => {
        reply += `${idx + 1}. ${step}\n`;
      });
      
      reply += currentLang === 'en' ?
        `\n**Required Documents:**\n- ${loc.documents.join('\n- ')}\n\nOfficial Link: ${kisan.officialLink}` :
        `\n**தேவையான ஆவணங்கள்:**\n- ${loc.documents.join('\n- ')}\n\nஅரசு தளம்: ${kisan.officialLink}`;
      return reply;
    }
  }

  // General category queries
  if (q.includes('education') || q.includes('scholarship') || q.includes('படிப்பு') || q.includes('கல்வி')) {
    const matches = SCHEMES_DB.filter(s => s.categoryKey === 'education');
    let reply = currentLang === 'en' ? 
      "Here are the **Education & Scholarship schemes** available:\n\n" :
      "கிடைக்கக்கூடிய **கல்வி உதவித்தொகை திட்டங்கள்** இதோ:\n\n";
    matches.forEach(s => {
      reply += `• **${s[currentLang].name}**\n  *Benefits:* ${s[currentLang].benefits}\n`;
    });
    return reply;
  }

  if (q.includes('women') || q.includes('girl') || q.includes('பெண்') || q.includes('தையல்')) {
    const matches = SCHEMES_DB.filter(s => s.categoryKey === 'women');
    let reply = currentLang === 'en' ? 
      "Here are the **Women Welfare schemes** available:\n\n" :
      "கிடைக்கக்கூடிய **பெண்கள் நலத்திட்டங்கள்** இதோ:\n\n";
    matches.forEach(s => {
      reply += `• **${s[currentLang].name}**\n  *Benefits:* ${s[currentLang].benefits}\n`;
    });
    return reply;
  }

  // Default catch-all matching schemes
  let matches = [];
  SCHEMES_DB.forEach(s => {
    if (q.includes(s.id) || q.includes(s.en.name.toLowerCase()) || q.includes(s.ta.name)) {
      matches.push(s);
    }
  });

  if (matches.length > 0) {
    const s = matches[0];
    const loc = s[currentLang];
    return currentLang === 'en' ?
      `**${loc.name}**\n\n*Benefits:* ${loc.benefits}\n*Eligibility:* ${loc.eligibility}\n*Required Docs:* ${loc.documents.join(', ')}\n*Link:* ${s.officialLink}` :
      `**${loc.name}**\n\n*நன்மைகள்:* ${loc.benefits}\n*தகுதி வரம்பு:* ${loc.eligibility}\n*தேவையான ஆவணங்கள்:* ${loc.documents.join(', ')}\n*அரசு தளம்:* ${s.officialLink}`;
  }

  // Greeting
  if (q.includes('hello') || q.includes('hi') || q.includes('வணக்கம்') || q.includes('help')) {
    return currentLang === 'en' ?
      "Hello! How can I help you today? You can ask me about eligible schemes (e.g., 'What schemes qualify for BC students?'), required documents for loans, or how to apply for benefits." :
      "வணக்கம்! இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்? நீங்கள் தகுதியான திட்டங்கள், தேவையான ஆவணங்கள் அல்லது விண்ணப்பிக்கும் முறைகள் பற்றி என்னிடம் கேட்கலாம்.";
  }

  // Not matched response
  return currentLang === 'en' ?
    "I'm sorry, I couldn't find a specific match for your query in our local schemes database. You can try asking:\n- *'What documents are required for PM Mudra Loan?'*\n- *'I completed diploma and belong to BC category'* \n- *'How do I apply for PM Kisan?'*" :
    "மன்னிக்கவும், உங்களது கேள்விக்குரிய துல்லியமான பதில் கிடைக்கவில்லை. நீங்கள் பின்வருமாறு கேட்கலாம்:\n- *'முத்ரா கடனுக்கு என்ன ஆவணங்கள் தேவை?'*\n- *'டிப்ளமோ படித்துவிட்டு BC பிரிவைச் சேர்ந்த எனக்கு என்ன திட்டங்கள் உள்ளன?'*\n- *'பிரதமர் கிசான் திட்டத்திற்கு எவ்வாறு விண்ணப்பிப்பது?'*";
}

// ==========================================
// 14. Toast Notification Manager
// ==========================================
function showNotification(message, type = "success") {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconClass = 'fa-circle-check';
  if (type === 'danger') iconClass = 'fa-circle-xmark';
  if (type === 'warning') iconClass = 'fa-triangle-exclamation';

  toast.innerHTML = `
    <i class="fa-solid ${iconClass}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto-remove toast after 4 seconds
  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s reverse forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}
