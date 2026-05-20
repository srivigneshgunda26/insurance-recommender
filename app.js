/**
 * Insurance Recommendation System Main Controller
 * Handles SPA routing, authentication gates, multi-step profile forms, client-side recommendation engine,
 * plan comparisons, live OpenRouter AI FAQ completions, and custom print layout triggers.
 */

(function () {
  'use strict';

  // --- 1. CORE APPLICATION STATE ---
  const state = {
    isLoggedIn: false,
    currentUser: null, // Tracks logged in user account parameters
    userProfile: null,
    shortlist: [], // Array of policy objects currently selected for comparison
    activeTab: 'tab-dashboard',
    uploadedMedicalReport: false,
    medicalReportName: ''
  };

  // --- 2. SELECT DOM ELEMENTS ---
  const el = {
    // Auth Gate Elements
    loginContainer: document.getElementById('login-container'),
    loginForm: document.getElementById('login-form'),
    usernameInput: document.getElementById('login-username'),
    passwordInput: document.getElementById('login-password'),
    loginError: document.getElementById('login-error-message'),
    registerBox: document.getElementById('register-box'),
    registerForm: document.getElementById('register-form'),
    registerFullname: document.getElementById('register-fullname'),
    registerEmail: document.getElementById('register-email'),
    registerPassword: document.getElementById('register-password'),
    registerConfirmPassword: document.getElementById('register-confirm-password'),
    registerErrorBanner: document.getElementById('register-error-message'),
    registerSuccessBanner: document.getElementById('register-success-message'),
    btnShowRegisterLink: document.getElementById('btn-show-register-link'),
    btnRegisterBack: document.getElementById('btn-register-back'),
    btnToggleRegisterPassword: document.getElementById('btn-toggle-register-password'),
    btnToggleRegisterConfirmPassword: document.getElementById('btn-toggle-register-confirm-password'),
    registerTermsCheckbox: document.getElementById('register-terms-checkbox'),
    btnTogglePassword: document.getElementById('btn-toggle-password'),
    btnForgotPasswordLink: document.getElementById('btn-forgot-password-link'),
    loginBox: document.getElementById('login-box'),
    forgotPasswordBox: document.getElementById('forgot-password-box'),
    forgotPasswordForm: document.getElementById('forgot-password-form'),
    forgotEmail: document.getElementById('forgot-email'),
    forgotSuccessBanner: document.getElementById('forgot-success-banner'),
    forgotLoadingSpinner: document.getElementById('forgot-loading-spinner'),
    btnForgotSubmit: document.getElementById('btn-forgot-submit'),
    btnForgotBack: document.getElementById('btn-forgot-back'),
    appContainer: document.getElementById('app-container'),
    btnSignOut: document.getElementById('btn-sign-out'),

    // Sidebar & Shell Navigation
    navItems: document.querySelectorAll('.nav-item'),
    tabPanels: document.querySelectorAll('.tab-panel'),
    tabTitle: document.getElementById('current-tab-title'),
    tabSubtitle: document.getElementById('current-tab-subtitle'),
    badgeCompareCount: document.getElementById('badge-compare-count'),
    badgeRecCount: document.getElementById('badge-rec-count'),
    liveDate: document.getElementById('live-calendar-date'),
    profileStateBadge: document.getElementById('quick-profile-state'),
    sidebarUserWelcome: document.getElementById('sidebar-user-welcome'),

    // Dashboard Overview Elements
    dashProfileBtn: document.getElementById('dash-profile-btn'),
    dashRecsBtn: document.getElementById('dash-recs-btn'),
    dashCompareBtn: document.getElementById('dash-compare-btn'),
    dashProfileStatus: document.getElementById('dash-profile-status'),
    dashRecsCount: document.getElementById('dash-recs-count'),
    dashCompareCount: document.getElementById('dash-compare-count'),
    btnWelcomeStart: document.getElementById('btn-welcome-start'),
    chkStepProfile: document.getElementById('chk-step-profile'),
    chkLabelProfile: document.getElementById('chk-label-profile'),
    chkStepMatch: document.getElementById('chk-step-match'),
    chkLabelMatch: document.getElementById('chk-label-match'),
    chkStepCompare: document.getElementById('chk-step-compare'),
    chkLabelCompare: document.getElementById('chk-label-compare'),

    // Multi-Step Profiler Form Elements
    profilerForm: document.getElementById('profiler-form'),
    stepContainers: document.querySelectorAll('.form-step-container'),
    stepIndicators: document.querySelectorAll('.step-indicator'),
    btnNextList: document.querySelectorAll('.btn-next'),
    btnBackList: document.querySelectorAll('.btn-back'),
    sliderBudget: document.getElementById('prof-budget'),
    sliderBudgetManual: document.getElementById('prof-budget-manual'),
    btnSubmitProfile: document.getElementById('btn-submit-profile'),

    // Demographics Inputs
    profFullname: document.getElementById('prof-fullname'),
    profAge: document.getElementById('prof-age'),
    profGender: document.getElementById('prof-gender'),
    profDependents: document.getElementById('prof-dependents'),
    interestHealth: document.getElementById('interest-health'),
    interestLife: document.getElementById('interest-life'),
    interestVehicle: document.getElementById('interest-vehicle'),

    // Financial & Life Inputs
    profIncome: document.getElementById('prof-income'),
    profGoal: document.getElementById('prof-financial-goal'),
    profSmoker: document.getElementById('prof-smoker'),
    profOccupation: document.getElementById('prof-occupation'),
    profPolicyTerm: document.getElementById('prof-policy-term'),

    // Health/Risk Inputs
    profHealthStatus: document.getElementById('prof-health-status'),
    profMedicalFile: document.getElementById('prof-medical-file'),
    medicalReportUploadContainer: document.getElementById('medical-report-upload-container'),
    fileUploadLabel: document.getElementById('file-upload-label'),
    medCondCardio: document.getElementById('med-cond-cardio'),
    medCondDiab: document.getElementById('med-cond-diab'),
    medCondResp: document.getElementById('med-cond-resp'),
    medCondHyper: document.getElementById('med-cond-hyper'),
    profLifestyle: document.getElementById('prof-lifestyle'),
    
    // Vehicle inputs
    profileVehicleSection: document.getElementById('profile-vehicle-section'),
    profVehicleType: document.getElementById('prof-vehicle-type'),
    profVehicleYear: document.getElementById('prof-vehicle-year'),
    profVehicleRto: document.getElementById('prof-vehicle-rto'),
    profVehicleIdv: document.getElementById('prof-vehicle-idv'),

    // Recommendations Tab Elements
    plansRenderGrid: document.getElementById('plans-render-grid'),
    recsPlaceholder: document.getElementById('recs-placeholder'),
    matchingSummaryBox: document.getElementById('matching-summary-box'),
    btnReProfile: document.getElementById('btn-re-profile'),
    btnGotoProfileForm: document.getElementById('btn-goto-profile-form'),
    btnFilterList: document.querySelectorAll('.btn-filter'),
    visibleRecsCount: document.getElementById('visible-recs-count'),
    totalRecsCount: document.getElementById('total-recs-count'),
    summaryName: document.getElementById('summary-name'),
    summaryAge: document.getElementById('summary-age'),
    summaryBudget: document.getElementById('summary-budget'),

    // Plan Comparer Elements
    comparePlaceholder: document.getElementById('compare-placeholder'),
    compareTableContainer: document.getElementById('comparison-matrix-table-container'),
    compareTableBody: document.getElementById('compare-table-body'),
    compareTableHeadRow: document.getElementById('compare-table-head-row'),
    selectedCompareBadges: document.getElementById('selected-compare-badges'),
    btnClearAllShortlist: document.getElementById('btn-clear-all-shortlist'),
    btnGotoRecsTab: document.getElementById('btn-goto-recs-tab'),
    compareAdvisorConclusionBox: document.getElementById('comparison-advisor-conclusion-box'),
    compareAdvisorText: document.getElementById('compare-advisor-text'),

    // FAQ Chat Elements
    faqPresetQueriesList: document.getElementById('faq-preset-queries-list'),
    chatMessagesBox: document.getElementById('chat-messages-box'),
    chatUserTextbox: document.getElementById('chat-user-textbox'),
    chatInputForm: document.getElementById('chat-input-form'),

    // Report Tab Elements
    btnTriggerPrintReport: document.getElementById('btn-trigger-print-report'),
    reportPlaceholder: document.getElementById('report-placeholder'),
    reportContentBody: document.getElementById('report-content-body'),
    btnGotoProfileForReport: document.getElementById('btn-goto-profile-for-report'),
    repName: document.getElementById('rep-name'),
    repAge: document.getElementById('rep-age'),
    repHealth: document.getElementById('rep-health'),
    repDependents: document.getElementById('rep-dependents'),
    repIncome: document.getElementById('rep-income'),
    repBudget: document.getElementById('rep-budget'),
    repRisk: document.getElementById('rep-risk'),
    repGoal: document.getElementById('rep-goal'),
    reportRecommendedPlansList: document.getElementById('report-recommended-plans-list'),

    // Details Modal Drawer Elements
    detailsModal: document.getElementById('details-modal'),
    modalPlanTitle: document.getElementById('modal-plan-title'),
    modalPlanSubtitle: document.getElementById('modal-plan-subtitle'),
    modalCoverageLimit: document.getElementById('modal-coverage-limit'),
    modalPremium: document.getElementById('modal-premium'),
    modalDeductible: document.getElementById('modal-deductible'),
    modalClaimRatio: document.getElementById('modal-claim-ratio'),
    modalClauseDetails: document.getElementById('modal-clause-details'),
    modalInclusionsList: document.getElementById('modal-inclusions-list'),
    modalExclusionsList: document.getElementById('modal-exclusions-list'),
    btnModalApplyAction: document.getElementById('btn-modal-apply-action'),
    btnModalCompareToggle: document.getElementById('btn-modal-compare-toggle'),
    btnModalCloseAction: document.getElementById('btn-modal-close-action'),
    btnCloseModal: document.getElementById('btn-close-modal'),

    // Apply Modal Elements
    applyModal: document.getElementById('apply-modal'),
    applyPlanNameLabel: document.getElementById('apply-plan-name-label'),
    policyApplyForm: document.getElementById('policy-apply-form'),
    applyFullname: document.getElementById('apply-fullname'),
    applyEmail: document.getElementById('apply-email'),
    applyMobile: document.getElementById('apply-mobile'),
    applyPan: document.getElementById('apply-pan'),
    applyModalFormBody: document.getElementById('apply-modal-form-body'),
    applyModalLoadingBody: document.getElementById('apply-modal-loading-body'),
    applyLoadingText: document.getElementById('apply-loading-text'),
    applyModalSuccessBody: document.getElementById('apply-modal-success-body'),
    applyRefLabel: document.getElementById('apply-ref-label'),
    applyInsurerLabel: document.getElementById('apply-insurer-label'),
    btnSubmitPolicyApply: document.getElementById('btn-submit-policy-apply'),
    btnCloseApplyModal: document.getElementById('btn-close-apply-modal'),
    btnCloseApplyModalAction: document.getElementById('btn-close-apply-modal-action')
  };

  // Active Category Filter for Recommendations tab
  let activeCategoryFilter = 'all';
  // List of calculated policy matches
  let calculatedPolicyMatches = [];
  // Currently viewed plan in the modal
  let currentModalPlan = null;
  // Dynamic OpenRouter API Key loaded from .env at runtime
  let openRouterApiKey = '';

  // --- 3. INITIALIZATION & SETUP ---
  function init() {
    setupDateTime();
    loadApiKeyFromEnv();
    
    // Reset the profiling form on initial load to ensure a clean state and clear any browser-cached inputs
    if (el.profilerForm) {
      el.profilerForm.reset();
    }
    
    // Explicitly uncheck the plan interest checkboxes on initial load to prevent browser caching/autocomplete
    if (el.interestHealth) el.interestHealth.checked = false;
    if (el.interestLife) el.interestLife.checked = false;
    if (el.interestVehicle) el.interestVehicle.checked = false;

    setupEventHandlers();
    setupFAQAssistant();
    
    // Initialize conditional display of vehicle section based on checkbox status (unchecked by default)
    if (el.profileVehicleSection && el.interestVehicle) {
      el.profileVehicleSection.style.display = el.interestVehicle.checked ? 'block' : 'none';
    }

    // Initialize conditional display of medical report upload section based on checkbox status
    if (el.medicalReportUploadContainer && el.interestHealth) {
      el.medicalReportUploadContainer.style.display = el.interestHealth.checked ? 'block' : 'none';
    }
  }

  // Load OpenRouter API key asynchronously from .env file
  function loadApiKeyFromEnv() {
    fetch('.env')
      .then(response => {
        if (!response.ok) {
          throw new Error('.env file not found or inaccessible');
        }
        return response.text();
      })
      .then(text => {
        const lines = text.split('\n');
        for (let line of lines) {
          line = line.trim();
          if (line.startsWith('OPENROUTER_API_KEY=')) {
            const key = line.substring('OPENROUTER_API_KEY='.length).trim();
            // Remove any potential comments and surrounding quotes
            openRouterApiKey = key.split('#')[0].trim().replace(/^["']|["']$/g, '');
            console.log('OpenRouter environment API key loaded successfully.');
            return;
          }
        }
        console.warn('OPENROUTER_API_KEY key is missing in .env file.');
      })
      .catch(err => {
        console.warn('Runtime environmental fetch offline or key not defined: ', err.message);
      });
  }

  function setupDateTime() {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = new Date('2026-05-20T11:42:00').toLocaleDateString('en-US', options);
    if (el.liveDate) el.liveDate.textContent = dateStr;
    const reportDateEls = document.querySelectorAll('.report-live-date');
    reportDateEls.forEach(elem => elem.textContent = dateStr);
  }

  // --- 4. SECURE AUTHENTICATION FLOWS ---
  function getRegisteredUsers() {
    try {
      const data = localStorage.getItem('ADVISORY_USERS');
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading ADVISORY_USERS from localStorage', e);
      return [];
    }
  }

  function saveRegisteredUser(user) {
    try {
      const users = getRegisteredUsers();
      users.push(user);
      localStorage.setItem('ADVISORY_USERS', JSON.stringify(users));
      return true;
    } catch (e) {
      console.error('Error writing ADVISORY_USERS to localStorage', e);
      return false;
    }
  }

  function saveUserState(email) {
    if (!email) return;
    try {
      if (state.userProfile) {
        localStorage.setItem(`ADVISORY_PROFILE_${email}`, JSON.stringify(state.userProfile));
      } else {
        localStorage.removeItem(`ADVISORY_PROFILE_${email}`);
      }
      localStorage.setItem(`ADVISORY_SHORTLIST_${email}`, JSON.stringify(state.shortlist));
      localStorage.setItem(`ADVISORY_MED_REPORT_${email}`, state.uploadedMedicalReport ? 'true' : 'false');
      localStorage.setItem(`ADVISORY_MED_REPORT_NAME_${email}`, state.medicalReportName || '');
    } catch (e) {
      console.error('Error saving user state to localStorage', e);
    }
  }

  function loadUserState(email) {
    if (!email) return;
    try {
      const storedProfile = localStorage.getItem(`ADVISORY_PROFILE_${email}`);
      if (storedProfile) {
        state.userProfile = JSON.parse(storedProfile);
        calculateRecommendations(state.userProfile);
      } else {
        state.userProfile = null;
        calculatedPolicyMatches = [];
      }

      const storedShortlist = localStorage.getItem(`ADVISORY_SHORTLIST_${email}`);
      state.shortlist = storedShortlist ? JSON.parse(storedShortlist) : [];

      state.uploadedMedicalReport = localStorage.getItem(`ADVISORY_MED_REPORT_${email}`) === 'true';
      state.medicalReportName = localStorage.getItem(`ADVISORY_MED_REPORT_NAME_${email}`) || '';

      // Pre-populate fields in the form if they exist
      if (state.userProfile) {
        populateFormFromProfile(state.userProfile);
      } else {
        el.profilerForm.reset();
        if (el.fileUploadLabel) el.fileUploadLabel.textContent = "Select report file...";
        if (el.profileVehicleSection) el.profileVehicleSection.style.display = 'none';
        resetMultiStepForm();
      }
    } catch (e) {
      console.error('Error loading user state from localStorage', e);
    }
  }

  function populateFormFromProfile(profile) {
    if (!profile) return;
    
    // Step 1: Demographics
    if (el.profFullname) el.profFullname.value = profile.name || '';
    if (el.profAge) el.profAge.value = profile.age || '';
    if (el.profGender) el.profGender.value = profile.gender || '';
    if (el.profDependents) el.profDependents.value = profile.dependents !== undefined ? profile.dependents : '';
    
    // Categories of interest checkboxes
    if (el.interestHealth) el.interestHealth.checked = !!profile.interests.health;
    if (el.interestLife) el.interestLife.checked = !!profile.interests.life;
    if (el.interestVehicle) el.interestVehicle.checked = !!profile.interests.vehicle;
    
    // Step 2: Financials & Life
    if (el.profIncome) el.profIncome.value = profile.income || '';
    if (el.sliderBudget) el.sliderBudget.value = profile.budget || 5000;
    if (el.sliderBudgetManual) el.sliderBudgetManual.value = profile.budget || 5000;
    if (el.profGoal) el.profGoal.value = profile.goal || '';
    if (el.profSmoker) el.profSmoker.value = profile.smoker || '';
    if (el.profOccupation) el.profOccupation.value = profile.occupation || '';
    if (el.profPolicyTerm) el.profPolicyTerm.value = profile.policyTerm || '';
    
    // Step 3: Medical History & Vehicle Profile
    if (el.profHealthStatus) el.profHealthStatus.value = profile.healthStatus || '';
    if (el.profLifestyle) el.profLifestyle.value = profile.lifestyle || '';
    
    if (el.medCondCardio) el.medCondCardio.checked = !!profile.diagnoses.cardio;
    if (el.medCondDiab) el.medCondDiab.checked = !!profile.diagnoses.diab;
    if (el.medCondResp) el.medCondResp.checked = !!profile.diagnoses.resp;
    if (el.medCondHyper) el.medCondHyper.checked = !!profile.diagnoses.hyper;
    
    // Show/hide medical upload based on health interest
    if (el.medicalReportUploadContainer && el.interestHealth) {
      el.medicalReportUploadContainer.style.display = el.interestHealth.checked ? 'block' : 'none';
    }
    
    // Update file upload label if a medical report exists
    if (el.fileUploadLabel) {
      el.fileUploadLabel.textContent = state.medicalReportName || "Select report file...";
    }
    
    // Show/hide vehicle section based on vehicle interest
    if (el.profileVehicleSection && el.interestVehicle) {
      el.profileVehicleSection.style.display = el.interestVehicle.checked ? 'block' : 'none';
    }
    
    // Populate vehicle inputs if owns vehicle
    if (profile.ownsVehicle && profile.vehicleDetails) {
      if (el.profVehicleType) el.profVehicleType.value = profile.vehicleDetails.type || 'car';
      if (el.profVehicleYear) el.profVehicleYear.value = profile.vehicleDetails.year || '2024';
      if (el.profVehicleRto) el.profVehicleRto.value = profile.vehicleDetails.rto || 'MH-12';
      if (el.profVehicleIdv) el.profVehicleIdv.value = profile.vehicleDetails.idv || '500000';
    }
    
    // Reset wizard step to step 1 upon loading
    resetMultiStepForm();
  }

  function handleLogin(username, password) {
    const cleanUser = username.trim().toLowerCase();
    
    // Look up credentials
    let matchedUser = null;
    if ((cleanUser === 'admin' || cleanUser === 'admin@advisory.com') && password === 'admin2026') {
      matchedUser = { name: 'Administrator', email: 'admin@advisory.com' };
    } else {
      const users = getRegisteredUsers();
      const userFound = users.find(u => u.email.trim().toLowerCase() === cleanUser);
      if (userFound && userFound.password === password) {
        matchedUser = { name: userFound.name, email: userFound.email };
      }
    }

    if (matchedUser) {
      state.isLoggedIn = true;
      state.currentUser = matchedUser; // Set active login user
      
      // Load stored user state (profile, recommendations, shortlist, medical reports)
      loadUserState(matchedUser.email);
      
      el.loginError.classList.add('hidden');
      
      // Pre-populate fullname field in the profiler form if not already configured
      if (el.profFullname && !el.profFullname.value) {
        el.profFullname.value = matchedUser.name;
      }
      
      // Clear inputs
      el.usernameInput.value = '';
      el.passwordInput.value = '';

      // Transition views
      el.loginContainer.classList.add('hidden');
      el.appContainer.classList.remove('hidden');
      
      // Default to Dashboard tab
      switchTab('tab-dashboard');
      updateDashboardUI();
    } else {
      el.loginError.classList.remove('hidden');
    }
  }

  function handleRegister() {
    el.registerErrorBanner.classList.add('hidden');
    el.registerSuccessBanner.classList.add('hidden');

    const fullname = el.registerFullname.value.trim();
    const email = el.registerEmail.value.trim();
    const password = el.registerPassword.value;
    const confirmPassword = el.registerConfirmPassword.value;
    const consentChecked = el.registerTermsCheckbox.checked;

    if (!fullname || !email || !password || !confirmPassword) {
      el.registerErrorBanner.textContent = 'Please fill out all registration fields.';
      el.registerErrorBanner.classList.remove('hidden');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      el.registerErrorBanner.textContent = 'Please enter a valid email address.';
      el.registerErrorBanner.classList.remove('hidden');
      return;
    }

    if (password.length < 6) {
      el.registerErrorBanner.textContent = 'Password must be at least 6 characters in length.';
      el.registerErrorBanner.classList.remove('hidden');
      return;
    }

    if (password !== confirmPassword) {
      el.registerErrorBanner.textContent = 'Passwords do not match. Please verify.';
      el.registerErrorBanner.classList.remove('hidden');
      return;
    }

    if (!consentChecked) {
      el.registerErrorBanner.textContent = 'You must accept the IRDAI-aligned data consent terms.';
      el.registerErrorBanner.classList.remove('hidden');
      return;
    }

    const users = getRegisteredUsers();
    const emailExists = users.some(u => u.email.trim().toLowerCase() === email.toLowerCase());
    
    if (emailExists || email.toLowerCase() === 'admin@advisory.com' || email.toLowerCase() === 'admin') {
      el.registerErrorBanner.textContent = 'An account with this email address already exists.';
      el.registerErrorBanner.classList.remove('hidden');
      return;
    }

    const newUser = {
      name: fullname,
      email: email,
      password: password
    };

    if (saveRegisteredUser(newUser)) {
      // Clear inputs
      el.registerFullname.value = '';
      el.registerEmail.value = '';
      el.registerPassword.value = '';
      el.registerConfirmPassword.value = '';
      el.registerTermsCheckbox.checked = false;

      el.registerSuccessBanner.classList.remove('hidden');
      el.usernameInput.value = email;

      setTimeout(() => {
        el.registerBox.classList.add('hidden');
        el.loginBox.classList.remove('hidden');
        el.registerSuccessBanner.classList.add('hidden');
      }, 1500);
    } else {
      el.registerErrorBanner.textContent = 'Storage write error. Please try again.';
      el.registerErrorBanner.classList.remove('hidden');
    }
  }

  function handleSignOut() {
    state.isLoggedIn = false;
    state.currentUser = null; // Clear active login user state
    state.userProfile = null;
    state.shortlist = [];
    state.uploadedMedicalReport = false;
    state.medicalReportName = '';
    calculatedPolicyMatches = [];
    activeCategoryFilter = 'all';

    // Reset Welcome name
    if (el.sidebarUserWelcome) el.sidebarUserWelcome.textContent = "Welcome, Guest User";

    // Clear forms and elements
    el.profilerForm.reset();
    if (el.fileUploadLabel) el.fileUploadLabel.textContent = "Select report file...";
    if (el.profileVehicleSection) el.profileVehicleSection.style.display = 'none';
    resetMultiStepForm();
    el.chatMessagesBox.innerHTML = `
      <div class="chat-message agent">
        <div class="message-bubble">
          Welcome to the Insurance Knowledge Center. I am here to explain coverage clauses, terms like deductibles, claim ratios, and processing procedures in professional language. Select a preset question from the left or type your query in the bar below.
        </div>
        <span class="message-timestamp">System Automated Response</span>
      </div>
    `;

    // Hide workspace and restore login page
    el.appContainer.classList.add('hidden');
    el.loginContainer.classList.remove('hidden');
    el.loginError.classList.add('hidden');
    
    // Reset badges
    updateDashboardUI();
  }

  // --- 5. SHELL ROUTING & NAVIGATION ---
  function switchTab(tabId) {
    state.activeTab = tabId;

    // Toggle nav active classes
    el.navItems.forEach(item => {
      if (item.getAttribute('data-tab') === tabId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Toggle panels active classes
    el.tabPanels.forEach(panel => {
      if (panel.id === tabId) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    // Update Header Content
    let title = 'Dashboard Overview';
    let subtitle = 'Monitor recommendation state, configure profiles, and run plan queries.';

    switch (tabId) {
      case 'tab-dashboard':
        title = 'Dashboard Overview';
        subtitle = 'Monitor recommendation state, configure profiles, and run plan queries.';
        break;
      case 'tab-profile':
        title = 'User Profiling';
        subtitle = 'Complete the structured questionnaire to calculate matched premiums.';
        break;
      case 'tab-recommendations':
        title = 'Policy Recommendations';
        subtitle = 'Dynamic plan matching generated based on demographics and budget.';
        break;
      case 'tab-compare':
        title = 'Side-by-Side Comparison';
        subtitle = 'Compare premium structures, cover limits, and exclusion scopes.';
        break;
      case 'tab-faq':
        title = 'FAQ Knowledge Center';
        subtitle = 'Automated advisor explains insurance clauses and claims in plain language.';
        break;
      case 'tab-report':
        title = 'Executive Policy Report';
        subtitle = 'Review and print the formal executive summary formatted for PDF output.';
        break;
    }

    el.tabTitle.textContent = title;
    el.tabSubtitle.textContent = subtitle;

    // Trigger tab-specific activation scripts
    if (tabId === 'tab-recommendations') {
      renderRecommendations();
    } else if (tabId === 'tab-compare') {
      renderComparisonMatrix();
    } else if (tabId === 'tab-report') {
      renderExecutiveReport();
    }
  }

  function updateDashboardUI() {
    // 1. Profile Status
    if (state.userProfile) {
      el.dashProfileStatus.textContent = 'Active & Completed';
      el.dashProfileStatus.className = 'stat-value text-success';
      el.profileStateBadge.textContent = 'Profile Configured';
      el.profileStateBadge.className = 'badge badge-success';
      
      // Update sidebar username greeting
      if (el.sidebarUserWelcome) {
        el.sidebarUserWelcome.textContent = `Welcome, ${state.userProfile.name}`;
      }

      // Unlock checklist steps
      el.chkStepProfile.checked = true;
      el.chkLabelProfile.className = 'chk-label-text done';
      el.chkStepMatch.disabled = false;
      el.chkLabelMatch.className = 'chk-label-text';
    } else {
      el.dashProfileStatus.textContent = 'Incomplete';
      el.dashProfileStatus.className = 'stat-value text-danger';
      el.profileStateBadge.textContent = 'Profile Incomplete';
      el.profileStateBadge.className = 'badge badge-error';

      if (el.sidebarUserWelcome) {
        el.sidebarUserWelcome.textContent = state.currentUser ? `Welcome, ${state.currentUser.name}` : "Welcome, Guest User";
      }

      // Lock checklist steps
      el.chkStepProfile.checked = false;
      el.chkLabelProfile.className = 'chk-label-text';
      el.chkStepMatch.checked = false;
      el.chkStepMatch.disabled = true;
      el.chkLabelMatch.className = 'chk-label-text';
      el.chkStepCompare.checked = false;
      el.chkStepCompare.disabled = true;
      el.chkLabelCompare.className = 'chk-label-text';
    }

    // 2. Recommendation Count Badges
    const recCount = calculatedPolicyMatches.length;
    el.dashRecsCount.textContent = recCount > 0 ? `${recCount} Policies` : '0 Plans';
    if (recCount > 0) {
      el.badgeRecCount.textContent = recCount;
      el.badgeRecCount.classList.remove('hidden');
      el.chkStepMatch.checked = true;
      el.chkLabelMatch.className = 'chk-label-text done';
      el.chkStepCompare.disabled = false;
      el.chkLabelCompare.className = 'chk-label-text';
    } else {
      el.badgeRecCount.classList.add('hidden');
    }

    // 3. Compare Count Badges
    const compCount = state.shortlist.length;
    el.dashCompareCount.textContent = compCount > 0 ? `${compCount} Shortlisted` : '0 Plans';
    if (compCount > 0) {
      el.badgeCompareCount.textContent = compCount;
      el.badgeCompareCount.classList.remove('hidden');
      if (compCount >= 2) {
        el.chkStepCompare.checked = true;
        el.chkLabelCompare.className = 'chk-label-text done';
      } else {
        el.chkStepCompare.checked = false;
        el.chkLabelCompare.className = 'chk-label-text';
      }
    } else {
      el.badgeCompareCount.classList.add('hidden');
      el.chkStepCompare.checked = false;
      el.chkLabelCompare.className = 'chk-label-text';
    }
  }

  // --- 6. MULTI-STEP PROFILER FORM LOGIC ---
  function switchFormStep(stepNum) {
    el.stepContainers.forEach(container => {
      const containerStep = parseInt(container.id.replace('form-step-', ''), 10);
      if (containerStep === stepNum) {
        container.classList.add('active');
      } else {
        container.classList.remove('active');
      }
    });

    el.stepIndicators.forEach(indicator => {
      const indicatorStep = parseInt(indicator.id.replace('step-ind-', ''), 10);
      if (indicatorStep === stepNum) {
        indicator.className = 'step-indicator active';
      } else if (indicatorStep < stepNum) {
        indicator.className = 'step-indicator completed';
      } else {
        indicator.className = 'step-indicator';
      }
    });
  }

  function resetMultiStepForm() {
    switchFormStep(1);
    el.sliderBudget.value = 5000;
    el.sliderBudgetManual.value = 5000;
  }

  function handleProfileSubmit() {
    // 1. Double check interests checklist: at least one must be checked!
    if (!el.interestHealth.checked && !el.interestLife.checked && !el.interestVehicle.checked) {
      alert('Please select at least one insurance plan category of interest (Health, Life, or Vehicle).');
      return;
    }

    // 2. Gather values from form steps
    const profile = {
      name: el.profFullname.value.trim(),
      age: parseInt(el.profAge.value, 10),
      gender: el.profGender.value,
      dependents: parseInt(el.profDependents.value, 10),
      
      interests: {
        health: el.interestHealth.checked,
        life: el.interestLife.checked,
        vehicle: el.interestVehicle.checked
      },

      income: parseInt(el.profIncome.value, 10),
      budget: parseInt(el.sliderBudget.value, 10),
      goal: el.profGoal.value,
      
      // Basic Term Life Parameters
      smoker: el.profSmoker.value,
      occupation: el.profOccupation.value,
      policyTerm: el.profPolicyTerm.value,

      // Health Parameters
      healthStatus: el.profHealthStatus.value,
      hasMedicalReport: state.uploadedMedicalReport,
      diagnoses: {
        cardio: el.medCondCardio.checked,
        diab: el.medCondDiab.checked,
        resp: el.medCondResp.checked,
        hyper: el.medCondHyper.checked
      },
      lifestyle: el.profLifestyle.value,
      
      // Vehicle Parameters
      ownsVehicle: el.interestVehicle.checked,
      vehicleDetails: el.interestVehicle.checked ? {
        type: el.profVehicleType.value,
        year: parseInt(el.profVehicleYear.value, 10),
        rto: el.profVehicleRto.value.trim(),
        idv: parseInt(el.profVehicleIdv.value, 10)
      } : null
    };

    // Form inputs double check
    if (!profile.name || !profile.age || !profile.gender || isNaN(profile.dependents) || !profile.income || !profile.goal || !profile.healthStatus || !profile.lifestyle) {
      alert('Please fill out all fields in the profiler form completely.');
      return;
    }

    // Vehicle values double check if vehicle is checked
    if (profile.ownsVehicle && profile.vehicleDetails) {
      const details = profile.vehicleDetails;
      if (isNaN(details.year) || !details.rto || isNaN(details.idv)) {
        alert('Please complete the vehicle classification, year, RTO code, and IDV fields.');
        return;
      }
    }

    state.userProfile = profile;

    // 3. Execute dynamic plan recommendation calculations
    calculateRecommendations(profile);

    // 4. Reset comparative shortlist to ensure active policies relate to current profile
    state.shortlist = [];

    if (state.currentUser) {
      saveUserState(state.currentUser.email);
    }

    // 5. Update dashboard checklist states
    updateDashboardUI();

    // 6. Navigate straight to recommendations page
    switchTab('tab-recommendations');
  }

  // --- 7. DYNAMIC POLICY RECOMMENDATION ALGORITHM ---
  function calculateRecommendations(profile) {
    if (!window.INSURANCE_DB || !window.INSURANCE_DB.policies) {
      console.error('Insurance database object db.js not detected.');
      return;
    }

    const matchedPlans = [];

    window.INSURANCE_DB.policies.forEach(policy => {
      let score = 100;
      let suitabilityReason = 'Favorable match';

      // Rule A: Dynamic Interests Checklist Filters
      if (policy.type === 'health' && !profile.interests.health) return;
      if (policy.type === 'life' && !profile.interests.life) return;
      if (policy.type === 'vehicle' && !profile.interests.vehicle) return;

      // Rule B: Demographics Constraints (Hard boundaries)
      if (policy.suitabilityRules) {
        const rules = policy.suitabilityRules;
        
        // Age Constraints
        if (rules.ageMin && profile.age < rules.ageMin) return;
        if (rules.ageMax && profile.age > rules.ageMax) return;
        
        // Dependent constraints
        if (rules.dependentsMin && profile.dependents < rules.dependentsMin) {
          score -= 20;
          suitabilityReason = 'Sub-optimal for dependents count';
        }
        if (rules.dependentsMax && profile.dependents > rules.dependentsMax) {
          score -= 15;
          suitabilityReason = 'Premium coverage capping limits';
        }

        // Income threshold limits
        if (rules.incomeMin && profile.income < rules.incomeMin) {
          score -= 30; // Strong penalty if plan income requirement exceeds user income
          suitabilityReason = 'Premium cost surpasses income threshold';
        }
        if (rules.incomeMax && profile.income > rules.incomeMax) {
          score -= 10;
        }

        // Risk limitations
        if (rules.riskAllowed && !rules.riskAllowed.includes(profile.lifestyle)) {
          score -= 25;
          suitabilityReason = 'High occupational/lifestyle risk surcharge applies';
        }
      }

      // Rule C: Underwrite premium using Rupees Engine
      const underwrittenPremium = calculatePremiumForUser(policy, profile);
      
      // Proximity check against user's target monthly budget
      const budgetDiff = profile.budget - underwrittenPremium;
      
      if (budgetDiff < 0) {
        // Premium exceeds target budget
        const overBudgetPenalty = Math.min(40, Math.round(Math.abs(budgetDiff) * 0.05)); // Soft scaling penalty
        score -= overBudgetPenalty;
        suitabilityReason = 'Premium surpasses target budget';
      } else {
        // Fits budget nicely
        score += 8; 
      }

      // Rule D: Aligning with Protection Goals
      if (profile.goal === 'health-shield' && policy.type === 'health') {
        score += 15;
        suitabilityReason = 'Excellent alignment with Health Shielding goal';
      } else if (profile.goal === 'wealth-transfer' && policy.type === 'life') {
        score += 15;
        suitabilityReason = 'Excellent alignment with Legacy Wealth goals';
      } else if (profile.goal === 'asset-safety' && policy.type === 'vehicle') {
        score += 15;
        suitabilityReason = 'Aligned with vehicle protection requirements';
      }

      // Cap scores between 30 and 100
      const finalScore = Math.max(35, Math.min(100, score));

      // Append calculated premium and score back to plan record
      matchedPlans.push({
        ...policy,
        calculatedPremium: underwrittenPremium,
        matchScore: finalScore,
        suitabilityReason: suitabilityReason
      });

    });

    // Sort matching recommendations by score descending
    matchedPlans.sort((a, b) => b.matchScore - a.matchScore);
    calculatedPolicyMatches = matchedPlans;
  }

  // Underwriting Premium Calculator in Rupees (₹)
  function calculatePremiumForUser(policy, profile) {
    let multiplier = 1.0;
    let basePremium = policy.premium;

    // 1. Escalations by Age Risk Brackets
    if (profile.age > 50) {
      multiplier += 0.50; // +50% age loading
    } else if (profile.age > 30) {
      multiplier += 0.20; // +20% age loading
    }

    // 2. Health & Life Insurance Escalation Rules
    if (policy.type === 'health' || policy.type === 'life') {
      // Chronic diagnoses checklist multipliers
      if (profile.diagnoses.cardio) multiplier += 0.40; // +40% cardiovascular loading
      if (profile.diagnoses.diab) multiplier += 0.25;   // +25% diabetes loading
      if (profile.diagnoses.resp) multiplier += 0.15;   // +15% respiratory loading
      if (profile.diagnoses.hyper) multiplier += 0.20;  // +20% hypertension loading

      // Surcharge buffer if past medical report document was parsed/present
      if (profile.hasMedicalReport) {
        multiplier += 0.10; // +10% medical review buffer
      }
    }

    // 3. Specific Term Life Insurance Rules
    if (policy.type === 'life') {
      // Tobacco / Smoker Surcharge Penalty
      if (profile.smoker === 'yes') {
        multiplier += 0.30; // +30% smoker loading
      }
    }

    // 4. Specific Motor Vehicle Insurance Rules
    if (policy.type === 'vehicle' && profile.vehicleDetails) {
      const details = profile.vehicleDetails;
      // Calculate realistic premium based on Approximate Declared Value (IDV)
      // Standard monthly premium is modeled as 0.12% of IDV (which is ₹600 for ₹5,00,000 IDV)
      basePremium = Math.round(details.idv * 0.0012);
      
      // Calculate vehicle age risk surcharge (5% additional loading per year since manufacturing)
      const currentYear = 2026;
      const vehicleAge = Math.max(0, currentYear - details.year);
      multiplier += (vehicleAge * 0.04); // +4% loading per year of vehicle age
    }

    // 5. Lifestyle risk factor modifier
    if (profile.lifestyle === 'high') {
      multiplier += 0.20;
    } else if (profile.lifestyle === 'medium') {
      multiplier += 0.08;
    }

    return Math.round(basePremium * multiplier);
  }

  // --- 8. RECOMMENDATIONS RENDERING ---
  function renderRecommendations() {
    el.plansRenderGrid.innerHTML = '';

    // If profile is incomplete, render placeholder and abort
    if (!state.userProfile || calculatedPolicyMatches.length === 0) {
      el.recsPlaceholder.classList.remove('hidden');
      el.matchingSummaryBox.classList.add('hidden');
      return;
    }

    el.recsPlaceholder.classList.add('hidden');
    el.matchingSummaryBox.classList.remove('hidden');

    // Populate profile quick overview banner in Rupees
    el.summaryName.textContent = state.userProfile.name;
    el.summaryAge.textContent = state.userProfile.age;
    el.summaryBudget.textContent = `₹${state.userProfile.budget.toLocaleString()}/mo`;

    // Filter plans by category
    const filteredPlans = calculatedPolicyMatches.filter(plan => {
      if (activeCategoryFilter === 'all') return true;
      return plan.type === activeCategoryFilter;
    });

    el.visibleRecsCount.textContent = filteredPlans.length;
    el.totalRecsCount.textContent = calculatedPolicyMatches.length;

    if (filteredPlans.length === 0) {
      el.plansRenderGrid.innerHTML = `
        <div class="grid-placeholder-state">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="placeholder-icon">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <h3>No category policies matched</h3>
          <p>Try filtering by another category to view suggestions.</p>
        </div>
      `;
      return;
    }

    // Build plan cards
    filteredPlans.forEach(plan => {
      const isShortlisted = state.shortlist.some(item => item.id === plan.id);
      const card = document.createElement('article');
      card.className = 'plan-card';
      
      const featuresHTML = plan.features.map(feat => `
        <li>
          <svg class="check-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span>${feat}</span>
        </li>
      `).join('');

      card.innerHTML = `
        <div class="plan-card-header">
          <span class="plan-provider">${plan.provider}</span>
          <h4 class="plan-name">${plan.name}</h4>
          <span class="plan-category-badge ${plan.type}">${plan.type.toUpperCase()}</span>
          <div class="plan-pricing-section">
            <span class="plan-premium-val">₹${plan.calculatedPremium.toLocaleString()}</span>
            <span class="plan-pricing-unit">/ month</span>
          </div>
        </div>
        <div class="plan-card-body">
          <div class="plan-score-badge">
            <span>Advisor Match Index:</span>
            <span class="plan-score-val">${plan.matchScore}%</span>
          </div>
          <ul class="plan-features-list">
            ${featuresHTML}
          </ul>
          <div class="plan-card-actions-row">
            <button class="btn btn-secondary btn-modal-details-trigger" data-id="${plan.id}">
              Coverage Details
            </button>
            <button class="btn ${isShortlisted ? 'btn-outline' : 'btn-primary'} btn-compare-toggle" data-id="${plan.id}">
              ${isShortlisted ? 'Remove' : 'Shortlist'}
            </button>
          </div>
        </div>
      `;

      el.plansRenderGrid.appendChild(card);
    });

    // Add listeners on cards buttons
    const detailBtns = el.plansRenderGrid.querySelectorAll('.btn-modal-details-trigger');
    detailBtns.forEach(btn => btn.addEventListener('click', e => {
      const planId = e.currentTarget.getAttribute('data-id');
      const planObj = calculatedPolicyMatches.find(p => p.id === planId);
      openCoverageDetailsModal(planObj);
    }));

    const compareToggleBtns = el.plansRenderGrid.querySelectorAll('.btn-compare-toggle');
    compareToggleBtns.forEach(btn => btn.addEventListener('click', e => {
      const planId = e.currentTarget.getAttribute('data-id');
      const planObj = calculatedPolicyMatches.find(p => p.id === planId);
      togglePlanCompare(planObj);
      renderRecommendations(); // Re-render card buttons active status states
    }));
  }

  // --- 9. DETAILS DRAWER MODAL CONTROL ---
  function openCoverageDetailsModal(plan) {
    currentModalPlan = plan;
    el.modalPlanTitle.textContent = plan.name;
    el.modalPlanSubtitle.textContent = plan.provider;
    el.modalCoverageLimit.textContent = `₹${plan.coverageLimit.toLocaleString()}`;
    el.modalPremium.textContent = `₹${plan.calculatedPremium.toLocaleString()}/mo`;
    el.modalDeductible.textContent = `₹${plan.deductible.toLocaleString()}`;
    el.modalClaimRatio.textContent = plan.claimRatio;
    el.modalClauseDetails.textContent = `${plan.waitingPeriod}; Co-Pay: ${plan.coPay || 'Not applicable'}.`;

    // Render Inclusions
    el.modalInclusionsList.innerHTML = plan.inclusions.map(inc => `
      <li><span>${inc}</span></li>
    `).join('');

    // Render Exclusions
    el.modalExclusionsList.innerHTML = plan.exclusions.map(exc => `
      <li><span>${exc}</span></li>
    `).join('');

    // Update Comparison shortcut state in modal footer
    const isShortlisted = state.shortlist.some(item => item.id === plan.id);
    if (isShortlisted) {
      el.btnModalCompareToggle.textContent = 'Remove Shortlist';
      el.btnModalCompareToggle.className = 'btn btn-outline';
    } else {
      el.btnModalCompareToggle.textContent = 'Shortlist to Compare';
      el.btnModalCompareToggle.className = 'btn btn-primary';
    }

    el.detailsModal.classList.remove('hidden');
  }

  function closeCoverageDetailsModal() {
    el.detailsModal.classList.add('hidden');
    currentModalPlan = null;
  }

  // --- 10. PLAN SHORTLIST & SIDE-BY-SIDE MATRIX ---
  function togglePlanCompare(plan) {
    if (!plan) return;
    
    const index = state.shortlist.findIndex(item => item.id === plan.id);
    if (index > -1) {
      // Remove
      state.shortlist.splice(index, 1);
    } else {
      // Add (Cap at 3)
      if (state.shortlist.length >= 3) {
        alert('You may select up to three plans for side-by-side comparison.');
        return;
      }
      state.shortlist.push(plan);
    }

    if (state.currentUser) {
      saveUserState(state.currentUser.email);
    }

    updateDashboardUI();
  }

  function renderComparisonMatrix() {
    // Render Shortlist Badges Header
    el.selectedCompareBadges.innerHTML = '';
    
    if (state.shortlist.length === 0) {
      el.selectedCompareBadges.innerHTML = '<span class="compare-badge-empty">No plans shortlisted. Go to Recommendations and check "Shortlist to Compare".</span>';
      el.btnClearAllShortlist.classList.add('hidden');
      
      // Toggle Matrix & Advisor Visibility
      el.compareTableContainer.classList.add('hidden');
      el.compareAdvisorConclusionBox.classList.add('hidden');
      el.comparePlaceholder.classList.remove('hidden');
      return;
    }

    el.btnClearAllShortlist.classList.remove('hidden');
    el.compareTableContainer.classList.remove('hidden');
    el.compareAdvisorConclusionBox.classList.remove('hidden');
    el.comparePlaceholder.classList.add('hidden');

    state.shortlist.forEach(plan => {
      const badge = document.createElement('span');
      badge.className = 'shortlist-badge';
      badge.innerHTML = `
        <span>${plan.name}</span>
        <button class="btn-remove-badge" data-id="${plan.id}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      `;

      badge.querySelector('.btn-remove-badge').addEventListener('click', e => {
        const id = e.currentTarget.getAttribute('data-id');
        const pObj = state.shortlist.find(p => p.id === id);
        togglePlanCompare(pObj);
        renderComparisonMatrix(); // Recurse
      });

      el.selectedCompareBadges.appendChild(badge);
    });

    // RENDER MATRIX TABLE ROWS IN RUPEES
    // A. Build header columns
    el.compareTableHeadRow.innerHTML = '<th class="sticky-col-header">Plan Specifications</th>';
    state.shortlist.forEach(plan => {
      const th = document.createElement('th');
      th.innerHTML = `
        <div class="plan-provider">${plan.provider}</div>
        <div class="plan-name" style="font-size:14px; margin-bottom:0;">${plan.name}</div>
        <div class="badge ${plan.type}" style="margin-top:6px; font-size:9px;">${plan.type.toUpperCase()}</div>
      `;
      el.compareTableHeadRow.appendChild(th);
    });

    // B. Build row records in Rupees
    const rows = [
      { label: 'Calculated Monthly Premium', key: 'calculatedPremium', format: val => `<strong>₹${val.toLocaleString()} / month</strong>` },
      { label: 'Sum Insured Coverage Limit', key: 'coverageLimit', format: val => `₹${val.toLocaleString()}` },
      { label: 'Deductible Threshold', key: 'deductible', format: val => `₹${val.toLocaleString()}` },
      { label: 'Claim Settlement Ratio', key: 'claimRatio', format: val => `<strong>${val}</strong>` },
      { label: 'Pre-Existing Waiting Period', key: 'waitingPeriod', format: val => val },
      { label: 'Co-Payment Clause', key: 'coPay', format: val => val || 'Not applicable' },
      {
        label: 'Inclusions & Benefits',
        key: 'inclusions',
        formatList: true,
        type: 'inc'
      },
      {
        label: 'Policy Exclusions',
        key: 'exclusions',
        formatList: true,
        type: 'exc'
      }
    ];

    el.compareTableBody.innerHTML = '';

    rows.forEach(spec => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td class="sticky-col-header" style="font-weight:600;">${spec.label}</td>`;
      
      // Determine if a cell is highlighted (e.g. Lowest Premium or Highest Claim Ratio)
      let minPremiumId = '';
      let maxRatioId = '';

      if (spec.key === 'calculatedPremium') {
        const sortedPremiums = [...state.shortlist].sort((a, b) => a.calculatedPremium - b.calculatedPremium);
        minPremiumId = sortedPremiums[0].id;
      } else if (spec.key === 'claimRatio') {
        const sortedRatios = [...state.shortlist].sort((a, b) => {
          return parseFloat(b.claimRatio.replace('%', '')) - parseFloat(a.claimRatio.replace('%', ''));
        });
        maxRatioId = sortedRatios[0].id;
      }

      state.shortlist.forEach(plan => {
        const td = document.createElement('td');
        
        // Highlights logic
        if (spec.key === 'calculatedPremium' && plan.id === minPremiumId && state.shortlist.length > 1) {
          td.className = 'highlight-row-cell';
        } else if (spec.key === 'claimRatio' && plan.id === maxRatioId && state.shortlist.length > 1) {
          td.className = 'highlight-row-cell';
        }

        if (spec.formatList) {
          const listArr = plan[spec.key];
          const typeClass = spec.type;
          const svgCode = typeClass === 'inc'
            ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
            : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
            
          const itemsHTML = listArr.map(item => `
            <div class="list-item-row ${typeClass}">
              ${svgCode}
              <span>${item}</span>
            </div>
          `).join('');

          td.innerHTML = `<div style="max-height: 160px; overflow-y: auto;">${itemsHTML}</div>`;
        } else {
          td.innerHTML = spec.format ? spec.format(plan[spec.key]) : plan[spec.key];
        }
        
        tr.appendChild(td);
      });

      el.compareTableBody.appendChild(tr);
    });

    // C. Execute dynamic advisor recommendation written conclusion (compares premium, CSR, and coverage limit)
    renderAdvisorConclusion();
  }

  function renderAdvisorConclusion() {
    if (state.shortlist.length === 0) return;

    const cheapest = [...state.shortlist].sort((a, b) => a.calculatedPremium - b.calculatedPremium)[0];
    const highestCSR = [...state.shortlist].sort((a, b) => parseFloat(b.claimRatio.replace('%', '')) - parseFloat(a.claimRatio.replace('%', '')))[0];
    const maxCoverage = [...state.shortlist].sort((a, b) => b.coverageLimit - a.coverageLimit)[0];

    let conclusionText = "";

    if (state.shortlist.length === 1) {
      const plan = state.shortlist[0];
      conclusionText = `You have currently shortlisted <strong>${plan.name}</strong> from ${plan.provider}. This policy offers an underwritten premium of <strong>₹${plan.calculatedPremium.toLocaleString()}/mo</strong> with a coverage sum insured of <strong>₹${plan.coverageLimit.toLocaleString()}</strong>. Its published Claim Settlement Ratio (CSR) stands at <strong>${plan.claimRatio}</strong>. To obtain a mathematically optimized side-by-side recommendation and a deeper comparison report, please select at least two plans from the matched suggestions grid.`;
    } else {
      conclusionText = `Based on your custom profile (Age: ${state.userProfile.age}, Annual Income: ₹${state.userProfile.income.toLocaleString()}), we have executed a comparative underwriting analysis of your shortlisted policies: <br><br>`;
      
      if (cheapest.id === highestCSR.id) {
        conclusionText += `Our primary recommendation is <strong>${cheapest.name}</strong>. It represents the mathematically superior selection across all metrics, offering the most competitive premium of <strong>₹${cheapest.calculatedPremium.toLocaleString()}/mo</strong> while simultaneously boasting the highest Claim Settlement Ratio (CSR) of <strong>${cheapest.claimRatio}</strong> from ${cheapest.provider}. This yields optimal security for each Rupee spent. `;
      } else {
        conclusionText += `We have identified two leading strategies: <strong>${cheapest.name}</strong> represents the most economical selection at a calculated rate of <strong>₹${cheapest.calculatedPremium.toLocaleString()}/mo</strong>. Conversely, if you prioritize claim settlement reliability above all, <strong>${highestCSR.name}</strong> is the superior choice, backed by a stellar published Claim Settlement Ratio (CSR) of <strong>${highestCSR.claimRatio}</strong>. `;
      }

      if (maxCoverage.coverageLimit > cheapest.coverageLimit) {
        conclusionText += `For high-liability shielding, <strong>${maxCoverage.name}</strong> provides the maximum safety margin with an expansive coverage cap of <strong>₹${maxCoverage.coverageLimit.toLocaleString()}</strong>. `;
      }

      // Pre-existing medical condition advisory
      if (state.userProfile.preExisting || Object.values(state.userProfile.diagnoses).some(val => val === true)) {
        conclusionText += `<br><br><strong>Underwriting Warning:</strong> Due to your declared prior chronic parameters, the premium calculations reflect custom health loadings. Please verify waiting period provisions (such as <em>${cheapest.waitingPeriod}</em>) before binding cover. Plans featuring zero co-payment and shorter waiting cycles are highly recommended for your specific medical segment.`;
      } else {
        conclusionText += `<br><br><strong>Standard Underwriting Note:</strong> Since you have declared no major chronic history, you qualify for standard low-waiting-period terms across all selected covers.`;
      }
    }

    el.compareAdvisorText.innerHTML = conclusionText;
  }

  // --- 11. FAQ CHAT ASSISTANT CONTROL & OPENROUTER AI LINK ---
  function setupFAQAssistant() {
    if (!window.INSURANCE_DB || !window.INSURANCE_DB.faqs) return;
    
    el.faqPresetQueriesList.innerHTML = '';

    window.INSURANCE_DB.faqs.forEach((faq, idx) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <button class="faq-question-btn" data-index="${idx}">
          ${faq.question}
        </button>
      `;

      li.querySelector('button').addEventListener('click', e => {
        const index = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        handlePresetFAQClick(index);
      });

      el.faqPresetQueriesList.appendChild(li);
    });
  }

  function handlePresetFAQClick(index) {
    const faq = window.INSURANCE_DB.faqs[index];
    if (!faq) return;

    // Send user message
    injectMessage(faq.question, 'user');

    // Simulate AI thinking and output answers
    setTimeout(() => {
      injectMessage(faq.answer, 'agent');
    }, 450);
  }

  function handleCustomFAQSubmit() {
    const rawText = el.chatUserTextbox.value.trim();
    if (!rawText) return;

    // Clean field
    el.chatUserTextbox.value = '';

    // Inject User Text
    injectMessage(rawText, 'user');

    // Create a temporary loading bubble with indicator
    const loadingId = 'loading-' + Date.now();
    const loadingBubble = document.createElement('div');
    loadingBubble.className = 'chat-message agent';
    loadingBubble.id = loadingId;
    loadingBubble.innerHTML = `
      <div class="message-bubble" style="background-color: var(--card-bg);">
        <div style="display:inline-flex; align-items:center; gap:10px;">
          <div class="dual-ring-spinner" style="width:16px; height:16px; border-width:2.5px;"></div>
          <span style="font-size:12.5px; color: var(--text-secondary);">Advisor is generating response...</span>
        </div>
      </div>
      <span class="message-timestamp">Live AI Underwriter</span>
    `;
    el.chatMessagesBox.appendChild(loadingBubble);
    el.chatMessagesBox.scrollTop = el.chatMessagesBox.scrollHeight;

    // If API key is not configured, trigger the local fallback engine immediately
    if (!openRouterApiKey) {
      console.warn("No OpenRouter API key loaded in environmental state. Running local fallback search engine...");
      // Remove loading indicator
      const loader = document.getElementById(loadingId);
      if (loader) loader.remove();
      runLocalFAQFallback(rawText);
      return;
    }

    // Call live OpenRouter completions API via direct HTTPS fetch using dynamically loaded key
    const headers = {
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Insurance Advisory"
    };

    if (openRouterApiKey) {
      headers["Authorization"] = "Bearer " + openRouterApiKey;
    }

    fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        "model": "google/gemini-2.5-flash",
        "messages": [
          {
            "role": "system",
            "content": "You are a highly professional, client-facing Indian Insurance Underwriting & Advisory Assistant. You explain complex IRDAI guidelines, waiting periods, co-payment policies, claim settlement ratio (CSR) data, and Section 80D/80C tax benefits in professional business English. STRICTLY AVOID using any emojis in all completions. Keep explanations highly expert-level, analytical, clear, and concise. Limit your output to 2-3 brief paragraphs."
          },
          {
            "role": "user",
            "content": rawText
          }
        ]
      })
    })
    .then(response => {
      if (!response.ok) {
        throw new Error("OpenRouter server connection failed");
      }
      return response.json();
    })
    .then(data => {
      // Remove loading indicator
      const loader = document.getElementById(loadingId);
      if (loader) loader.remove();

      let answer = data.choices[0].message.content.trim();
      // Double check emoji-free constraint programmatically
      answer = cleanTextFromEmojis(answer);
      injectMessage(answer, 'agent');
    })
    .catch(err => {
      console.warn("Live OpenRouter API failed. Running local fallback search engine...", err);
      
      // Remove loading indicator
      const loader = document.getElementById(loadingId);
      if (loader) loader.remove();

      runLocalFAQFallback(rawText);
    });
  }

  // Local Offline Fallback FAQ Search Engine
  function runLocalFAQFallback(rawText) {
    // Analyze text keywords against local database cache
    const textLower = rawText.toLowerCase();
    let matchedAnswer = '';

    const matchFound = window.INSURANCE_DB.faqs.find(faq => {
      return faq.keywords.some(keyword => {
        const kw = keyword.toLowerCase();
        const cleanKw = kw.replace(/[-\s]/g, '');
        const cleanText = textLower.replace(/[-\s]/g, '');
        if (cleanText.includes(cleanKw)) return true;
        
        const words = kw.split(/\s+/);
        if (words.length > 1 && words.every(w => textLower.includes(w))) return true;
        return false;
      });
    });

    if (matchFound) {
      matchedAnswer = matchFound.answer;
    } else {
      matchedAnswer = `I have received your custom query regarding "${rawText}". While our live AI server connection is currently offline, I can help you with local calculations. Please try typing key topics such as:
<br><br>
• <strong>"tax"</strong> or <strong>"Section 80D"</strong> - to learn about deductions in India<br>
• <strong>"waiting period"</strong> - to read about pre-existing conditions<br>
• <strong>"claim"</strong> or <strong>"procedures"</strong> - to understand cashless and reimbursement claims<br>
• <strong>"co-pay"</strong> - to see how elder co-payments work<br>
• <strong>"claim settlement ratio"</strong> or <strong>"CSR"</strong> - to evaluate provider trust<br>
• <strong>"third party"</strong> or <strong>"comprehensive"</strong> - to view motor liability covers
<br><br>
Alternatively, feel free to select one of our curated preset questions on the left sidebar for immediate detailed advisory.`;
    }

    injectMessage(matchedAnswer, 'agent');
  }

  function cleanTextFromEmojis(text) {
    return text.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, "");
  }

  function injectMessage(content, senderClass) {
    const wrapper = document.createElement('div');
    wrapper.className = `chat-message ${senderClass}`;
    
    const senderLabel = senderClass === 'agent' ? 'Live AI Advisor' : 'User Query';
    
    wrapper.innerHTML = `
      <div class="message-bubble">
        ${content}
      </div>
      <span class="message-timestamp">${senderLabel}</span>
    `;

    el.chatMessagesBox.appendChild(wrapper);
    // Scroll container to bottom
    el.chatMessagesBox.scrollTop = el.chatMessagesBox.scrollHeight;
  }

  // --- 12. EXECUTIVE REPORT RENDER & PRINT MEDIA ---
  function renderExecutiveReport() {
    if (!state.userProfile || calculatedPolicyMatches.length === 0) {
      el.reportPlaceholder.classList.remove('hidden');
      el.reportContentBody.classList.add('hidden');
      el.btnTriggerPrintReport.disabled = true;
      return;
    }

    el.reportPlaceholder.classList.add('hidden');
    el.reportContentBody.classList.remove('hidden');
    el.btnTriggerPrintReport.disabled = false;

    // Inject Section 1 Client Demographics Table (Formatted in Rupees ₹)
    el.repName.textContent = state.userProfile.name;
    el.repAge.textContent = `${state.userProfile.age} Years`;
    el.repHealth.textContent = state.userProfile.healthStatus.toUpperCase();
    el.repDependents.textContent = state.userProfile.dependents;
    el.repIncome.textContent = `₹${state.userProfile.income.toLocaleString()}`;
    el.repBudget.textContent = `₹${state.userProfile.budget.toLocaleString()}/mo`;
    
    // Formatting smoker/occupational risk summary text
    let riskStr = state.userProfile.lifestyle.toUpperCase() + " Risk";
    if (state.userProfile.smoker === 'yes') {
      riskStr += " | Tobacco Smoker";
    } else {
      riskStr += " | Non-Tobacco User";
    }
    el.repRisk.textContent = riskStr;
    
    let goalLabel = 'Balanced Coverage';
    if (state.userProfile.goal === 'health-shield') goalLabel = 'Medical Shielding';
    else if (state.userProfile.goal === 'wealth-transfer') goalLabel = 'Wealth Legacy';
    else if (state.userProfile.goal === 'asset-safety') goalLabel = 'Asset Cover';
    el.repGoal.textContent = goalLabel;

    // Inject Section 2 Matched Policies (Render top 3 policies in Rupees ₹)
    el.reportRecommendedPlansList.innerHTML = '';
    const topPolicies = calculatedPolicyMatches.slice(0, 3);

    topPolicies.forEach((plan, rank) => {
      const block = document.createElement('div');
      block.className = 'report-plan-item';
      
      const bulletsHTML = plan.features.slice(0, 3).map(feat => `
        <li>${feat}</li>
      `).join('');

      block.innerHTML = `
        <div class="report-plan-row" style="display:flex; justify-content:space-between; align-items:center;">
          <span class="report-plan-title"><strong>Recommendation #${rank + 1}</strong>: ${plan.name} (${plan.provider})</span>
          <span class="report-plan-premium" style="font-weight:700;">₹${plan.calculatedPremium.toLocaleString()} / month</span>
        </div>
        <div style="font-size: 11px; margin-bottom: 6px; color:#555;">
          Match Index: <strong>${plan.matchScore}%</strong> | Coverage Cover: ₹${plan.coverageLimit.toLocaleString()} | Deductible: ₹${plan.deductible} | Claim CSR: ${plan.claimRatio}
        </div>
        <ul class="report-plan-bullets">
          ${bulletsHTML}
        </ul>
      `;

      el.reportRecommendedPlansList.appendChild(block);
    });
  }

  // --- 13. CORE EVENT HANDLERS ---
  function setupEventHandlers() {
    // A. Login Submission Actions
    el.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleLogin(el.usernameInput.value, el.passwordInput.value);
    });

    // Show register form view link click
    if (el.btnShowRegisterLink) {
      el.btnShowRegisterLink.addEventListener('click', () => {
        el.loginBox.classList.add('hidden');
        el.registerBox.classList.remove('hidden');
        el.registerErrorBanner.classList.add('hidden');
        el.registerSuccessBanner.classList.add('hidden');
      });
    }

    // Go back to login form view link click
    if (el.btnRegisterBack) {
      el.btnRegisterBack.addEventListener('click', () => {
        el.registerBox.classList.add('hidden');
        el.loginBox.classList.remove('hidden');
      });
    }

    // Register Form submission action
    if (el.registerForm) {
      el.registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleRegister();
      });
    }

    // Password visibility eye toggle for registration
    if (el.btnToggleRegisterPassword) {
      el.btnToggleRegisterPassword.addEventListener('click', () => {
        const type = el.registerPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        el.registerPassword.setAttribute('type', type);
        const svg = el.btnToggleRegisterPassword.querySelector('svg');
        if (type === 'text') {
          svg.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          `;
        } else {
          svg.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          `;
        }
      });
    }

    if (el.btnToggleRegisterConfirmPassword) {
      el.btnToggleRegisterConfirmPassword.addEventListener('click', () => {
        const type = el.registerConfirmPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        el.registerConfirmPassword.setAttribute('type', type);
        const svg = el.btnToggleRegisterConfirmPassword.querySelector('svg');
        if (type === 'text') {
          svg.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          `;
        } else {
          svg.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          `;
        }
      });
    }

    el.btnSignOut.addEventListener('click', () => {
      if (confirm('Are you sure you want to sign out of the active advisory session?')) {
        handleSignOut();
      }
    });

    // Password visibility eye toggle handler
    if (el.btnTogglePassword) {
      el.btnTogglePassword.addEventListener('click', () => {
        const type = el.passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        el.passwordInput.setAttribute('type', type);
        
        // Update SVG icon for open/close state
        const svg = el.btnTogglePassword.querySelector('svg');
        if (type === 'text') {
          svg.innerHTML = `
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
            <line x1="1" y1="1" x2="23" y2="23"/>
          `;
        } else {
          svg.innerHTML = `
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          `;
        }
      });
    }

    // Forgot Password Flow Handlers
    if (el.btnForgotPasswordLink) {
      el.btnForgotPasswordLink.addEventListener('click', () => {
        el.loginBox.classList.add('hidden');
        el.forgotPasswordBox.classList.remove('hidden');
        el.forgotSuccessBanner.classList.add('hidden');
        el.forgotLoadingSpinner.classList.add('hidden');
      });
    }

    if (el.btnForgotBack) {
      el.btnForgotBack.addEventListener('click', () => {
        el.forgotPasswordBox.classList.add('hidden');
        el.loginBox.classList.remove('hidden');
      });
    }

    if (el.forgotPasswordForm) {
      el.forgotPasswordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = el.forgotEmail.value.trim();
        if (!email) return;

        el.forgotSuccessBanner.classList.add('hidden');
        el.forgotLoadingSpinner.classList.remove('hidden');

        // Simulate reset email loading transmission
        setTimeout(() => {
          el.forgotLoadingSpinner.classList.add('hidden');
          el.forgotSuccessBanner.classList.remove('hidden');
          el.forgotEmail.value = '';
        }, 1200);
      });
    }

    // B. Navigation tab-routing clicks
    el.navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const tabId = e.currentTarget.getAttribute('data-tab');
        switchTab(tabId);
      });
    });

    // C. Dashboard Clickable Buttons Navigation Links
    if (el.dashProfileBtn) {
      el.dashProfileBtn.addEventListener('click', () => switchTab('tab-profile'));
    }
    if (el.dashRecsBtn) {
      el.dashRecsBtn.addEventListener('click', () => switchTab('tab-recommendations'));
    }
    if (el.dashCompareBtn) {
      el.dashCompareBtn.addEventListener('click', () => switchTab('tab-compare'));
    }

    // D. Dashboard Start Button Trigger shortcut
    el.btnWelcomeStart.addEventListener('click', () => {
      switchTab('tab-profile');
    });

    // E. Profiler Step-by-Step Forms Routing
    el.btnNextList.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const nextStep = parseInt(e.currentTarget.getAttribute('data-next'), 10);
        
        // Perform Demographics Validation (Step 1)
        if (nextStep === 2) {
          if (!el.profFullname.value.trim() || !el.profAge.value || !el.profGender.value || !el.profDependents.value) {
            alert('Please complete all demographic fields before proceeding.');
            return;
          }
          const age = parseInt(el.profAge.value, 10);
          if (isNaN(age) || age < 18 || age > 100) {
            alert('Please enter a valid age between 18 and 100.');
            return;
          }
        }

        // Perform Financials Validation (Step 2)
        if (nextStep === 3) {
          if (!el.profIncome.value || !el.profGoal.value) {
            alert('Please enter annual income and protection goals before proceeding.');
            return;
          }
        }

        switchFormStep(nextStep);
      });
    });

    el.btnBackList.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const prevStep = parseInt(e.currentTarget.getAttribute('data-prev'), 10);
        switchFormStep(prevStep);
      });
    });

    // Range Slider Value update listener and manual synced input handler (in Rupees ₹)
    el.sliderBudget.addEventListener('input', (e) => {
      const val = parseInt(e.target.value, 10);
      el.sliderBudgetManual.value = val;
    });

    if (el.sliderBudgetManual) {
      el.sliderBudgetManual.addEventListener('input', (e) => {
        let val = parseInt(e.target.value, 10);
        if (isNaN(val)) return;
        if (val > 100000) val = 100000;
        el.sliderBudget.value = val;
      });

      el.sliderBudgetManual.addEventListener('blur', (e) => {
        let val = parseInt(e.target.value, 10);
        if (isNaN(val) || val < 300) {
          val = 300;
        } else if (val > 100000) {
          val = 100000;
        }
        el.sliderBudgetManual.value = val;
        el.sliderBudget.value = val;
      });
    }

    // Checklist Click Routing
    if (el.chkStepProfile) {
      const rowProfile = el.chkStepProfile.closest('.checklist-item-row');
      if (rowProfile) {
        rowProfile.addEventListener('click', (e) => {
          e.preventDefault();
          switchTab('tab-profile');
        });
      }
    }
    if (el.chkStepMatch) {
      const rowMatch = el.chkStepMatch.closest('.checklist-item-row');
      if (rowMatch) {
        rowMatch.addEventListener('click', (e) => {
          e.preventDefault();
          if (state.userProfile) {
            switchTab('tab-recommendations');
          } else {
            alert('Please complete the user profiling form first to view dynamic policy recommendations.');
            switchTab('tab-profile');
          }
        });
      }
    }
    if (el.chkStepCompare) {
      const rowCompare = el.chkStepCompare.closest('.checklist-item-row');
      if (rowCompare) {
        rowCompare.addEventListener('click', (e) => {
          e.preventDefault();
          if (state.shortlist.length > 0) {
            switchTab('tab-compare');
          } else if (state.userProfile) {
            alert('Please shortlist at least one policy from the recommendations tab first to view comparison.');
            switchTab('tab-recommendations');
          } else {
            alert('Please complete the user profiling form first to view dynamic policy recommendations.');
            switchTab('tab-profile');
          }
        });
      }
    }

    // Form Submission Matched Analyzer
    el.profilerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleProfileSubmit();
    });

    // Interests Checklist Vehicle checkbox triggers conditional section toggle
    if (el.interestVehicle) {
      el.interestVehicle.addEventListener('change', () => {
        el.profileVehicleSection.style.display = el.interestVehicle.checked ? 'block' : 'none';
      });
    }

    // Interests Checklist Health checkbox triggers conditional medical report section toggle
    if (el.interestHealth && el.medicalReportUploadContainer) {
      el.interestHealth.addEventListener('change', () => {
        el.medicalReportUploadContainer.style.display = el.interestHealth.checked ? 'block' : 'none';
        // Clear medical file if health is unchecked
        if (!el.interestHealth.checked) {
          el.profMedicalFile.value = '';
          el.fileUploadLabel.textContent = "Select report file...";
          state.uploadedMedicalReport = false;
          state.medicalReportName = '';
          if (state.currentUser) {
            saveUserState(state.currentUser.email);
          }
        }
      });
    }

    // Past Medical Report document file scan parser simulator with validation check
    if (el.profMedicalFile) {
      el.profMedicalFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) {
          state.uploadedMedicalReport = false;
          state.medicalReportName = '';
          el.fileUploadLabel.textContent = "Select report file...";
          return;
        }

        // 1. Check file extension
        const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
        const allowedExts = ['.pdf', '.txt', '.doc', '.docx'];
        if (!allowedExts.includes(ext)) {
          alert("ERROR: Invalid file format. Only PDF, TXT, DOC, or DOCX files are allowed as medical reports.");
          el.profMedicalFile.value = '';
          el.fileUploadLabel.textContent = "Select report file...";
          state.uploadedMedicalReport = false;
          state.medicalReportName = '';
          return;
        }

        // 2. Define medical terms keywords list
        const medicalKeywords = [
          "medical", "report", "health", "clinical", "lab", "laboratory", "test", "patient", "doctor", 
          "hospital", "clinic", "prescription", "diagnosis", "blood", "urine", "scan", "mri", "ecg", "bp", 
          "sugar", "cholesterol", "diab", "cardio", "heart", "hypertension", "asthma", "respiratory", 
          "symptom", "treatment", "physician", "serum", "glucose", "lipid", "creatinine", "hemoglobin",
          "underwriting", "checkup", "medicalreport", "labreport", "bloodtest"
        ];
        
        function hasMedicalKeywords(str) {
          const lowerStr = str.toLowerCase();
          return medicalKeywords.some(keyword => lowerStr.includes(keyword));
        }

        function processValidMedicalFile(fileName) {
          state.uploadedMedicalReport = true;
          state.medicalReportName = fileName;
          el.fileUploadLabel.textContent = fileName;

          // Parse file name for terms and check chronic boxes dynamically
          const nameLower = fileName.toLowerCase();
          let conditionsScanned = [];

          if (nameLower.includes("heart") || nameLower.includes("cardio") || nameLower.includes("coronary")) {
            el.medCondCardio.checked = true;
            conditionsScanned.push("Cardiovascular");
          }
          if (nameLower.includes("diab") || nameLower.includes("sugar") || nameLower.includes("mellitus")) {
            el.medCondDiab.checked = true;
            conditionsScanned.push("Diabetes");
          }
          if (nameLower.includes("asthma") || nameLower.includes("resp") || nameLower.includes("lung") || nameLower.includes("bronchial")) {
            el.medCondResp.checked = true;
            conditionsScanned.push("Asthma/Respiratory");
          }
          if (nameLower.includes("bp") || nameLower.includes("hyper") || nameLower.includes("tension") || nameLower.includes("bloodpressure")) {
            el.medCondHyper.checked = true;
            conditionsScanned.push("Hypertension");
          }

          if (state.currentUser) {
            saveUserState(state.currentUser.email);
          }

          if (conditionsScanned.length > 0) {
            alert(`Medical report "${fileName}" scanned. Identified and auto-checked chronic parameters: ${conditionsScanned.join(", ")}. Risk loadings will adjust matched premium calculations.`);
          } else {
            alert(`Medical report "${fileName}" loaded successfully. A general 10% safety buffer is applied under standard underwriting guidelines.`);
          }
        }

        function rejectFile() {
          alert("ERROR: The uploaded file does not appear to be a valid medical report. A valid report must contain medical terminology or have a relevant medical filename (e.g., 'report', 'health', 'lab', 'blood', etc.).");
          el.profMedicalFile.value = '';
          el.fileUploadLabel.textContent = "Select report file...";
          state.uploadedMedicalReport = false;
          state.medicalReportName = '';
          if (state.currentUser) {
            saveUserState(state.currentUser.email);
          }
        }

        // 3. Perform keyword verification check (filename first, then contents if txt)
        if (hasMedicalKeywords(file.name)) {
          processValidMedicalFile(file.name);
        } else if (ext === '.txt') {
          const reader = new FileReader();
          reader.onload = function(event) {
            const content = event.target.result;
            if (hasMedicalKeywords(content)) {
              processValidMedicalFile(file.name);
            } else {
              rejectFile();
            }
          };
          reader.readAsText(file);
        } else {
          rejectFile();
        }
      });
    }

    // F. Recommendations Category filters bar triggers
    el.btnFilterList.forEach(btn => {
      btn.addEventListener('click', (e) => {
        el.btnFilterList.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        activeCategoryFilter = e.currentTarget.getAttribute('data-filter');
        renderRecommendations();
      });
    });

    el.btnReProfile.addEventListener('click', () => {
      switchTab('tab-profile');
    });

    el.btnGotoProfileForm.addEventListener('click', () => {
      switchTab('tab-profile');
    });

    // G. Modal Drawer close actions
    el.btnCloseModal.addEventListener('click', closeCoverageDetailsModal);
    el.btnModalCloseAction.addEventListener('click', closeCoverageDetailsModal);
    
    // Toggle Shortlist from modal drawer footer
    el.btnModalCompareToggle.addEventListener('click', () => {
      if (currentModalPlan) {
        togglePlanCompare(currentModalPlan);
        closeCoverageDetailsModal();
        renderRecommendations(); // Re-render recommendation list
      }
    });

    // Open direct application modal from details drawer or matched grid
    if (el.btnModalApplyAction) {
      el.btnModalApplyAction.addEventListener('click', () => {
        if (currentModalPlan) {
          closeCoverageDetailsModal();
          
          // Populate Apply Modal fields
          el.applyPlanNameLabel.textContent = currentModalPlan.name;
          
          // Reset Modal states to form page
          el.applyModalFormBody.classList.remove('hidden');
          el.applyModalLoadingBody.classList.add('hidden');
          el.applyModalSuccessBody.classList.add('hidden');
          el.btnSubmitPolicyApply.style.display = 'block';
          el.btnCloseApplyModalAction.textContent = "Cancel";
          
          // Pre-populate details from profile state
          if (state.userProfile) {
            el.applyFullname.value = state.userProfile.name;
            const cleanName = state.userProfile.name.toLowerCase().replace(/[^a-z0-9]/g, '');
            el.applyEmail.value = cleanName ? `${cleanName}@gmail.com` : 'rajesh@gmail.com';
          } else {
            el.applyFullname.value = '';
            el.applyEmail.value = '';
          }
          el.applyMobile.value = '';
          el.applyPan.value = '';

          el.applyModal.classList.remove('hidden');
        }
      });
    }

    // Direct Policy Application submission flow with multi-stage loaders
    if (el.policyApplyForm) {
      el.policyApplyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Quick validate inputs
        const nameVal = el.applyFullname.value.trim();
        const emailVal = el.applyEmail.value.trim();
        const mobileVal = el.applyMobile.value.trim();
        const panVal = el.applyPan.value.trim().toUpperCase();

        if (!nameVal || !emailVal || !mobileVal || !panVal) {
          alert('Please fill out all fields in the policy application form.');
          return;
        }

        // Validate 10-digit mobile
        if (mobileVal.length !== 10 || isNaN(mobileVal)) {
          alert('Please enter a valid 10-digit mobile number.');
          return;
        }

        // Validate PAN Card alphanumeric format (5 letters, 4 numbers, 1 letter)
        const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
        if (!panPattern.test(panVal)) {
          alert('Please enter a valid Permanent Account Number (PAN) formatted as ABCDE1234F.');
          return;
        }

        // Transition to simulated loading states
        el.applyModalFormBody.classList.add('hidden');
        el.applyModalLoadingBody.classList.remove('hidden');
        el.btnSubmitPolicyApply.style.display = 'none';

        // Phase 1 loader
        el.applyLoadingText.textContent = "Verifying PAN with Income Tax ledger database...";
        
        setTimeout(() => {
          // Phase 2 loader
          el.applyLoadingText.textContent = "Transmitting medical profiling risk markers to TPA...";
          
          setTimeout(() => {
            // Phase 3 loader
            el.applyLoadingText.textContent = "Compiling direct smart contract underwriting protocol...";
            
            setTimeout(() => {
              // Complete and render success
              el.applyModalLoadingBody.classList.add('hidden');
              el.applyModalSuccessBody.classList.remove('hidden');
              
              // Generate standard reference code and assign
              const refCode = `IN-APP-${Math.floor(10000 + Math.random() * 90000)}`;
              el.applyRefLabel.textContent = refCode;
              el.applyInsurerLabel.textContent = currentModalPlan ? currentModalPlan.provider : "Partner Insurer";
              
              // Change footer button text
              el.btnCloseApplyModalAction.textContent = "Close Receipt";
            }, 800);
          }, 800);
        }, 800);

      });
    }

    const closeApplyModal = () => {
      el.applyModal.classList.add('hidden');
    };
    if (el.btnCloseApplyModal) el.btnCloseApplyModal.addEventListener('click', closeApplyModal);
    if (el.btnCloseApplyModalAction) el.btnCloseApplyModalAction.addEventListener('click', closeApplyModal);

    // H. Clear Shortlist comparisons button
    el.btnClearAllShortlist.addEventListener('click', () => {
      state.shortlist = [];
      if (state.currentUser) {
        saveUserState(state.currentUser.email);
      }
      updateDashboardUI();
      renderComparisonMatrix();
    });

    el.btnGotoRecsTab.addEventListener('click', () => {
      switchTab('tab-recommendations');
    });

    // I. FAQ Dialogue Chat panel submits
    el.chatInputForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleCustomFAQSubmit();
    });

    // J. Printable PDF actions trigger
    el.btnGotoProfileForReport.addEventListener('click', () => {
      switchTab('tab-profile');
    });

    el.btnTriggerPrintReport.addEventListener('click', () => {
      window.print();
    });
  }

  // Execute initialization
  document.addEventListener('DOMContentLoaded', init);

})();
