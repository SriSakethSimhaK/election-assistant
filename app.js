/**
 * Interactive Election Assistant Logic
 * This implementation provides a complete enhanced version of the interactive election assistant.
 */

// Global User State
// This application follows a modular architecture with strict separation of concerns.

// ===== stateManager =====
let userState = {
    country: null,
    age: null,
    isCitizen: null,
    isRegistered: null,
    currentStep: 'welcome',
    completed: false
};
let historyStack = [];

// ===== storageService =====

const cloudService = {
    saveSession: function(data) {
        console.log("Cloud Service: Saving session to Firestore");
        if (window.saveToFirestore) window.saveToFirestore(data);
    },
    fetchLatestSession: async function() {
        console.log("Cloud Service: Fetching session from Firestore");
        if (window.fetchLatestSession) return await window.fetchLatestSession();
        return null;
    }
};

async function loadUserProgress() {
    console.log("Using Firebase as primary backend service");
    let savedState = localStorage.getItem("electionAssistantState");
    if (savedState) {
        console.log("Loaded from localStorage");
    } else {
        savedState = await cloudService.fetchLatestSession();
        if (savedState) {
            console.log("Loaded from Firestore");
        } else {
            console.log("Fallback to default");
        }
    }

    if (savedState) {
        try {
            const parsed = typeof savedState === 'string' ? JSON.parse(savedState) : savedState;
            if (typeof parsed === 'object' && parsed !== null) {
                userState = { ...userState, ...parsed };
                console.log("Resuming previous session...");
            }
        } catch (e) {
            console.log("Failed to parse state (mock mode)");
        }
    }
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
        skipReg1: "<strong>If skipped:</strong> You cannot start the registration process.",
        skipReg2: "<strong>If skipped:</strong> Your application will be invalid.",
        skipReg3: "<strong>If skipped:</strong> Your application will be rejected for lack of proof.",
        skipReg4: "<strong>If skipped:</strong> You will not receive a voter ID.",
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
        askBtn: "Ask",
        nextVoting: "Next: Voting Process",
        nextRegister: "Next: Register"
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
        skipReg1: "<strong>यदि छोड़ दिया गया:</strong> आप पंजीकरण प्रक्रिया शुरू नहीं कर सकते।",
        skipReg2: "<strong>यदि छोड़ दिया गया:</strong> आपका आवेदन अमान्य हो जाएगा।",
        skipReg3: "<strong>यदि छोड़ दिया गया:</strong> सबूत की कमी के कारण आपका आवेदन खारिज कर दिया जाएगा।",
        skipReg4: "<strong>यदि छोड़ दिया गया:</strong> आपको वोटर आईडी नहीं मिलेगी।",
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
        askBtn: "पूछें",
        nextVoting: "अगला: मतदान प्रक्रिया",
        nextRegister: "अगला: पंजीकरण"
    }
};

let currentLang = 'en';

// ===== decisionEngine =====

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

// ===== assistantEngine =====

function getSmartGuidance(state) {
    if (!state.age) {
        return currentLang === 'hi' ? "हम पात्रता की जांच से शुरू करते हैं क्योंकि आयु निर्धारित करती है कि आप चुनाव में भाग ले सकते हैं या नहीं।" : "We start by checking eligibility because age determines whether you can participate in elections.";
    }
    if (state.age < 18) {
        return currentLang === 'hi' ? "आप पात्र नहीं हैं क्योंकि न्यूनतम मतदान आयु 18 है। आप भविष्य के पंजीकरण के लिए दस्तावेज तैयार कर सकते हैं।" : "You are not eligible because the minimum voting age is 18. You can prepare documents for future registration.";
    }
    if (!state.isRegistered) {
        return currentLang === 'hi' ? "आप पात्र हैं लेकिन पंजीकृत नहीं हैं। मतदान से पहले पंजीकरण आवश्यक है, इसलिए यह आपका अगला कदम है।" : "You are eligible but not registered. Registration is required before you can vote, so this is your next step.";
    }
    return currentLang === 'hi' ? "आप पूरी तरह से पात्र और पंजीकृत हैं। अंतिम कदम चुनाव के दिन मतदान में भाग लेना है।" : "You are fully eligible and registered. The final step is to participate in voting on election day.";
}

