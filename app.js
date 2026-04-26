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
    currentStep: 'welcome',
    completed: false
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
        appTitle: "<span>CivicAI</span> – Election Assistant",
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
        regStep1Title: "<strong>Step 1: Visit NVSP Website</strong>",
        regStep1What: "<strong>What:</strong> Go to official voter registration portal",
        regStep1Why: "<strong>Why:</strong> This is where new voter applications are submitted",
        regStep1Tip: "<strong>Tip:</strong> Use correct spelling of your name as per Aadhaar",
        regStep2Title: "<strong>Step 2: Fill Form 6</strong>",
        regStep2What: "<strong>What:</strong> Complete the new voter registration form",
        regStep2Why: "<strong>Why:</strong> Form 6 is mandatory for first-time voters",
        regStep3Title: "<strong>Step 3: Upload Documents</strong>",
        regStep3What: "<strong>What:</strong> Upload your age proof, address proof, and photo",
        regStep3Why: "<strong>Why:</strong> Verification requires valid government documents",
        regStep3Tip: "<strong>Tip:</strong> Ensure images are clear and under the size limit",
        regStep4Title: "<strong>Step 4: Submit Application</strong>",
        regStep4What: "<strong>What:</strong> Submit the application and save the reference ID",
        regStep4Why: "<strong>Why:</strong> Reference ID is needed to track application status",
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
        voteStep1Title: "<strong>Step 1: Check Voter List</strong>",
        voteStep1What: "<strong>What:</strong> Verify your name on the electoral roll online",
        voteStep1Why: "<strong>Why:</strong> You can only vote if your name is on the active list",
        voteStep2Title: "<strong>Step 2: Find Polling Booth</strong>",
        voteStep2What: "<strong>What:</strong> Locate your designated voting center",
        voteStep2Why: "<strong>Why:</strong> Votes must be cast at your assigned specific location",
        voteStep3Title: "<strong>Step 3: Carry Valid ID</strong>",
        voteStep3What: "<strong>What:</strong> Bring Voter ID, Aadhaar, or PAN card",
        voteStep3Why: "<strong>Why:</strong> Officials must verify your identity before voting",
        voteStep3Tip: "<strong>Tip:</strong> Carry the original physical card, not a photo",
        voteStep4Title: "<strong>Step 4: Cast Your Vote</strong>",
        voteStep4What: "<strong>What:</strong> Verify identity, press EVM button, check VVPAT",
        voteStep4Why: "<strong>Why:</strong> Ensures your vote is recorded accurately and securely",
        voteTipsTitle: "Tips for Voting Day:",
        voteTip1: "Reach early to avoid long queues",
        voteTip2: "Carry valid ID proof",
        voteTip3: "Verify your vote on VVPAT",
        finishJourney: "Complete Journey",
        completeTitle: "Journey Complete!",
        completeText: "You are fully prepared for the upcoming elections. Remember, every vote counts!",
        processing: "Processing...",
        askTitle: "Ask a Question",
        askPlaceholder: "Ask your question...",
        askBtn: "Ask"
    },
    hi: {
        appTitle: "<span>CivicAI</span> – चुनाव सहायक",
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
        askCountryTitle: "अपना देश चुनें",
        askCountryText: "आप कहां मतदान कर रहे हैं?",
        countryIndia: "भारत",
        countryOther: "अन्य",
        askCitizenTitle: "नागरिकता की जांच",
        askCitizenText: "क्या आप इस देश के नागरिक हैं?",
        askRegisteredTitle: "मतदाता पंजीकरण",
        askRegisteredText: "क्या आप वर्तमान में मतदान के लिए पंजीकृत हैं (क्या आपके पास वोटर आईडी है)?",
        notEligibleTitle: "वर्तमान में पात्र नहीं",
        notEligibleText: "आपके उत्तरों के आधार पर, आप वर्तमान में मतदान करने के पात्र नहीं हैं। आपकी आयु 18 या उससे अधिक और नागरिक होना चाहिए।",
        startOver: "फिर से शुरू करें",
        regGuideTitle: "पंजीकरण मार्गदर्शिका",
        regGuideIntro: "मतदाता के रूप में पंजीकरण करने के लिए इन चरणों का पालन करें:",
        regStep1Title: "<strong>चरण 1: NVSP वेबसाइट पर जाएँ</strong>",
        regStep1What: "<strong>क्या:</strong> आधिकारिक मतदाता पंजीकरण पोर्टल पर जाएं",
        regStep1Why: "<strong>क्यों:</strong> यहीं पर नए मतदाता आवेदन जमा किए जाते हैं",
        regStep1Tip: "<strong>सुझाव:</strong> आधार के अनुसार अपने नाम की सही वर्तनी का प्रयोग करें",
        regStep2Title: "<strong>चरण 2: फॉर्म 6 भरें</strong>",
        regStep2What: "<strong>क्या:</strong> नया मतदाता पंजीकरण फॉर्म पूरा करें",
        regStep2Why: "<strong>क्यों:</strong> पहली बार मतदाताओं के लिए फॉर्म 6 अनिवार्य है",
        regStep3Title: "<strong>चरण 3: दस्तावेज अपलोड करें</strong>",
        regStep3What: "<strong>क्या:</strong> अपनी आयु का प्रमाण, पते का प्रमाण और फोटो अपलोड करें",
        regStep3Why: "<strong>क्यों:</strong> सत्यापन के लिए वैध सरकारी दस्तावेजों की आवश्यकता है",
        regStep3Tip: "<strong>सुझाव:</strong> सुनिश्चित करें कि छवियां स्पष्ट हैं और आकार सीमा के भीतर हैं",
        regStep4Title: "<strong>चरण 4: आवेदन जमा करें</strong>",
        regStep4What: "<strong>क्या:</strong> आवेदन जमा करें और संदर्भ आईडी सहेजें",
        regStep4Why: "<strong>क्यों:</strong> आवेदन की स्थिति को ट्रैक करने के लिए संदर्भ आईडी की आवश्यकता होती है",
        reqDocsTitle: "आवश्यक दस्तावेज:",
        doc1: "आधार कार्ड → पहचान प्रमाण",
        doc2: "पता प्रमाण → बिजली बिल / रेंटल एग्रीमेंट",
        doc3: "पासपोर्ट साइज फोटो",
        commonMistakesTitle: "बचने के लिए सामान्य गलतियाँ:",
        mistake1: "गलत व्यक्तिगत विवरण दर्ज करना",
        mistake2: "अस्पष्ट दस्तावेज़ अपलोड करना",
        mistake3: "आवेदन संदर्भ संख्या गायब होना",
        timelineTitle: "अपेक्षित समयरेखा",
        timelineNote: "आमतौर पर प्रसंस्करण में 2-4 सप्ताह लगते हैं।",
        markRegistered: "मैंने पंजीकरण कर लिया है",
        voteGuideTitle: "मतदान प्रक्रिया मार्गदर्शिका",
        voteGuideIntro: "आप मतदान करने के लिए तैयार हैं! चुनाव के दिन इन चरणों का पालन करें:",
        voteStep1Title: "<strong>चरण 1: मतदाता सूची की जाँच करें</strong>",
        voteStep1What: "<strong>क्या:</strong> ऑनलाइन मतदाता सूची में अपना नाम सत्यापित करें",
        voteStep1Why: "<strong>क्यों:</strong> आप तभी मतदान कर सकते हैं जब आपका नाम सक्रिय सूची में हो",
        voteStep2Title: "<strong>चरण 2: मतदान केंद्र खोजें</strong>",
        voteStep2What: "<strong>क्या:</strong> अपना निर्धारित मतदान केंद्र खोजें",
        voteStep2Why: "<strong>क्यों:</strong> वोट आपके निर्दिष्ट स्थान पर डाले जाने चाहिए",
        voteStep3Title: "<strong>चरण 3: वैध आईडी ले जाएँ</strong>",
        voteStep3What: "<strong>क्या:</strong> वोटर आईडी, आधार, या पैन कार्ड लाएँ",
        voteStep3Why: "<strong>क्यों:</strong> मतदान से पहले अधिकारियों को आपकी पहचान सत्यापित करनी होगी",
        voteStep3Tip: "<strong>सुझाव:</strong> फोटो नहीं, मूल भौतिक कार्ड ले जाएं",
        voteStep4Title: "<strong>चरण 4: अपना वोट डालें</strong>",
        voteStep4What: "<strong>क्या:</strong> पहचान सत्यापित करें, EVM बटन दबाएं, VVPAT जांचें",
        voteStep4Why: "<strong>क्यों:</strong> सुनिश्चित करता है कि आपका वोट सटीक और सुरक्षित रूप से दर्ज किया गया है",
        voteTipsTitle: "मतदान के दिन के लिए सुझाव:",
        voteTip1: "लंबी कतारों से बचने के लिए जल्दी पहुंचें",
        voteTip2: "वैध आईडी प्रमाण साथ रखें",
        voteTip3: "VVPAT पर अपने वोट को सत्यापित करें",
        finishJourney: "यात्रा पूरी करें",
        completeTitle: "यात्रा पूरी हुई!",
        completeText: "आप आगामी चुनावों के लिए पूरी तरह तैयार हैं। याद रखें, हर वोट मायने रखता है!",
        processing: "प्रसंस्करण...",
        askTitle: "प्रश्न पूछें",
        askPlaceholder: "अपना प्रश्न पूछें...",
        askBtn: "पूछें"
    }
};

