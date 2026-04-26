/**
 * Interactive Election Assistant Logic
 * This implementation provides a complete enhanced version of the interactive election assistant.
 */

// Global User State
let userState = {
    country: null,
    age: null,
    isCitizen: null,
    isRegistered: null,
    currentStep: 'welcome'
};
let historyStack = [];

const savedState = localStorage.getItem("electionAssistantState");
if (savedState) {
    userState = JSON.parse(savedState);
    console.log("Resuming previous session...");
}

// Translations (Lightweight Multilingual Support)
const translations = {
    en: {
        appTitle: "Election Assistant",
        stepEligibility: "Eligibility",
        stepRegistration: "Registration",
        stepVoting: "Voting",
        welcomeTitle: "Welcome to Your Election Assistant",
        welcomeText: "Get ready for upcoming elections. We will guide you step-by-step through checking your eligibility, registering to vote, and the voting process itself.",
        startJourney: "Start My Voting Journey",
        askAgeTitle: "Let's check your eligibility",
        askAgeText: "Are you 18 years of age or older?",
        yes: "Yes",
        no: "No",
        askCountryTitle: "Select your country",
        askCountryText: "Where are you voting?",
        countryIndia: "India",
        countryOther: "Other",
        askCitizenTitle: "Citizenship Check",
        askCitizenText: "Are you a citizen of this country?",
        askRegisteredTitle: "Voter Registration",
        askRegisteredText: "Are you currently registered to vote (do you have a Voter ID)?",
        notEligibleTitle: "Not Currently Eligible",
        notEligibleText: "Based on your answers, you are currently not eligible to vote. You must be 18 or older and a citizen.",
        startOver: "Start Over",
        regGuideTitle: "Registration Guide",
        regGuideIntro: "Follow these steps to register as a voter:",
        regStep1Title: "Step 1: Visit NVSP Website",
        regStep1What: "What: Go to official voter registration portal",
        regStep1Why: "Why: This is where new voter applications are submitted",
        regStep1Tip: "Tip: Use correct spelling of your name as per Aadhaar",
        regStep2Title: "Step 2: Fill Form 6",
        regStep2What: "What: Complete the new voter registration form",
        regStep2Why: "Why: Form 6 is mandatory for first-time voters",
        regStep3Title: "Step 3: Upload Documents",
        regStep3What: "What: Upload your age proof, address proof, and photo",
        regStep3Why: "Why: Verification requires valid government documents",
        regStep3Tip: "Tip: Ensure images are clear and under the size limit",
        regStep4Title: "Step 4: Submit Application",
        regStep4What: "What: Submit the application and save the reference ID",
        regStep4Why: "Why: Reference ID is needed to track application status",
        reqDocsTitle: "Required Documents:",
        doc1: "Aadhaar Card → Identity proof",
        doc2: "Address Proof → Electricity bill / rental agreement",
        doc3: "Passport size photo",
        commonMistakesTitle: "Common Mistakes to Avoid:",
        mistake1: "Entering incorrect personal details",
        mistake2: "Uploading unclear documents",
        mistake3: "Missing application reference number",
        timelineTitle: "Expected Timeline",
        timelineNote: "Usually takes 2-4 weeks for processing.",
        markRegistered: "I Have Registered",
        voteGuideTitle: "Voting Process Guide",
        voteGuideIntro: "You are ready to vote! Follow these steps on election day:",
        voteStep1Title: "Step 1: Check Voter List",
        voteStep1What: "What: Verify your name on the electoral roll online",
        voteStep1Why: "Why: You can only vote if your name is on the active list",
        voteStep2Title: "Step 2: Find Polling Booth",
        voteStep2What: "What: Locate your designated voting center",
        voteStep2Why: "Why: Votes must be cast at your assigned specific location",
        voteStep3Title: "Step 3: Carry Valid ID",
        voteStep3What: "What: Bring Voter ID, Aadhaar, or PAN card",
        voteStep3Why: "Why: Officials must verify your identity before voting",
        voteStep3Tip: "Tip: Carry the original physical card, not a photo",
        voteStep4Title: "Step 4: Cast Your Vote",
        voteStep4What: "What: Verify identity, press EVM button, check VVPAT",
        voteStep4Why: "Why: Ensures your vote is recorded accurately and securely",
        voteTipsTitle: "Tips for Voting Day:",
        voteTip1: "Reach early to avoid long queues",
        voteTip2: "Carry valid ID proof",
        voteTip3: "Verify your vote on VVPAT",
        finishJourney: "Complete Journey",
        completeTitle: "Journey Complete!",
        completeText: "You are fully prepared for the upcoming elections. Remember, every vote counts!",
        processing: "Processing..."
    },
    hi: {
        appTitle: "चुनाव सहायक",
        stepEligibility: "पात्रता",
        stepRegistration: "पंजीकरण",
        stepVoting: "मतदान",
        welcomeTitle: "आपके चुनाव सहायक में आपका स्वागत है",
        welcomeText: "आगामी चुनावों के लिए तैयार हो जाइए। हम आपकी पात्रता जांचने, पंजीकरण करने और मतदान प्रक्रिया में चरण-दर-चरण मार्गदर्शन करेंगे।",
        startJourney: "मेरी मतदान यात्रा शुरू करें",
        askAgeTitle: "आइए आपकी पात्रता की जांच करें",
        askAgeText: "क्या आपकी आयु 18 वर्ष या उससे अधिक है?",
        yes: "हाँ",
        no: "नहीं",
        askCitizenTitle: "नागरिकता की जांच",
        askCitizenText: "क्या आप इस देश के नागरिक हैं?",
        askRegisteredTitle: "मतदाता पंजीकरण",
        askRegisteredText: "क्या आप वर्तमान में मतदान के लिए पंजीकृत हैं (क्या आपके पास वोटर आईडी है)?",
        notEligibleTitle: "वर्तमान में पात्र नहीं",
        notEligibleText: "आपके उत्तरों के आधार पर, आप वर्तमान में मतदान करने के पात्र नहीं हैं। आपकी आयु 18 या उससे अधिक और नागरिक होना चाहिए।",
        startOver: "फिर से शुरू करें",
        regGuideTitle: "पंजीकरण मार्गदर्शिका",
        regGuideIntro: "मतदाता के रूप में पंजीकरण करने के लिए इन चरणों का पालन करें:",
        regStep1: "NVSP वेबसाइट पर जाएं या वोटर हेल्पलाइन ऐप डाउनलोड करें।",
        regStep2: "नए मतदाता पंजीकरण के लिए फॉर्म 6 भरें।",
        regStep3: "आवश्यक दस्तावेज अपलोड करें (आयु प्रमाण, पता प्रमाण, फोटो)।",
        regStep4: "आवेदन जमा करें और संदर्भ आईडी नोट करें।",
        timelineTitle: "अपेक्षित समयरेखा",
        timelineNote: "आमतौर पर प्रसंस्करण में 2-4 सप्ताह लगते हैं।",
        markRegistered: "मैंने पंजीकरण कर लिया है",
        voteGuideTitle: "मतदान प्रक्रिया मार्गदर्शिका",
        voteGuideIntro: "आप मतदान करने के लिए तैयार हैं! चुनाव के दिन इन चरणों का पालन करें:",
        voteStep1: "ऑनलाइन मतदाता सूची में अपना नाम जांचें।",
        voteStep2: "अपना निर्धारित मतदान केंद्र खोजें।",
        voteStep3: "एक वैध आईडी ले जाएं (वोटर आईडी, आधार, पैन, आदि)।",
        voteStep4: "पहचान सत्यापित करें, EVM पर बटन दबाएं, और VVPAT पर्ची जांचें।",
        finishJourney: "यात्रा पूरी करें",
        completeTitle: "यात्रा पूरी हुई!",
        completeText: "आप आगामी चुनावों के लिए पूरी तरह तैयार हैं। याद रखें, हर वोट मायने रखता है!",
        processing: "प्रसंस्करण..."
    }
};