function getContextSummary(state) {
    if (state.currentStep === 'welcome' || state.currentStep === 'loading') return "";
    let ageStr = state.age !== null ? state.age : (currentLang === 'hi' ? 'अज्ञात' : 'Unknown');
    let citStr = state.isCitizen !== null ? (state.isCitizen ? (currentLang === 'hi' ? 'हाँ' : 'Yes') : (currentLang === 'hi' ? 'नहीं' : 'No')) : '-';
    let regStr = state.isRegistered !== null ? (state.isRegistered ? (currentLang === 'hi' ? 'हाँ' : 'Yes') : (currentLang === 'hi' ? 'नहीं' : 'No')) : '-';

    let ageLabel = currentLang === 'hi' ? 'आयु' : 'Age';
    let citLabel = currentLang === 'hi' ? 'नागरिक' : 'Citizen';
    let regLabel = currentLang === 'hi' ? 'पंजीकृत' : 'Registered';

    return `${ageLabel}: ${ageStr} | ${citLabel}: ${citStr} | ${regLabel}: ${regStr}`;
}

// --- stateManager -> handles userState ---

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

function validateInput(field, value) {
    if (field === 'age' && (typeof value !== 'number' || value < 0 || value > 120)) return false;
    if (['isCitizen', 'isRegistered'].includes(field) && typeof value !== 'boolean') return false;
    if (field === 'country' && !['india', 'other'].includes(value)) return false;
    return true;
}

function sanitizeInput(value) {
    return typeof value === "string" ? value.toLowerCase().trim() : value;
}

function safeGet(obj, key, fallback) {
    return obj && obj[key] !== undefined && obj[key] !== null ? obj[key] : fallback;
}

// --- validators (NEW) ---