let currentLang = 'en';

// --- Core Logic ---

function decideNextStep(user) {
    if (user.completed) return "journeyComplete";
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

function updateState(newState) {
    historyStack.push(JSON.parse(JSON.stringify(userState)));
    userState = { ...userState, ...newState };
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

function handleInput(field, value, btnElement) {
    if (btnElement) btnElement.disabled = true; // UX Micro-polish
    updateState({ [field]: value });
    saveUserProgress(userState);
    advanceFlow();
}

function advanceFlow() {
    const nextStep = decideNextStep(userState);
    userState.currentStep = nextStep;
    
    if (nextStep !== 'welcome') {
        renderStep('loading');
        applyTranslations();
    }
    
    setTimeout(() => {
        renderStep(nextStep);
        updateProgressBar(nextStep);
        applyTranslations();
    }, 400);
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

        // Attach checklist listeners for completion
        const checkboxes = mainPanel.querySelectorAll('.checklist input[type="checkbox"]');
        if (checkboxes.length > 0) {
            checkboxes.forEach(cb => {
                cb.addEventListener('change', checkCompletion);
            });
            checkCompletion(); // initial check
        } else {
            const btn = mainPanel.querySelector('#completeBtn');
            if (btn) btn.disabled = false;
        }

    } else {
        console.error(`Template tpl-${stepId} not found`);
    }
}

function checkCompletion() {
    const mainPanel = document.getElementById('mainPanel');
    const checkboxes = mainPanel.querySelectorAll('.checklist input[type="checkbox"]');
    const completeBtn = mainPanel.querySelector('#completeBtn');
    
    if (!completeBtn || checkboxes.length === 0) return;
    
    const allChecked = Array.from(checkboxes).every(cb => cb.checked);
    completeBtn.disabled = !allChecked;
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
    
    if (step === 'welcome') {
        progressContainer.classList.add('hidden');
        return;
    } else {
        progressContainer.classList.remove('hidden');
    }

    [stepEl, stepReg, stepVote].forEach(el => {
        el.classList.remove('active', 'completed');
    });

    if (['askAge', 'askCitizen', 'askCountry'].includes(step)) {
        stepEl.classList.add('active');
    } else if (['askRegistered', 'registrationGuide'].includes(step)) {
        stepEl.classList.add('completed');
        stepReg.classList.add('active');
    } else if (['votingGuide', 'generalizedGuide'].includes(step)) {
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
    updateState({});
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
        currentStep: 'welcome',
        completed: false
    };
    saveUserProgress(userState);
    
    const mainPanel = document.getElementById('mainPanel');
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
    updateState({ isRegistered: true });
    saveUserProgress(userState);
    advanceFlow();
}

function finishJourney(e) {
    if (e && e.target) e.target.disabled = true;
    updateState({ completed: true });
    saveUserProgress(userState);
    advanceFlow(); 
}

function handleAsk() {
    const input = document.getElementById('questionInput');
    const output = document.getElementById('answerOutput');
    if (!input || !output) return;
    
    let q = input.value.trim().toLowerCase();
    if (!q) {
        output.innerText = currentLang === 'hi' ? "कृपया एक प्रश्न दर्ज करें।" : "Please enter a question.";
        output.classList.remove('hidden');
        return;
    }
    
    let answer = currentLang === 'hi' ? "कृपया ऊपर दिए गए चरणों का पालन करें।" : "Please follow the steps above for guidance.";
    
    if (currentLang === 'hi') {
        if (q.includes("document") || q.includes("दस्तावेज़")) answer = "आपको पहचान प्रमाण, पता प्रमाण और फोटो की आवश्यकता होगी।";
        else if (q.includes("register") || q.includes("पंजीकरण")) answer = "आप आधिकारिक चुनाव वेबसाइट पर पंजीकरण कर सकते हैं।";
        else if (q.includes("vote") || q.includes("वोट")) answer = "मतदान केंद्र पर जाएँ और अपना वोट डालें।";
        else if (q.includes("status") || q.includes("स्थिति")) answer = "आवेदन में आम तौर पर 2–4 सप्ताह लगते हैं।";
    } else {
        if (q.includes("document")) answer = "You need identity proof, address proof, and a recent photo.";
        else if (q.includes("register")) answer = "Register through the official election portal.";
        else if (q.includes("vote")) answer = "Visit your polling station with valid ID and cast your vote.";
        else if (q.includes("status")) answer = "Application typically takes 2–4 weeks.";
    }
    
    output.innerText = answer;
    output.classList.remove('hidden');
    input.value = '';
}

// --- Localization ---

function changeLanguage(e) {
    currentLang = e.target.value;
    applyTranslations();
}

function applyTranslations() {
    const elements = document.querySelectorAll('[data-i18n], [data-i18n-placeholder]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key && translations[currentLang] && translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key]; // innerHTML allows bolding inside translation mapping
        }
        
        const placeholderKey = el.getAttribute('data-i18n-placeholder');
        if (placeholderKey && translations[currentLang] && translations[currentLang][placeholderKey]) {
            el.setAttribute('placeholder', translations[currentLang][placeholderKey]);
        }
    });
}

// --- Firebase Mock (Called via app.js) ---

let lastSavedState = null;

function saveUserProgress(data) {
    const current = JSON.stringify(data);
    if (current === lastSavedState) return;
    
    lastSavedState = current;

    localStorage.setItem('electionAssistantState', current);
    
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
    document.getElementById('startJourneyBtn')?.addEventListener('click', startJourney);
    document.getElementById('languageSelector')?.addEventListener('change', changeLanguage);
    
    window.app = {
        handleInput,
        resetJourney,
        simulateRegistrationSuccess,
        finishJourney,
        goBack,
        handleAsk,
        checkCompletion
    };
    
    updateBackButton();
    
    if (userState.currentStep !== 'welcome') {
        renderStep(userState.currentStep);
        updateProgressBar(userState.currentStep);
        showResumeToast();
    }
    
    applyTranslations();
});