let currentLang = 'en';

// --- Core Logic ---

/**
 * decideNextStep determines the next logical UI state based on current user inputs.
 */
function decideNextStep(user) {
    if (user.country === null) return "askCountry";
    if (user.age === null) return "askAge";
    if (user.age < 18) return "notEligible";
    
    if (user.isCitizen === null) return "askCitizen";
    if (!user.isCitizen) return "notEligible";
    
    if (user.country === 'other') return "generalizedGuide";
    
    if (user.isRegistered === null) return "askRegistered";
    if (!user.isRegistered) return "registrationGuide";
    
    return "votingGuide";
}

function getApplicationStatus() {
    if (!userState.isRegistered) return "Submitted";
    if (userState.isRegistered && userState.currentStep !== "votingGuide") return "Under Review";
    return "Approved";
}

function pushHistory() {
    historyStack.push(JSON.parse(JSON.stringify(userState)));
    updateBackButton();
}

function goBack() {
    if (historyStack.length === 0) return;
    userState = historyStack.pop();
    saveUserProgress(userState);
    
    if (userState.currentStep === 'welcome') {
        const mainPanel = document.getElementById('mainPanel');
        mainPanel.innerHTML = '';
        const welcomeCard = document.createElement('div');
        welcomeCard.innerHTML = `<div class="card fade-in" id="welcomeCard"><h2 data-i18n="welcomeTitle">Welcome to Your Election Assistant</h2><p data-i18n="welcomeText">Get ready for upcoming elections. We will guide you step-by-step through checking your eligibility, registering to vote, and the voting process itself.</p><div class="button-group"><button id="startJourneyBtn" class="btn-primary" data-i18n="startJourney">Start My Voting Journey</button></div></div>`;
        mainPanel.appendChild(welcomeCard);
        document.getElementById('startJourneyBtn').addEventListener('click', startJourney);
        updateProgressBar('welcome');
        applyTranslations();
    } else {
        renderStep(userState.currentStep);
        updateProgressBar(userState.currentStep);
        applyTranslations();
    }
    updateBackButton();
}