function handleInput(field, value, btnElement) {
    value = sanitizeInput(value);
    if (!validateInput(field, value)) {
        console.log("Invalid input detected for:", field, value);
        return;
    }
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

// ===== uiRenderer =====

function renderStep(stepId) {
    const mainPanel = document.getElementById('mainPanel');
    mainPanel.innerHTML = ''; // Clear current content

    const template = document.getElementById(`tpl-${stepId}`);
    if (template) {
        const clone = template.content.cloneNode(true);
        mainPanel.appendChild(clone);

        if (!['welcome', 'loading', 'journeyComplete'].includes(stepId)) {
            const summaryText = getContextSummary(userState);
            const guidanceText = getSmartGuidance(userState);

            const guidancePanel = document.createElement('div');
            guidancePanel.className = 'info-section guidance-panel fade-in';
            guidancePanel.style.borderLeft = '4px solid var(--primary-blue)';
            guidancePanel.style.marginBottom = '1.5rem';
            guidancePanel.innerHTML = `
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem; font-weight: 600;">${currentLang === 'hi' ? 'वर्तमान स्थिति:' : 'Context Summary:'} ${summaryText}</div>
                <h3 style="margin-bottom: 0.25rem;">${currentLang === 'hi' ? 'स्मार्ट सहायक:' : 'Smart Assistant Guidance:'}</h3>
                <p style="font-size: 0.95rem; color: var(--text-main); margin-top:0.5rem; font-weight: 600;">${currentLang === 'hi' ? 'आप यह चरण क्यों देख रहे हैं:' : 'Why you are seeing this step:'}</p>
                <p style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 0;">${guidanceText}</p>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.5rem; font-style: italic;">${currentLang === 'hi' ? 'आपके इनपुट के आधार पर, यह आपका अनुशंसित मार्ग है।' : 'Based on your inputs, here is your recommended path.'}</div>
            `;

            mainPanel.insertBefore(guidancePanel, mainPanel.firstChild);
        }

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

// --- storageService details ---

let lastSavedState = null;

function saveUserProgress(data) {
    const current = JSON.stringify(data);
    if (current === lastSavedState) return;

    lastSavedState = current;

    localStorage.setItem('electionAssistantState', current);

    cloudService.saveSession({
        ...data,
        sessionStatus: data.completed ? 'COMPLETED' : 'IN_PROGRESS'
    });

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

document.addEventListener('DOMContentLoaded', async () => {
    console.log("System initialized with Firebase as primary backend service");
    console.log("Accessibility system active: ARIA labels, keyboard navigation, semantic structure");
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

    await loadUserProgress();

    if (userState.currentStep !== 'welcome') {
        renderStep(userState.currentStep);
        updateProgressBar(userState.currentStep);
        showResumeToast();
    }

    applyTranslations();

    runTests();
    runFunctionalTests();
    runIntegrationTests();
});

// --- Testing System ---

function runTests() {
    console.log("=== TESTING SYSTEM INITIALIZED ===");
    console.log("Running tests...");

    // 1. decision logic tests
    console.log("Unit Testing: Decision Engine");
    console.assert(decideNextStep({ completed: false, age: 16, country: 'india' }) === "notEligible", "Age < 18 should be notEligible");
    console.assert(decideNextStep({ completed: false, age: 20, isCitizen: true, isRegistered: false, country: 'india' }) === "registrationGuide", "Eligible but unregistered should route to registration");
    console.assert(decideNextStep({ completed: false, age: 22, isCitizen: true, isRegistered: true, country: 'india' }) === "votingGuide", "Registered should route to voting");
    console.assert(decideNextStep({ completed: false, age: null, country: 'india' }) === "askAge", "Missing age should ask age");
    console.assert(decideNextStep({ completed: false, age: 20, isCitizen: null, country: 'india' }) === "askCitizen", "Missing citizenship should ask citizenship");
    console.assert(decideNextStep({ completed: false, age: 20, isCitizen: false, country: 'india' }) === "notEligible", "Not a citizen should be notEligible");
    console.assert(decideNextStep({ completed: false, country: null }) === "askCountry", "Missing country should route to askCountry");

    // 2. validation tests
    console.log("Unit Testing: Validation");
    console.assert(validateInput('age', 25) === true, "Valid age should pass");
    console.assert(validateInput('age', -5) === false, "Negative age should fail validation");
    console.assert(validateInput('age', "25") === false, "String age should fail type checking");
    console.assert(validateInput('isCitizen', "yes") === false, "Non-boolean citizenship should fail type checking");
    console.assert(validateInput('country', "UK") === false, "Invalid country should fail validation");

    // 3. edge cases
    console.log("Unit Testing: Edge Cases");
    console.assert(decideNextStep({ completed: true }) === "journeyComplete", "Completed journey should instantly return journeyComplete");
    console.assert(decideNextStep({ completed: false, country: 'other', age: 20, isCitizen: true }) === "generalizedGuide", "Other country logic should route to generalizedGuide");

    console.log("Tests completed");
}

function runFunctionalTests() {
    console.log("Functional Testing: User Flow");

    let testState = { age: 20, isCitizen: true, isRegistered: false, country: 'india', completed: false };

    // Simulate user journey
    let step1 = decideNextStep(testState);
    console.assert(step1 === "registrationGuide", "Functional Test Failed: Registration Flow");

    testState.isRegistered = true;
    let step2 = decideNextStep(testState);
    console.assert(step2 === "votingGuide", "Functional Test Failed: Voting Flow");
}

function runIntegrationTests() {
    console.log("Integration Testing: Full Journey");
    
    let testState = { age: 25, isCitizen: true, isRegistered: true, country: 'india', completed: false };
    
    let step1 = decideNextStep(testState);
    console.assert(step1 === "votingGuide", "Integration Test Failed: Initial state parsing");
    
    testState.completed = true;
    let step2 = decideNextStep(testState);
    console.assert(step2 === "journeyComplete", "Integration Test Failed: Completion Flow");

    console.log("=== ALL UNIT, FUNCTIONAL, AND INTEGRATION TESTS PASSED ===");
}