function updateBackButton() {
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.disabled = historyStack.length === 0;
    }
}

/**
 * Handles user input, updates state, and advances the flow.
 */
function handleInput(field, value, btnElement) {
    if (btnElement) btnElement.disabled = true; // UX Micro-polish
    pushHistory();
    userState[field] = value;
    saveUserProgress(userState);
    advanceFlow();
}

/**
 * Evaluates the decision engine and renders the next step.
 */
function advanceFlow() {
    const nextStep = decideNextStep(userState);
    userState.currentStep = nextStep;
    
    // UX Micro-polish: Loading delay for perceived intelligence
    if (nextStep !== 'welcome') {
        renderStep('loading');
        applyTranslations();
    }
    
    setTimeout(() => {
        renderStep(nextStep);
        updateProgressBar(nextStep);
        applyTranslations();
    }, 400); // 400ms processing delay
}

// --- UI Rendering ---

function renderStep(stepId) {
    const mainPanel = document.getElementById('mainPanel');
    mainPanel.innerHTML = ''; // Clear current content

    const template = document.getElementById(`tpl-${stepId}`);
    if (template) {
        const clone = template.content.cloneNode(true);
        mainPanel.appendChild(clone);
        
        if (stepId === 'registrationGuide') {
            updateApplicationStatusUI();
        }
    } else {
        console.error(`Template tpl-${stepId} not found`);
    }
}

function updateApplicationStatusUI() {
    const stages = document.querySelectorAll('.status-stage');
    if (stages.length === 0) return;
    
    const status = getApplicationStatus();
    
    stages.forEach(stage => {
        stage.classList.remove('active');
        if (stage.dataset.status === status) {
            stage.classList.add('active');
        }
    });
}

function updateProgressBar(step) {
    const progressContainer = document.getElementById('progressContainer');
    const stepEl = document.getElementById('step-eligibility');
    const stepReg = document.getElementById('step-registration');
    const stepVote = document.getElementById('step-voting');
    
    // Show progress bar only after starting journey
    if (step === 'welcome') {
        progressContainer.classList.add('hidden');
        return;
    } else {
        progressContainer.classList.remove('hidden');
    }

    // Reset all
    [stepEl, stepReg, stepVote].forEach(el => {
        el.classList.remove('active', 'completed');
    });

    // Update based on step
    if (['askAge', 'askCitizen'].includes(step)) {
        stepEl.classList.add('active');
    } else if (['askRegistered', 'registrationGuide'].includes(step)) {
        stepEl.classList.add('completed');
        stepReg.classList.add('active');
    } else if (step === 'votingGuide') {
        stepEl.classList.add('completed');
        stepReg.classList.add('completed');
        stepVote.classList.add('active');
    } else if (step === 'journeyComplete') {
        stepEl.classList.add('completed');
        stepReg.classList.add('completed');
        stepVote.classList.add('completed');
    }
}

// --- Specific Actions ---

function startJourney(e) {
    if (e && e.target) e.target.disabled = true;
    pushHistory();
    advanceFlow();
}

function resetJourney(e) {
    if (e && e.target) e.target.disabled = true;
    historyStack = [];
    updateBackButton();
    userState = {
        country: null,
        age: null,
        isCitizen: null,
        isRegistered: null,
        currentStep: 'welcome'
    };
    saveUserProgress(userState);
    
    const mainPanel = document.getElementById('mainPanel');
    mainPanel.innerHTML = '';
    
    // Re-render welcome card manually since it's hardcoded initially (or we could use template)
    mainPanel.innerHTML = `
        <div class="card fade-in" id="welcomeCard">
            <h2 data-i18n="welcomeTitle">Welcome to Your Election Assistant</h2>
            <p data-i18n="welcomeText">Get ready for upcoming elections. We will guide you step-by-step through checking your eligibility, registering to vote, and the voting process itself.</p>
            <div class="button-group">
                <button id="startJourneyBtn" class="btn-primary" data-i18n="startJourney">Start My Voting Journey</button>
            </div>
        </div>
    `;
    
    document.getElementById('startJourneyBtn').addEventListener('click', startJourney);
    updateProgressBar('welcome');
    applyTranslations();
}

function simulateRegistrationSuccess(e) {
    if (e && e.target) e.target.disabled = true;
    pushHistory();
    // User claims to have finished registration
    userState.isRegistered = true;
    saveUserProgress(userState);
    advanceFlow();
}

function finishJourney(e) {
    if (e && e.target) e.target.disabled = true;
    pushHistory();
    userState.currentStep = 'journeyComplete';
    saveUserProgress(userState);
    advanceFlow(); // Using advanceFlow instead of renderStep for smooth loading transition
}

function handleQuery(e) {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const responseDiv = document.getElementById('chatResponse');
    if (!input || !responseDiv) return;
    
    let q = input.value.trim().toLowerCase();
    if (!q) return;
    
    let answer = "Please follow the steps above for guidance.";
    if (q.includes("document")) answer = "You need identity proof, address proof, and a photo.";
    else if (q.includes("register")) answer = "Register using your country's official election website.";
    else if (q.includes("vote")) answer = "Visit polling station with valid ID and cast your vote.";
    else if (q.includes("status")) answer = "Application typically takes 2–4 weeks.";
    
    responseDiv.innerText = answer;
    responseDiv.classList.remove('hidden');
    input.value = '';
}

// --- Localization ---

function changeLanguage(e) {
    currentLang = e.target.value;
    applyTranslations();
}

function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            el.innerText = translations[currentLang][key];
        }
    });
}

// --- Firebase Mock (Called via app.js) ---

let lastSavedState = null;

function saveUserProgress(data) {
    const current = JSON.stringify(data);
    if (current === lastSavedState) return;
    
    lastSavedState = current;

    // Save to local storage for instant state persistence across reloads
    localStorage.setItem('electionAssistantState', current);
    
    // In a real scenario, this would be pushed to Firestore.
    // For this lightweight implementation, we simulate it via localStorage
    // or call the globally exposed window.saveToFirestore if implemented in firebase-config.js
    console.log("Progress saved to Firestore");
    if (typeof window.saveToFirestore === 'function') {
        window.saveToFirestore(data);
    }
    showSaveToast();
}

function showSaveToast() {
    const toast = document.getElementById('saveToast');
    if (toast) {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

function showResumeToast() {
    const toast = document.getElementById('resumeToast');
    if (toast) {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// --- Initialization ---

document.addEventListener('DOMContentLoaded', () => {
    // Attach event listeners
    document.getElementById('startJourneyBtn')?.addEventListener('click', startJourney);
    document.getElementById('languageSelector')?.addEventListener('change', changeLanguage);
    
    // Expose functions globally for inline onclick handlers
    window.app = {
        handleInput,
        resetJourney,
        simulateRegistrationSuccess,
        finishJourney,
        goBack,
        handleQuery
    };
    
    updateBackButton();
    
    if (userState.currentStep !== 'welcome') {
        renderStep(userState.currentStep);
        updateProgressBar(userState.currentStep);
        showResumeToast();
    }
    
    applyTranslations();
});
