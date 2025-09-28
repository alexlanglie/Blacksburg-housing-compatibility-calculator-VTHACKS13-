// Apartment data for Blacksburg, Virginia
const apartments = [
    {
        id: 1,
        name: "The Edge at Blacksburg",
        location: "Near Virginia Tech Campus",
        price: "$1,200 - $1,800",
        distanceToCampus: 0.5,
        transportation: 4,
        parking: 3,
        noiseLevel: 4,
        amenities: 5,
        petFriendly: 3,
        socialAtmosphere: 5,
        distanceToDowntown: 1.2,
        description: "Modern student housing with excellent amenities and vibrant social scene. Perfect for students who want to be close to campus and enjoy community events.",
        reviews: ["Great amenities and social events", "Close to campus", "Can be noisy on weekends", "Modern facilities"],
        budgetRange: "1200-2000",
        roommateOptions: ["1-roommate", "2-roommates", "3+"],
        leaseLength: "12-months",
        coordinates: { lat: 37.2305, lng: -80.4100 }
    },
    {
        id: 2,
        name: "Terrace View Apartments",
        location: "Downtown Blacksburg",
        price: "$800 - $1,200",
        distanceToCampus: 1.5,
        transportation: 5,
        parking: 2,
        noiseLevel: 3,
        amenities: 3,
        petFriendly: 4,
        socialAtmosphere: 4,
        distanceToDowntown: 0.3,
        description: "Cozy apartments in the heart of downtown Blacksburg. Great for those who want to be close to restaurants, shops, and nightlife.",
        reviews: ["Great downtown location", "Limited parking", "Pet-friendly", "Walking distance to everything"],
        budgetRange: "800-1200",
        roommateOptions: ["solo", "1-roommate"],
        leaseLength: "flexible",
        coordinates: { lat: 37.2298, lng: -80.4085 }
    },
    {
        id: 3,
        name: "Maple Ridge Apartments",
        location: "Residential Area",
        price: "$600 - $900",
        distanceToCampus: 2.0,
        transportation: 3,
        parking: 5,
        noiseLevel: 2,
        amenities: 2,
        petFriendly: 5,
        socialAtmosphere: 2,
        distanceToDowntown: 2.5,
        description: "Quiet, affordable apartments in a residential neighborhood. Perfect for graduate students or professionals who prefer a peaceful environment.",
        reviews: ["Very quiet and peaceful", "Affordable rent", "Great for pets", "Need a car to get around"],
        budgetRange: "500-800",
        roommateOptions: ["solo", "1-roommate"],
        leaseLength: "12-months",
        coordinates: { lat: 37.2320, lng: -80.4200 }
    },
    {
        id: 4,
        name: "University Commons",
        location: "Campus Area",
        price: "$1,000 - $1,400",
        distanceToCampus: 0.3,
        transportation: 4,
        parking: 4,
        noiseLevel: 3,
        amenities: 4,
        petFriendly: 2,
        socialAtmosphere: 4,
        distanceToDowntown: 1.0,
        description: "Convenient location near campus with good amenities. Popular among graduate students and young professionals.",
        reviews: ["Very close to campus", "Good amenities", "Limited pet policy", "Reliable management"],
        budgetRange: "800-1500",
        roommateOptions: ["1-roommate", "2-roommates"],
        leaseLength: "12-months",
        coordinates: { lat: 37.2285, lng: -80.4150 }
    },
    {
        id: 5,
        name: "Foxridge Apartments",
        location: "South Main Street",
        price: "$700 - $1,100",
        distanceToCampus: 1.8,
        transportation: 4,
        parking: 4,
        noiseLevel: 3,
        amenities: 3,
        petFriendly: 4,
        socialAtmosphere: 3,
        distanceToDowntown: 1.5,
        description: "Well-maintained apartments with a good balance of location, amenities, and price. Popular among both students and professionals.",
        reviews: ["Good value for money", "Well-maintained", "Pet-friendly", "Balanced location"],
        budgetRange: "800-1200",
        roommateOptions: ["solo", "1-roommate", "2-roommates"],
        leaseLength: "flexible",
        coordinates: { lat: 37.2270, lng: -80.4180 }
    },
    {
        id: 6,
        name: "The Retreat at Blacksburg",
        location: "Campus Area",
        price: "$1,300 - $1,900",
        distanceToCampus: 0.4,
        transportation: 4,
        parking: 3,
        noiseLevel: 4,
        amenities: 5,
        petFriendly: 3,
        socialAtmosphere: 5,
        distanceToDowntown: 1.1,
        description: "Luxury student housing with premium amenities including pool, gym, and study rooms. Perfect for students who want the best facilities.",
        reviews: ["Amazing amenities", "Great social scene", "Expensive but worth it", "Close to campus"],
        budgetRange: "1500-2000",
        roommateOptions: ["1-roommate", "2-roommates", "3+"],
        leaseLength: "12-months",
        coordinates: { lat: 37.2310, lng: -80.4090 }
    }
];

// User profile and survey data storage
let userProfile = {};
let surveyResponses = {};
let roommateSurveyResponses = {};
let roommateProfiles = []; // Store other users' roommate profiles
let preferenceRankings = {}; // Store user preference rankings
let preferenceOrder = [
    'campus-proximity', 'transportation', 'parking', 'noise', 'amenities', 'pets', 'social', 'downtown'
];

// If the user adjusts sliders, we can persistently prefer preferencePercentages over survey
let preferencesOverrideSurvey = false;

// Preference percentages (initial equal split)
let preferencePercentages = {
    'campus-proximity': 12.5,
    'transportation': 12.5,
    'parking': 12.5,
    'noise': 12.5,
    'amenities': 12.5,
    'pets': 12.5,
    'social': 12.5,
    'downtown': 12.5
};

// Roommate preference percentages (parallel structure for comparing profiles)
let roommatePreferencePercentages = {
    'bedtime': 10,
    'guests': 10,
    'cleanliness': 10,
    'study-quiet': 10,
    'social-home': 10,
    'smoking': 10,
    'cooking': 10,
    'shared-meals': 10,
    'relationship': 10,
    'goals-similarity': 10
};

let roommatePreferenceLocked = {
    'bedtime': false,'guests': false,'cleanliness': false,'study-quiet': false,'social-home': false,'smoking': false,'cooking': false,'shared-meals': false,'relationship': false,'goals-similarity': false
};

let roommatePreferencesOverrideSurvey = false;
let roommatePreferenceOrder = Object.keys(roommatePreferencePercentages);

// Track locked preferences so they don't get auto-adjusted when others change
let preferenceLocked = {
    'campus-proximity': false,
    'transportation': false,
    'parking': false,
    'noise': false,
    'amenities': false,
    'pets': false,
    'social': false,
    'downtown': false,
    'cost': false
};

// Store custom preference labels mapping key -> label
// custom preferences were removed; keep a placeholder in case of legacy storage
// custom preferences feature removed; no custom labels maintained


// In-memory group chat stubs keyed by apartment id
const apartmentGroupChats = {}; // { apartmentId: [{user, message, timestamp}, ...] }

// Returns a multiplier based on the position of the feature in preferenceOrder.
function getOrderMultiplier(feature) {
    const order = preferenceOrder.indexOf(feature);
    // If not found, neutral multiplier
    if (order === -1) return 1.0;
    // Example mapping for 8 items: higher rank gets higher multiplier
    const multipliers = [1.4, 1.2, 1.05, 1.0, 0.95, 0.9, 0.85, 0.75];
    return multipliers[Math.min(order, multipliers.length - 1)];
}

// Map a survey value (1..5) into a raw 0..100 importance value.
// Special-case 'noise': survey uses 1=Very Quiet .. 5=Noise doesn't bother me,
// so invert that mapping so choosing 'Very Quiet' produces a high raw importance.
function mapSurveyValueToRaw(key, v) {
    if (!v) return 0;
    const n = Number(v);
    if (isNaN(n)) return 0;
    if (key === 'noise') {
        // invert: 1 -> 100, 5 -> 0
        return ((5 - n) / 4) * 100;
    }
    // default: 1 -> 0, 5 -> 100 (importance style questions)
    return ((n - 1) / 4) * 100;
}

// DOM elements
const profileForm = document.getElementById('profileForm');
const surveyForm = document.getElementById('surveyForm');
const roommateSurveyForm = document.getElementById('roommateSurveyForm');
const preferencesForm = document.getElementById('preferencesForm');
const resultsContent = document.getElementById('results-content');
const roommateResultsContent = document.getElementById('roommate-results-content');
const navTabs = document.querySelectorAll('.nav-tab');

// Tab switching functionality
navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');
        switchTab(targetTab);
    });
});

function switchTab(tabName) {
    // Remove active class from all tabs and content
    navTabs.forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Clear all saved user data (profile, survey, preferences, chats, cached evaluations)
function clearAllUserData() {
    const keysToRemove = [
        'userProfile', 'profilePicData', 'surveyResponses', 'roommateSurveyResponses',
    'preferencePercentages', 'preferenceLocked', 'preferenceRankings',
        'preferenceOrder', 'preferencesOverrideSurvey', 'apartmentGroupChats'
    ];
    // Also remove roommate preference keys
    const rmKeys = ['roommatePreferencePercentages','roommatePreferenceLocked','roommatePreferencesOverrideSurvey','roommatePreferenceOrder'];
    rmKeys.forEach(k => keysToRemove.push(k));
    keysToRemove.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });

    // Reset in-memory state
    userProfile = {};
    surveyResponses = {};
    roommateSurveyResponses = {};
    preferencePercentages = {
        'campus-proximity': 12.5,
        'transportation': 12.5,
        'parking': 12.5,
        'noise': 12.5,
        'amenities': 12.5,
        'pets': 12.5,
        'social': 12.5,
        'downtown': 12.5
    };
    preferenceLocked = {
        'campus-proximity': false,
        'transportation': false,
        'parking': false,
        'noise': false,
        'amenities': false,
        'pets': false,
        'social': false,
        'downtown': false
    };
    // legacy custom labels removed
    preferencesOverrideSurvey = false;

    // Clear UI fields
    try {
        document.getElementById('profileForm')?.reset();
        document.getElementById('surveyForm')?.reset();
        document.getElementById('roommateSurveyForm')?.reset();
        // Reset preference sliders and pie
        initPreferenceSliders();
        renderPreferencesPie();
    } catch (e) { /* ignore UI reset errors */ }

    // Recalculate results (should show empty prompt)
    displayResults([]);
    showNotification('All saved data cleared from this browser.', 'success');
}

// Wire clear button
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('clear-saved-data');
    if (btn) {
        btn.addEventListener('click', () => {
            if (!confirm('This will permanently remove your saved profile, survey, and preferences from this browser. Continue?')) return;
            clearAllUserData();
        });
    }
});

// Profile form submission
profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(profileForm);
    userProfile = Object.fromEntries(formData);

    // If a profile picture was added as a dataURL, store it on the profile object
    const storedPic = localStorage.getItem('profilePicData');
    if (storedPic) userProfile.profilePic = storedPic;

    // normalize hobbies into array
    if (userProfile.hobbies) {
        userProfile.hobbies = userProfile.hobbies.split(',').map(h => h.trim()).filter(Boolean);
    }
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    // Show success message and switch to survey
    showNotification('Profile saved successfully!', 'success');
    setTimeout(() => switchTab('survey'), 1000);
});

// Profile picture preview and saving
const profilePicInput = document.getElementById('profile-pic');
if (profilePicInput) {
    profilePicInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(evt) {
            const dataUrl = evt.target.result;
            // Save to localStorage for persistence
            try { localStorage.setItem('profilePicData', dataUrl); } catch (err) { console.warn('Profile pic save failed', err); }
            // Update preview
            const preview = document.getElementById('profilePicPreview');
            const previewBox = document.getElementById('profilePreview');
            if (preview && previewBox) {
                preview.src = dataUrl;
                previewBox.style.display = 'block';
            }
        };
        reader.readAsDataURL(file);
    });
}

// Survey form submission
surveyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(surveyForm);
    surveyResponses = Object.fromEntries(formData);
    
    // Save to localStorage
    localStorage.setItem('surveyResponses', JSON.stringify(surveyResponses));
    // New survey submitted: clear manual override so survey weights are authoritative
    preferencesOverrideSurvey = false;
    try { localStorage.removeItem('preferencesOverrideSurvey'); } catch (e) {}
    
    // Derive preferencePercentages directly from the survey importance radios so the pie reflects the survey
    try {
        const keys = Object.keys(preferencePercentages);
        let raw = {};
        let any = false;
        keys.forEach(k => {
            const v = surveyResponses && surveyResponses[k] ? surveyResponses[k] : null;
            if (v) any = true;
            raw[k] = mapSurveyValueToRaw(k, v);
        });
        if (!any) {
            // fallback: keep existing percentages
        } else {
            // normalize raw to sum 100
            const s = Object.values(raw).reduce((a,b) => a + b, 0) || 1;
            Object.keys(raw).forEach(k => preferencePercentages[k] = Number(((raw[k] / s) * 100).toFixed(2)));
            // persist and update UI
            localStorage.setItem('preferencePercentages', JSON.stringify(preferencePercentages));
            normalizePreferencePercentages();
            // update sliders and numeric inputs
            Object.keys(preferencePercentages).forEach(f => {
                const sEl = document.querySelector(`input.pref-range[name="${f}"]`);
                if (sEl) sEl.value = preferencePercentages[f];
                const num = document.querySelector(`.ranking-item[data-feature="${f}"] .pref-number`);
                if (num) num.value = Number(preferencePercentages[f]).toFixed(1);
            });
            renderPreferencesPie();
        }

        // Calculate compatibility and show results
        const matches = calculateCompatibility(userProfile, surveyResponses);
        displayResults(matches);
        
        showNotification('Compatibility calculated!', 'success');
        setTimeout(() => switchTab('results'), 1000);
    } catch (err) {
        console.error('Survey submit error', err);
    }
});

// Roommate survey form submission
roommateSurveyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(roommateSurveyForm);
    roommateSurveyResponses = Object.fromEntries(formData);

    // Ensure numeric fields exist and have defaults to avoid NaN downstream
    const numericDefaults = ['study-quiet','shared-meals','goals-similarity'];
    numericDefaults.forEach(k => {
        if (!roommateSurveyResponses[k] || roommateSurveyResponses[k] === '') roommateSurveyResponses[k] = '3';
    });
    
    // Save to localStorage
    localStorage.setItem('roommateSurveyResponses', JSON.stringify(roommateSurveyResponses));

    // Optionally compute roommate compatibility for immediate feedback (used in modal checks)
    const matches = calculateRoommateCompatibility(userProfile, roommateSurveyResponses);
    displayRoommateResults(matches);

    // Update roommate preferences pie and persist (use roommate-specific renderer)
    try { renderRoommatePreferencesPie(); } catch (e) { renderPreferencesPie(); }
    showNotification('Roommate survey saved! Redirecting to results...', 'success');
    // After saving, navigate to the results tab so users see matches immediately
    switchTab('results');
    // If a profile modal is open for the demo user, refresh it so compatibility updates live
    setTimeout(() => refreshProfileModalIfOpen(), 100);
});

// Preferences form submission
preferencesForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(preferencesForm);
    preferenceRankings = Object.fromEntries(formData);
    
    // Save to localStorage
    localStorage.setItem('preferenceRankings', JSON.stringify(preferenceRankings));
    // Also save the percentage-based preferences
    normalizePreferencePercentages();
    localStorage.setItem('preferencePercentages', JSON.stringify(preferencePercentages));
    
    // Recalculate compatibility with new preferences and show results
    // mark that the user prefers their custom preferences now
    preferencesOverrideSurvey = true;
    try { localStorage.setItem('preferencesOverrideSurvey', JSON.stringify(true)); } catch (e) {}
    if (Object.keys(userProfile).length > 0) {
        const matches = calculateCompatibility(userProfile, {});
        displayResults(matches);
    }
    
    showNotification('Preferences saved! Results updated.', 'success');
    setTimeout(() => switchTab('results'), 1000);
    // Refresh profile modal if open
    setTimeout(() => refreshProfileModalIfOpen(), 200);
});

// Compatibility calculation algorithm
function calculateCompatibility(profile, survey, options = {}) {
    // Compatibility uses only the preferencePercentages as normalized weights (sum -> 1.0)
    // For each preference feature we compute a match score in [0..1] based on the apartment's attribute vs the user's survey importance.
    // The final compatibility is the weighted average of per-feature match scores, scaled to 0..100.

    const featureKeys = Object.keys(preferencePercentages);
    // Primary source of weights is the survey responses (importance radios). If survey provided and has values, use it.
    const weights = {};
    // Ensure roommateSurveyResponses are NEVER used for apartment compatibility weights
    if (typeof roommateSurveyResponses !== 'undefined' && Object.keys(roommateSurveyResponses).length > 0) {
        // roommate survey is used only for roommate matching and its own pie visualization
        console.debug('calculateCompatibility: roommateSurveyResponses present but will be ignored for apartment weights');
    }
    // determine whether to use survey-derived weights or preferencePercentages
    // options.forcePreferences = true will force use of preferencePercentages
    const usePreferencesForced = (options && options.forcePreferences === true) || (typeof preferencesOverrideSurvey !== 'undefined' && preferencesOverrideSurvey === true);
    // if caller didn't pass survey, prefer the global saved surveyResponses
    if (!usePreferencesForced && ((!survey || Object.keys(survey).length === 0) && typeof surveyResponses !== 'undefined')) {
        survey = surveyResponses;
    }
    const hasSurvey = !usePreferencesForced && survey && Object.keys(survey).length > 0;
    if (hasSurvey) {
        // build raw values from survey using centralized mapper
        const raw = featureKeys.map(k => {
            const v = survey[k] ? survey[k] : null;
            return mapSurveyValueToRaw(k, v);
        });
        const totalRaw = raw.reduce((s, v) => s + v, 0) || 0;
        if (totalRaw === 0) {
            console.warn('calculateCompatibility: survey provided but all values zero; falling back to stored percentages');
        }
        featureKeys.forEach((k, i) => weights[k] = totalRaw === 0 ? 0 : raw[i] / totalRaw);
    } else {
        const rawWeights = featureKeys.map(k => Math.max(0, Number(preferencePercentages[k]) || 0));
        const totalRaw = rawWeights.reduce((s, v) => s + v, 0) || 1;
        featureKeys.forEach((k, i) => weights[k] = rawWeights[i] / totalRaw);
    }

    // If all weights ended up zero, fall back to stored preferencePercentages
    const totalWeight = Object.keys(weights).reduce((s,k) => s + (weights[k]||0), 0);
    if (totalWeight === 0) {
        const rawWeights = featureKeys.map(k => Math.max(0, Number(preferencePercentages[k]) || 0));
        const sumRaw = rawWeights.reduce((s,v) => s+v,0) || 1;
        featureKeys.forEach((k,i) => weights[k] = rawWeights[i] / sumRaw);
        console.info('calculateCompatibility: using fallback preferencePercentages weights');
    }

    // store debug info for UI
    const debugInfo = { weights: { ...weights }, breakdown: [], source: hasSurvey ? 'survey' : 'preferencePercentages' };
    console.debug('calculateCompatibility weights:', weights);
    const matches = apartments.map(apartment => {
        const reasons = [];
        let scoreSum = 0; // weighted sum (0..1)
        const perFeature = {};

        featureKeys.forEach(key => {
            const weight = weights[key] || 0;
            if (weight === 0) return; // skip zero-weight features

            // compute a normalized match in [0..1] based solely on the apartment attribute
            let match = 0.5;
            if (key === 'campus-proximity') {
                match = calculateDistanceMatch(apartment.distanceToCampus);
                if (match >= 0.75) reasons.push('Close to campus');
                else if (match <= 0.25) reasons.push('Far from campus');
            } else if (key === 'transportation') {
                match = calculateFeatureMatch(apartment.transportation);
                if (match >= 0.75) reasons.push('Good transportation options');
                else if (match <= 0.25) reasons.push('Limited transportation access');
            } else if (key === 'parking') {
                match = calculateFeatureMatch(apartment.parking);
                if (match >= 0.75) reasons.push('Sufficient parking available');
                else if (match <= 0.25) reasons.push('Limited parking');
            } else if (key === 'noise') {
                match = calculateNoiseMatch(apartment.noiseLevel);
                if (match >= 0.75) reasons.push('Noise level matches your preference');
                else if (match <= 0.25) reasons.push('Noise level may not suit you');
            } else if (key === 'amenities') {
                match = calculateFeatureMatch(apartment.amenities);
                if (match >= 0.75) reasons.push('Good amenities');
                else if (match <= 0.25) reasons.push('Limited amenities');
            } else if (key === 'pets') {
                match = calculateFeatureMatch(apartment.petFriendly);
                if (match >= 0.75) reasons.push('Pet-friendly');
                else if (match <= 0.25) reasons.push('Not pet-friendly');
            } else if (key === 'social') {
                match = calculateFeatureMatch(apartment.socialAtmosphere);
                if (match >= 0.75) reasons.push('Vibrant social environment');
                else if (match <= 0.25) reasons.push('Quiet community');
            } else if (key === 'downtown') {
                match = calculateDistanceMatch(apartment.distanceToDowntown);
                if (match >= 0.75) reasons.push('Close to downtown');
                else if (match <= 0.25) reasons.push('Far from downtown');
            } else {
                // custom preferences may be present; default neutral
                match = 0.5;
            }

            // weighted sum
            scoreSum += match * weight;
            perFeature[key] = { match, weight, contribution: match * weight };
        });

        const compatibilityPct = Math.round(scoreSum * 100);
        const ret = {
            ...apartment,
            compatibilityScore: compatibilityPct,
            reasons: reasons,
            debug: perFeature
        };
        debugInfo.breakdown.push({ apartmentId: apartment.id, name: apartment.name, score: compatibilityPct, perFeature });
        return ret;
    });

    // expose last debug info for UI consumption
    window.__compatDebug = debugInfo;
    return matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
}

// Sample roommate profiles for demonstration
const sampleRoommateProfiles = [
    {
        id: 1,
        name: "Alex Johnson",
        age: 22,
        occupation: "student",
        budget: "800-1200",
        roommates: "1-roommate",
        bedtime: "normal",
        guests: "sometimes",
        cleanliness: "clean",
        studyQuiet: 4,
        socialHome: "moderate",
        smoking: "never",
        cooking: "often",
        sharedMeals: 3,
        relationship: "friendly",
        conflictResolution: "discussion",
        goalsSimilarity: 4,
        bio: "Computer Science student who enjoys coding projects and occasional study groups."
    },
    {
        id: 2,
        name: "Sarah Chen",
        age: 24,
        occupation: "graduate-student",
        budget: "1200-1500",
        roommates: "1-roommate",
        bedtime: "late",
        guests: "rarely",
        cleanliness: "very-clean",
        studyQuiet: 5,
        socialHome: "private",
        smoking: "never",
        cooking: "daily",
        sharedMeals: 2,
        relationship: "civil",
        conflictResolution: "direct",
        goalsSimilarity: 5,
        bio: "Graduate student in Biology, prefers quiet study environment and minimal social interaction."
    },
    {
        id: 3,
        name: "Mike Rodriguez",
        age: 21,
        occupation: "student",
        budget: "800-1200",
        roommates: "2-roommates",
        bedtime: "very-late",
        guests: "often",
        cleanliness: "moderate",
        studyQuiet: 2,
        socialHome: "very-social",
        smoking: "socially",
        cooking: "sometimes",
        sharedMeals: 4,
        relationship: "friends",
        conflictResolution: "discussion",
        goalsSimilarity: 3,
        bio: "Engineering student who loves hosting friends and enjoys a vibrant social atmosphere."
    },
    {
        id: 4,
        name: "Emma Davis",
        age: 23,
        occupation: "professional",
        budget: "1200-1500",
        roommates: "1-roommate",
        bedtime: "early",
        guests: "rarely",
        cleanliness: "very-clean",
        studyQuiet: 4,
        socialHome: "moderate",
        smoking: "never",
        cooking: "often",
        sharedMeals: 4,
        relationship: "friendly",
        conflictResolution: "discussion",
        goalsSimilarity: 4,
        bio: "Young professional working in marketing, values work-life balance and clean living space."
    },
    {
        id: 5,
        name: "Jordan Kim",
        age: 20,
        occupation: "student",
        budget: "500-800",
        roommates: "2-roommates",
        bedtime: "normal",
        guests: "sometimes",
        cleanliness: "clean",
        studyQuiet: 3,
        socialHome: "social",
        smoking: "never",
        cooking: "rarely",
        sharedMeals: 3,
        relationship: "friendly",
        conflictResolution: "avoid",
        goalsSimilarity: 3,
        bio: "Business student on a tight budget, looking for friendly roommates to share expenses."
    }
];

// Roommate compatibility calculation algorithm
function calculateRoommateCompatibility(userProfile, userRoommateSurvey) {
    // For now, we'll compare against sample profiles
    // In a real app, this would compare against other users' profiles
    const matches = sampleRoommateProfiles.map(profile => {
        let score = 0;
        let maxScore = 0;
        let reasons = [];
        
        // Budget compatibility (weight: 20%)
        const budgetWeight = 20;
        maxScore += budgetWeight;
        if (isBudgetCompatible(userProfile.budget, profile.budget)) {
            score += budgetWeight;
            reasons.push("Similar budget range");
        }
        
        // Bedtime compatibility (weight: 15%)
        const bedtimeWeight = 15;
        maxScore += bedtimeWeight;
        const bedtimeScore = calculateBedtimeCompatibility(userRoommateSurvey.bedtime, profile.bedtime, bedtimeWeight);
        score += bedtimeScore;
        if (bedtimeScore > bedtimeWeight * 0.7) {
            reasons.push("Compatible sleep schedule");
        }
        
        // Cleanliness compatibility (weight: 15%)
        const cleanlinessWeight = 15;
        maxScore += cleanlinessWeight;
        const cleanlinessScore = calculateCleanlinessCompatibility(userRoommateSurvey.cleanliness, profile.cleanliness, cleanlinessWeight);
        score += cleanlinessScore;
        if (cleanlinessScore > cleanlinessWeight * 0.7) {
            reasons.push("Similar cleanliness standards");
        }
        
        // Study environment compatibility (weight: 15%)
        const studyWeight = 15;
        maxScore += studyWeight;
        const userStudyImportance = parseInt(userRoommateSurvey['study-quiet']) || 3;
        const profileStudyImportance = profile.studyQuiet;
        const studyScore = calculateStudyCompatibility(userStudyImportance, profileStudyImportance, studyWeight);
        score += studyScore;
        if (studyScore > studyWeight * 0.7) {
            reasons.push("Compatible study environment needs");
        }
        
        // Social compatibility (weight: 10%)
        const socialWeight = 10;
        maxScore += socialWeight;
        const socialScore = calculateSocialCompatibility(userRoommateSurvey['social-home'], profile.socialHome, socialWeight);
        score += socialScore;
        if (socialScore > socialWeight * 0.7) {
            reasons.push("Compatible social preferences");
        }
        
        // Smoking compatibility (weight: 10%)
        const smokingWeight = 10;
        maxScore += smokingWeight;
        const smokingScore = calculateSmokingCompatibility(userRoommateSurvey.smoking, profile.smoking, smokingWeight);
        score += smokingScore;
        if (smokingScore > smokingWeight * 0.7) {
            reasons.push("Compatible smoking preferences");
        }
        
        // Cooking compatibility (weight: 10%)
        const cookingWeight = 10;
        maxScore += cookingWeight;
        const cookingScore = calculateCookingCompatibility(userRoommateSurvey.cooking, profile.cooking, cookingWeight);
        score += cookingScore;
        if (cookingScore > cookingWeight * 0.7) {
            reasons.push("Compatible cooking habits");
        }
        
        // Relationship preference compatibility (weight: 5%)
        const relationshipWeight = 5;
        maxScore += relationshipWeight;
        const relationshipScore = calculateRelationshipCompatibility(userRoommateSurvey.relationship, profile.relationship, relationshipWeight);
        score += relationshipScore;
        if (relationshipScore > relationshipWeight * 0.7) {
            reasons.push("Compatible relationship expectations");
        }
        
        const compatibilityPercentage = Math.round((score / maxScore) * 100);
        
        return {
            ...profile,
            compatibilityScore: compatibilityPercentage,
            reasons: reasons
        };
    });
    
    // Sort by compatibility score (highest first)
    return matches.sort((a, b) => b.compatibilityScore - a.compatibilityScore);
}

// Helper functions for roommate compatibility calculation
function calculateBedtimeCompatibility(userBedtime, profileBedtime, weight) {
    const bedtimeCompatibility = {
        'early': { 'early': 1, 'normal': 0.8, 'late': 0.4, 'very-late': 0.2 },
        'normal': { 'early': 0.8, 'normal': 1, 'late': 0.8, 'very-late': 0.4 },
        'late': { 'early': 0.4, 'normal': 0.8, 'late': 1, 'very-late': 0.8 },
        'very-late': { 'early': 0.2, 'normal': 0.4, 'late': 0.8, 'very-late': 1 }
    };
    
    const compatibility = bedtimeCompatibility[userBedtime]?.[profileBedtime] || 0.5;
    return compatibility * weight;
}

function calculateCleanlinessCompatibility(userCleanliness, profileCleanliness, weight) {
    const cleanlinessCompatibility = {
        'very-clean': { 'very-clean': 1, 'clean': 0.8, 'moderate': 0.4, 'messy': 0.1 },
        'clean': { 'very-clean': 0.8, 'clean': 1, 'moderate': 0.7, 'messy': 0.3 },
        'moderate': { 'very-clean': 0.4, 'clean': 0.7, 'moderate': 1, 'messy': 0.6 },
        'messy': { 'very-clean': 0.1, 'clean': 0.3, 'moderate': 0.6, 'messy': 1 }
    };
    
    const compatibility = cleanlinessCompatibility[userCleanliness]?.[profileCleanliness] || 0.5;
    return compatibility * weight;
}

function calculateStudyCompatibility(userStudyImportance, profileStudyImportance, weight) {
    // Both want quiet study environment = high compatibility
    const difference = Math.abs(userStudyImportance - profileStudyImportance);
    const compatibility = Math.max(0, (5 - difference) / 5);
    return compatibility * weight;
}

function calculateSocialCompatibility(userSocial, profileSocial, weight) {
    const socialCompatibility = {
        'very-social': { 'very-social': 1, 'social': 0.8, 'moderate': 0.5, 'private': 0.2 },
        'social': { 'very-social': 0.8, 'social': 1, 'moderate': 0.8, 'private': 0.4 },
        'moderate': { 'very-social': 0.5, 'social': 0.8, 'moderate': 1, 'private': 0.7 },
        'private': { 'very-social': 0.2, 'social': 0.4, 'moderate': 0.7, 'private': 1 }
    };
    
    const compatibility = socialCompatibility[userSocial]?.[profileSocial] || 0.5;
    return compatibility * weight;
}

function calculateSmokingCompatibility(userSmoking, profileSmoking, weight) {
    const smokingCompatibility = {
        'never': { 'never': 1, 'socially': 0.3, 'regularly': 0.1 },
        'socially': { 'never': 0.3, 'socially': 1, 'regularly': 0.6 },
        'regularly': { 'never': 0.1, 'socially': 0.6, 'regularly': 1 }
    };
    
    const compatibility = smokingCompatibility[userSmoking]?.[profileSmoking] || 0.5;
    return compatibility * weight;
}

function calculateCookingCompatibility(userCooking, profileCooking, weight) {
    const cookingCompatibility = {
        'daily': { 'daily': 1, 'often': 0.8, 'sometimes': 0.5, 'rarely': 0.3, 'never': 0.1 },
        'often': { 'daily': 0.8, 'often': 1, 'sometimes': 0.8, 'rarely': 0.5, 'never': 0.2 },
        'sometimes': { 'daily': 0.5, 'often': 0.8, 'sometimes': 1, 'rarely': 0.7, 'never': 0.4 },
        'rarely': { 'daily': 0.3, 'often': 0.5, 'sometimes': 0.7, 'rarely': 1, 'never': 0.6 },
        'never': { 'daily': 0.1, 'often': 0.2, 'sometimes': 0.4, 'rarely': 0.6, 'never': 1 }
    };
    
    const compatibility = cookingCompatibility[userCooking]?.[profileCooking] || 0.5;
    return compatibility * weight;
}

function calculateRelationshipCompatibility(userRelationship, profileRelationship, weight) {
    const relationshipCompatibility = {
        'friends': { 'friends': 1, 'friendly': 0.8, 'civil': 0.4, 'minimal': 0.1 },
        'friendly': { 'friends': 0.8, 'friendly': 1, 'civil': 0.8, 'minimal': 0.3 },
        'civil': { 'friends': 0.4, 'friendly': 0.8, 'civil': 1, 'minimal': 0.6 },
        'minimal': { 'friends': 0.1, 'friendly': 0.3, 'civil': 0.6, 'minimal': 1 }
    };
    
    const compatibility = relationshipCompatibility[userRelationship]?.[profileRelationship] || 0.5;
    return compatibility * weight;
}

// Helper functions for compatibility calculation
function isBudgetCompatible(userBudget, apartmentBudget) {
    const budgetRanges = {
        "500-800": [500, 800],
        "800-1200": [800, 1200],
        "1200-1500": [1200, 1500],
        "1500-2000": [1500, 2000],
        "2000+": [2000, 3000]
    };
    
    const apartmentRanges = {
        "500-800": [500, 800],
        "800-1200": [800, 1200],
        "1200-2000": [1200, 2000],
        "1500-2000": [1500, 2000]
    };
    
    const userRange = budgetRanges[userBudget];
    const aptRange = apartmentRanges[apartmentBudget];
    
    if (!userRange || !aptRange) return true; // If ranges don't match, assume compatible
    
    // Check if ranges overlap
    return !(userRange[1] < aptRange[0] || aptRange[1] < userRange[0]);
}

function calculateDistanceScore(distance, importance, weight) {
    // Lower distance = higher score, but importance affects the multiplier
    const baseScore = Math.max(0, (5 - distance) / 5) * weight;
    const importanceMultiplier = importance / 5;
    return baseScore * importanceMultiplier;
}

function calculateFeatureScore(apartmentFeature, userImportance, weight) {
    // Higher apartment feature rating = higher score, but user importance affects multiplier
    const baseScore = (apartmentFeature / 5) * weight;
    const importanceMultiplier = userImportance / 5;
    return baseScore * importanceMultiplier;
}

function calculateNoiseScore(apartmentNoise, userNoisePreference, weight) {
    // For noise, we want apartment noise to match user preference
    const noiseDifference = Math.abs(apartmentNoise - userNoisePreference);
    const compatibility = Math.max(0, (5 - noiseDifference) / 5);
    return compatibility * weight;
}

// Normalized match helpers (return values between 0 and 1)
function calculateFeatureMatch(value) {
    // value expected 1..5
    if (typeof value !== 'number') return 0.5;
    return Math.max(0, Math.min(1, (value - 1) / 4));
}

function calculateDistanceMatch(distance) {
    // distance in miles where lower is better; map 0..5+ to 1..0 then clamp
    const d = Number(distance) || 5;
    const raw = Math.max(0, Math.min(1, 1 - (d / 5)));
    return raw;
}

function calculateNoiseMatch(noiseLevel) {
    // noiseLevel 1..5, lower is quieter; many users prefer quieter, so invert scale to 1 for quiet
    if (typeof noiseLevel !== 'number') return 0.5;
    // map 1 (quiet) -> 1.0, 5 (very noisy) -> 0.0
    return Math.max(0, Math.min(1, 1 - ((noiseLevel - 1) / 4)));
}

function isRoommateCompatible(userPreference, apartmentOptions) {
    if (userPreference === 'flexible') return true;
    return apartmentOptions.includes(userPreference);
}

function isLeaseCompatible(userPreference, apartmentLease) {
    if (userPreference === 'flexible' || apartmentLease === 'flexible') return true;
    return userPreference === apartmentLease;
}

// Display results
function displayResults(matches) {
    resultsContent.innerHTML = '';
    
    if (matches.length === 0) {
        resultsContent.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>No matches found. Please try adjusting your preferences.</p>
            </div>
        `;
        return;
    }
    
    matches.forEach((apartment, index) => {
        const apartmentCard = document.createElement('div');
        apartmentCard.className = 'apartment-card';
        
        const compatibilityColor = getCompatibilityColor(apartment.compatibilityScore);
        
        apartmentCard.innerHTML = `
            <div class="apartment-header">
                <div>
                    <div class="apartment-name">${apartment.name}</div>
                    <div class="apartment-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${apartment.location}
                    </div>
                </div>
                <div class="compatibility-score" style="background: ${compatibilityColor}">
                    ${apartment.compatibilityScore}%
                </div>
            </div>
            
            <div class="apartment-details">
                <div class="detail-item">
                    <i class="fas fa-dollar-sign"></i>
                    <span>${apartment.price}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-university"></i>
                    <span>${apartment.distanceToCampus} miles to VT</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-car"></i>
                    <span>Parking: ${getRatingStars(apartment.parking)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-volume-up"></i>
                    <span>Noise: ${renderNoiseIndicator(apartment.noiseLevel)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-dumbbell"></i>
                    <span>Amenities: ${getRatingStars(apartment.amenities)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-paw"></i>
                    <span>Pet-friendly: ${getRatingStars(apartment.petFriendly)}</span>
                </div>
            </div>
            
            <div class="apartment-description">
                ${apartment.description}
            </div>
            
            <div class="match-reasons">
                <h4>Why this apartment matches you:</h4>
                <ul>
                    ${apartment.reasons.map(reason => `<li>${reason}</li>`).join('')}
                </ul>
            </div>
            
            <div class="match-reasons" style="margin-top:12px;">
                <h4>Apartment Group Chat</h4>
                <div style="display:flex;gap:8px;align-items:center;">
                    <button class="btn btn-outline open-chat-btn" data-apartment="${apartment.id}">Open Group Chat</button>
                    <button class="btn btn-outline view-listings" data-apartment="${apartment.id}">View Listing</button>
                </div>
                <div id="chat-${apartment.id}" class="apartment-chat" style="margin-bottom:10px;display:none;">
                    <!-- messages injected on demand -->
                </div>
            </div>
        `;
        
        resultsContent.appendChild(apartmentCard);
        // Attach lazy open handler for group chat
        const openBtn = apartmentCard.querySelector('.open-chat-btn');
        if (openBtn) {
            openBtn.addEventListener('click', () => {
                const chatDiv = document.getElementById(`chat-${apartment.id}`);
                if (chatDiv.style.display === 'none') {
                    // render chat and show
                    renderApartmentChat(apartment.id, chatDiv, true);
                    chatDiv.style.display = 'block';
                    openBtn.textContent = 'Close Group Chat';
                } else {
                    chatDiv.style.display = 'none';
                    openBtn.textContent = 'Open Group Chat';
                }
            });
        }
    });
    // After rendering results, update debug panel if visible
    renderDebugPanel();
}

// Toggle and render debug panel
document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('toggle-debug-panel');
    if (toggle) {
        toggle.addEventListener('click', () => {
            const dp = document.getElementById('debug-panel');
            if (!dp) return;
            dp.style.display = dp.style.display === 'none' ? 'block' : 'none';
            // render when opening
            if (dp.style.display === 'block') renderDebugPanel();
        });
    }
});

function renderDebugPanel() {
    const panel = document.getElementById('debug-panel');
    if (!panel) return;
    const weightsEl = document.getElementById('debug-weights');
    const breakdownEl = document.getElementById('debug-breakdown');
    if (!window.__compatDebug) {
        weightsEl.innerHTML = '<em>No debug data available. Run compatibility calculation by saving profile/survey or adjusting preferences.</em>';
        breakdownEl.innerHTML = '';
        return;
    }
    const dbg = window.__compatDebug;
    // show normalized weights and source
    weightsEl.innerHTML = `<strong>Weights source:</strong> <em>${dbg.source}</em>` +
        '<br/><strong>Normalized weights:</strong><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">' +
        Object.keys(dbg.weights).map(k => `<div style="min-width:140px;padding:6px;border-radius:6px;background:#f7f7f7;">${prettifyFeatureName(k)}: <strong>${(dbg.weights[k]*100).toFixed(2)}%</strong></div>`).join('') +
        '</div>';

    // Roommate weights section
    try {
        // derive roommate debug info
        const rmSource = roommatePreferencesOverrideSurvey ? 'preference sliders (override)' : (roommateSurveyResponses && Object.keys(roommateSurveyResponses).length > 0) ? 'roommate survey' : 'roommatePreferencePercentages';
        // normalize roommatePreferencePercentages for display if present
        let rmWeightsDisplay = {};
        if (roommateSurveyResponses && Object.keys(roommateSurveyResponses).length > 0 && !roommatePreferencesOverrideSurvey) {
            // map survey vals to weights (1..5 mapped to raw numbers, categorical baseline) then normalize
            const keys = Object.keys(roommatePreferencePercentages || {});
            keys.forEach(k => {
                const v = roommateSurveyResponses[k];
                if (v !== undefined && !isNaN(Number(v))) rmWeightsDisplay[k] = Number(v);
                else rmWeightsDisplay[k] = v ? 3 : 1;
            });
            const s = Object.values(rmWeightsDisplay).reduce((a,b)=>a+(Number(b)||0),0) || 1;
            Object.keys(rmWeightsDisplay).forEach(k => rmWeightsDisplay[k] = (Number(rmWeightsDisplay[k])||0)/s);
        } else {
            const keys = Object.keys(roommatePreferencePercentages || {});
            const raw = keys.map(k => Math.max(0, Number(roommatePreferencePercentages[k]||0)));
            const total = raw.reduce((a,b)=>a+b,0) || 1;
            keys.forEach((k,i) => rmWeightsDisplay[k] = raw[i]/total);
        }

        // append roommate debug info
        weightsEl.innerHTML += `<hr style="margin:10px 0;">` +
            `<strong>Roommate weights source:</strong> <em>${rmSource}</em>` +
            '<br/><strong>Normalized roommate weights:</strong><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">' +
            Object.keys(rmWeightsDisplay).map(k => `<div style="min-width:140px;padding:6px;border-radius:6px;background:#fffbe6;border:1px solid #f0e6d6;">${prettifyFeatureName(k)}: <strong>${(rmWeightsDisplay[k]*100).toFixed(2)}%</strong></div>`).join('') +
            '</div>';
    } catch (e) {
        // ignore
    }

    // per-apartment breakdown
    breakdownEl.innerHTML = dbg.breakdown.map(row => {
        const perLines = Object.keys(row.perFeature).map(k => {
            const p = row.perFeature[k];
            return `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #eee;padding:6px 0;"><div>${prettifyFeatureName(k)} (match ${ (p.match*100).toFixed(1) }%)</div><div>${(p.contribution*100).toFixed(2)}%</div></div>`;
        }).join('');
        return `
            <div style="margin-bottom:10px;padding:8px;border-radius:6px;background:#fff;border:1px solid #f0f0f0;">
                <strong>${escapeHtml(row.name)}</strong> — Score: <strong>${row.score}%</strong>
                <div style="margin-top:8px">${perLines}</div>
            </div>
        `;
    }).join('');
}

// Group chat functions (very lightweight, localStorage-backed)
function getApartmentChat(apartmentId) {
    const raw = localStorage.getItem('apartmentGroupChats');
    let all = {};
    try { all = raw ? JSON.parse(raw) : {}; } catch (e) { all = {}; }
    return all[apartmentId] || [];
}

function saveApartmentChat(apartmentId, messages) {
    const raw = localStorage.getItem('apartmentGroupChats');
    let all = {};
    try { all = raw ? JSON.parse(raw) : {}; } catch (e) { all = {}; }
    all[apartmentId] = messages;
    try { localStorage.setItem('apartmentGroupChats', JSON.stringify(all)); } catch (e) { console.warn('Could not save chats', e); }
}

function renderApartmentChat(apartmentId, containerEl = null, includeFake = false) {
    const container = containerEl || document.getElementById(`chat-${apartmentId}`);
    if (!container) return;
    const messages = getApartmentChat(apartmentId);
    // Build message HTML; render persisted demo message (if present) as a clickable fake entry
    // Optionally ensure demo is persisted when includeFake is true
    if (includeFake) {
        const existing = getApartmentChat(apartmentId) || [];
        // Remove any previous demo entries and insert a single complete demo message
        const filtered = existing.filter(m => !(m.isDemo && m.user === 'VT Student'));
        const demoMsg = {
            user: 'VT Student',
            msg: 'Hi, I am looking for a roommate — I like quiet study time and shared meals sometimes.',
            ts: Date.now(),
            isDemo: true,
            roommateSurvey: {
                'bedtime': 'late',
                'guests': 'sometimes',
                'cleanliness': 'moderate',
                'study-quiet': '4',
                'social-home': 'social',
                'smoking': 'never',
                'cooking': 'often',
                'shared-meals': '3',
                'relationship': 'friendly',
                'goals-similarity': '3'
            }
        };
        const newMsgs = [demoMsg, ...filtered].slice(-50);
        saveApartmentChat(apartmentId, newMsgs);
    }

    // Render last 10 messages; special-case demo messages to be clickable
    let html = (getApartmentChat(apartmentId) || []).slice(-10).map(m => {
        if (m.isDemo) {
            return `
        <div class="fake-user-msg" data-demo="1" style="padding:8px 10px;border-radius:8px;background:linear-gradient(90deg, rgba(234,123,10,0.08), rgba(102,0,0,0.04));margin-bottom:6px;cursor:pointer;">
            <strong>${escapeHtml(m.user || 'VT Student')}</strong> <span style="color:#666;font-size:0.85rem;margin-left:6px;">${new Date(m.ts).toLocaleString()}</span>
            <div style="margin-top:6px;">${escapeHtml(m.msg)}</div>
        </div>
        `;
        }
        return `
        <div style="padding:8px 10px;border-radius:8px;background:rgba(0,0,0,0.03);margin-bottom:6px;">
            <strong>${escapeHtml(m.user || 'Anonymous')}</strong> <span style="color:#666;font-size:0.85rem;margin-left:6px;">${new Date(m.ts).toLocaleString()}</span>
            <div style="margin-top:6px;">${escapeHtml(m.msg)}</div>
        </div>
        `;
    }).join('');

    // Input & post controls
    html += `
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px;">
            <input id="chat-input-${apartmentId}" type="text" placeholder="Message to VT students looking for roommates" style="flex:1;padding:10px;border-radius:8px;border:1px solid #e1e5e9;">
            <button class="btn btn-primary" onclick="postApartmentChat(${apartmentId})">Post</button>
        </div>
    `;

    container.innerHTML = html;

    // Attach click handler for demo message(s) to open profile modal (use persisted demo data)
    const demoEls = container.querySelectorAll('.fake-user-msg[data-demo]');
    if (demoEls && demoEls.length > 0) {
        demoEls.forEach(el => {
            el.addEventListener('click', () => {
                const msgs = getApartmentChat(apartmentId) || [];
                const demo = msgs.find(m => m.isDemo && m.user === 'VT Student');
                const fakeProfile = {
                    id: 'fake-1',
                    name: 'VT Student',
                    bio: demo ? demo.msg : 'Hi, I am looking for a roommate, someone match with me!',
                    profilePic: null,
                    budget: '800-1200',
                    roommates: '1-roommate',
                    bedtime: demo && demo.roommateSurvey ? demo.roommateSurvey.bedtime : 'normal',
                    cleanliness: demo && demo.roommateSurvey ? demo.roommateSurvey.cleanliness : 'clean',
                    studyQuiet: demo && demo.roommateSurvey ? Number(demo.roommateSurvey['study-quiet']) : 4,
                    socialHome: demo && demo.roommateSurvey ? demo.roommateSurvey['social-home'] : 'moderate',
                    roommateSurvey: demo && demo.roommateSurvey ? demo.roommateSurvey : null
                };
                showProfileModal(fakeProfile);
            });
        });
    }
}

// AI evaluation feature removed

function showProfileModal(profile) {
    // Remove existing modal
    const existing = document.getElementById('profile-modal');
    if (existing) existing.remove();

    // remember last shown profile so it can be refreshed if global data changes
    try { window.__lastShownProfile = profile; } catch (e) {}

    const modal = document.createElement('div');
    modal.id = 'profile-modal';
    modal.style.position = 'fixed';
    modal.style.left = '0';
    modal.style.top = '0';
    modal.style.right = '0';
    modal.style.bottom = '0';
    modal.style.background = 'rgba(0,0,0,0.4)';
    modal.style.display = 'flex';
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.zIndex = 9999;

    const box = document.createElement('div');
    box.style.background = '#fff';
    box.style.borderRadius = '8px';
    box.style.padding = '18px';
    box.style.width = '420px';
    box.style.maxHeight = '80vh';
    box.style.overflow = 'auto';

    const pic = profile.profilePic ? `<img src="${profile.profilePic}" alt="pic" style="width:80px;height:80px;border-radius:40px;object-fit:cover;">` : `<div style="width:80px;height:80px;border-radius:40px;background:#eee;display:flex;align-items:center;justify-content:center;color:#666;">No Pic</div>`;
    box.innerHTML = `
        <div style="display:flex;gap:12px;align-items:center;">
            ${pic}
            <div>
                <h3 style="margin:0">${escapeHtml(profile.name)}</h3>
                <div style="color:#666">${escapeHtml(profile.bio || '')}</div>
            </div>
        </div>
        <hr style="margin:12px 0">
        <div id="profile-compatibility" style="margin-top:8px"></div>
        <div id="profile-roommate-comparison" style="margin-top:12px"></div>
        <div style="margin-top:12px;display:flex;gap:8px;justify-content:flex-end;">
            <button class="btn btn-outline" id="close-profile">Close</button>
        </div>
    `;

    modal.appendChild(box);
    document.body.appendChild(modal);

    document.getElementById('close-profile').addEventListener('click', () => modal.remove());

    // If we have a real user profile, compute a simple compatibility between them and this fake profile
    if (Object.keys(userProfile).length > 0) {
        // Use the fuller roommate compatibility calculation and provide reasons
        const details = computeRoommateMatchDetails(userProfile, profile);
        const display = document.getElementById('profile-compatibility');
        if (display) {
            display.innerHTML = `<strong>Estimated roommate compatibility:</strong> ${details.pct}%`;
            if (details.reasons && details.reasons.length) {
                display.innerHTML += `<div style="margin-top:8px;"><strong>Reasons:</strong><ul>${details.reasons.map(r => `<li>${r}</li>`).join('')}</ul></div>`;
            }
        }
        // Also render a side-by-side roommate survey comparison
        const cmp = document.getElementById('profile-roommate-comparison');
        if (cmp) {
            cmp.innerHTML = renderRoommateSurveyComparison(userProfile, profile);
        }
    }
}

// Refresh the open profile modal (if any) using the latest global roommate data
function refreshProfileModalIfOpen() {
    const modal = document.getElementById('profile-modal');
    if (!modal) return;
    const last = window.__lastShownProfile;
    if (!last) return;
    // recompute details and update the compatibility and comparison sections
    if (Object.keys(userProfile).length === 0) return;
    const details = computeRoommateMatchDetails(userProfile, last);
    const display = document.getElementById('profile-compatibility');
    if (display) {
        display.innerHTML = `<strong>Estimated roommate compatibility:</strong> ${details.pct}%`;
        if (details.reasons && details.reasons.length) {
            display.innerHTML += `<div style="margin-top:8px;"><strong>Reasons:</strong><ul>${details.reasons.map(r => `<li>${r}</li>`).join('')}</ul></div>`;
        }
    }
    const cmp = document.getElementById('profile-roommate-comparison');
    if (cmp) {
        cmp.innerHTML = renderRoommateSurveyComparison(userProfile, last);
    }
}

// Render side-by-side roommate survey answers table comparing current user and target profile
function renderRoommateSurveyComparison(userA, userB) {
    // Fields to compare (key, label, optional formatter)
    const fields = [
        { k: 'bedtime', label: 'Bedtime', fmt: getBedtimeDisplay },
        { k: 'guests', label: 'Guests Frequency', fmt: v => (v || '—') },
        { k: 'cleanliness', label: 'Cleanliness', fmt: getCleanlinessDisplay },
        { k: 'study-quiet', label: 'Quiet Study Importance', fmt: getStudyDisplay },
        { k: 'social-home', label: 'Social at Home', fmt: getSocialDisplay },
        { k: 'smoking', label: 'Smoking', fmt: v => (v || '—') },
        { k: 'cooking', label: 'Cooking', fmt: getCookingDisplay },
        { k: 'shared-meals', label: 'Shared Meals', fmt: v => (v || '—') },
        { k: 'relationship', label: 'Relationship', fmt: v => (v || '—') },
        { k: 'goals-similarity', label: 'Goals Similarity', fmt: v => (v || '—') }
    ];

    const a = userA || {};
    const b = userB || {};

    let html = `<div style="border-top:1px solid #eee;padding-top:10px;"><strong>Roommate Survey Comparison</strong>
        <table style="width:100%;margin-top:8px;border-collapse:collapse;font-size:13px;">
            <thead>
                <tr style="text-align:left;color:#444;"><th style="width:40%;padding:6px 8px;"></th><th style="width:30%;padding:6px 8px;">You</th><th style="width:30%;padding:6px 8px;">Their answer</th></tr>
            </thead>
            <tbody>`;

    fields.forEach(f => {
        // prefer explicit values on the user object, then nested roommateSurvey, then global roommateSurveyResponses
        const getVal = (obj, key) => {
            if (!obj) return undefined;
            if (obj[key] !== undefined && obj[key] !== null) return obj[key];
            if (obj.roommateSurvey && obj.roommateSurvey[key] !== undefined && obj.roommateSurvey[key] !== null) return obj.roommateSurvey[key];
            return undefined;
        };
        let va = getVal(a, f.k);
        if (va === undefined) va = (roommateSurveyResponses && roommateSurveyResponses[f.k] !== undefined ? roommateSurveyResponses[f.k] : '—');
        let vb = getVal(b, f.k);
        if (vb === undefined) vb = '—';
        const da = (typeof f.fmt === 'function') ? f.fmt(va) : va;
        const db = (typeof f.fmt === 'function') ? f.fmt(vb) : vb;
        html += `<tr style="border-top:1px solid #f1f1f1;"><td style="padding:8px;color:#333;">${f.label}</td><td style="padding:8px;color:#222;">${escapeHtml(String(da))}</td><td style="padding:8px;color:#222;">${escapeHtml(String(db))}</td></tr>`;
    });

    html += `</tbody></table></div>`;
    return html;
}

function computeRoommateMatchDetails(userA, userB) {
    // Symmetric compatibility using both users' importance weights
    const reasons = [];

    // Features we consider and mapping to match functions that return 0..1
    const features = [
        { key: 'bedtime', match: (a,b) => calculateBedtimeCompatibility(a,b,1) },
        { key: 'cleanliness', match: (a,b) => calculateCleanlinessCompatibility(a,b,1) },
        { key: 'study-quiet', match: (a,b) => calculateStudyCompatibility(Number(a||3), Number(b||3), 1) },
        { key: 'social-home', match: (a,b) => calculateSocialCompatibility(a,b,1) },
        { key: 'smoking', match: (a,b) => calculateSmokingCompatibility(a,b,1) },
        { key: 'cooking', match: (a,b) => calculateCookingCompatibility(a,b,1) },
        { key: 'relationship', match: (a,b) => calculateRelationshipCompatibility(a,b,1) },
        { key: 'shared-meals', match: (a,b) => {
            // shared-meals is treated as numeric preference (1..5)
            const va = Number(a||3); const vb = Number(b||3);
            const diff = Math.abs(va - vb);
            return Math.max(0, (5 - diff) / 5);
        } },
        { key: 'goals-similarity', match: (a,b) => {
            const va = Number(a||3); const vb = Number(b||3);
            const diff = Math.abs(va - vb);
            return Math.max(0, (5 - diff) / 5);
        } },
        { key: 'guests', match: (a,b) => (a === b ? 1 : 0.6) }
    ];

    // Helper to derive normalized weight map for a user
    function deriveWeightsFor(userObj, preferSurveyIfPresent = true) {
        const keys = features.map(f => f.key);
        const weights = {};

        // If userObj has a roommateSurvey object, prefer that
        const survey = (userObj && userObj.roommateSurvey) ? userObj.roommateSurvey : null;

        if (preferSurveyIfPresent && survey && Object.keys(survey).length > 0) {
            keys.forEach(k => {
                const v = survey[k];
                if (v !== undefined && v !== null && !isNaN(Number(v))) {
                    weights[k] = Number(v);
                } else if (v) {
                    weights[k] = 3; // categorical baseline
                } else {
                    weights[k] = 2; // missing -> low baseline
                }
            });
        } else {
            // fallback: if this is the current user and we have global roommateSurveyResponses or preference percentages
            if (userObj === userProfile && !preferSurveyIfPresent) {
                // should not happen; keep default
            }

            // If this user is the current user, try global saved survey first unless override is set
            if (userObj === userProfile) {
                if (!roommatePreferencesOverrideSurvey && roommateSurveyResponses && Object.keys(roommateSurveyResponses).length > 0) {
                    keys.forEach(k => {
                        const v = roommateSurveyResponses[k];
                        weights[k] = (v !== undefined && v !== null && !isNaN(Number(v))) ? Number(v) : (v ? 3 : 2);
                    });
                } else {
                    // use roommatePreferencePercentages
                    keys.forEach(k => weights[k] = Math.max(0.01, Number(roommatePreferencePercentages[k] || 1)) );
                }
            } else {
                // For other users without explicit survey, assume neutral uniform weights
                keys.forEach(k => weights[k] = 1);
            }
        }

        // Normalize to sum=1
        const sum = Object.values(weights).reduce((s,x) => s + (Number(x) || 0), 0) || 1;
        keys.forEach(k => weights[k] = (Number(weights[k]) || 0) / sum);
        return weights;
    }

    const wA = deriveWeightsFor(userA, true);
    const wB = deriveWeightsFor(userB, true);

    // Aggregate symmetric weighted match
    let totalScore = 0;
    let totalWeight = 0;

    features.forEach(f => {
        const k = f.key;
        // values to compare: prefer explicit survey fields on user objects, else fallback to profile properties
        const aVal = (userA && userA.roommateSurvey && userA.roommateSurvey[k] !== undefined) ? userA.roommateSurvey[k] : (userA ? (userA[k] !== undefined ? userA[k] : null) : null);
        const bVal = (userB && userB.roommateSurvey && userB.roommateSurvey[k] !== undefined) ? userB.roommateSurvey[k] : (userB ? (userB[k] !== undefined ? userB[k] : null) : null);

        // compute and sanitize
        let match = f.match(aVal, bVal);
        match = typeof match === 'number' && isFinite(match) ? match : 0;
        match = Math.max(0, Math.min(1, match));
        let combinedWeight = ((Number(wA[k]) || 0) + (Number(wB[k]) || 0)) / 2;
        combinedWeight = typeof combinedWeight === 'number' && isFinite(combinedWeight) ? combinedWeight : 0;
        if (combinedWeight > 0) {
            totalScore += match * combinedWeight;
            totalWeight += combinedWeight;
        }
        if (match >= 0.7) {
            reasons.push(`Good match on ${k.replace(/-/g,' ')}`);
        }
    });

    const pct = totalWeight > 0 ? Math.round((totalScore / totalWeight) * 100) : 0;
    return { pct, reasons };
}

function computeSimpleCompatibility(a, b) {
    // crude heuristic: budget overlap + cleanliness + bedtime + shared preferences
    let score = 0;
    let total = 0;
    // budget
    total += 1; if (isBudgetCompatible(a.budget, b.budget)) score += 1;
    // bedtime
    total += 1; if (a.bedtime && b.bedtime && a.bedtime === b.bedtime) score += 1;
    // cleanliness
    total += 1; if (a.cleanliness && b.cleanliness && a.cleanliness === b.cleanliness) score += 1;
    // social
    total += 1; if (a.socialHome && b.socialHome && a.socialHome === b.socialHome) score += 1;
    // studyQuiet (numeric)
    total += 1; if (Math.abs((a.studyQuiet||3) - (b.studyQuiet||3)) <= 1) score += 1;
    const pct = total === 0 ? 0 : Math.round((score / total) * 100);
    return pct;
}

function postApartmentChat(apartmentId) {
    const input = document.getElementById(`chat-input-${apartmentId}`);
    if (!input || !input.value.trim()) return;
    const messages = getApartmentChat(apartmentId);
    const user = (userProfile && userProfile.name) ? userProfile.name : 'Anonymous';
    const entry = { user, msg: input.value.trim(), ts: Date.now() };
    messages.push(entry);
    saveApartmentChat(apartmentId, messages);
    input.value = '';
    renderApartmentChat(apartmentId);
}

function openApartmentGroup(apartmentId) {
    // For now simply scroll the chat into view
    const el = document.getElementById(`chat-${apartmentId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Display roommate results
function displayRoommateResults(matches) {
    roommateResultsContent.innerHTML = '';
    
    if (matches.length === 0) {
        roommateResultsContent.innerHTML = `
            <div class="no-results">
                <i class="fas fa-users"></i>
                <p>No roommate matches found. Please try adjusting your preferences.</p>
            </div>
        `;
        return;
    }
    
    matches.forEach((profile, index) => {
        const profileCard = document.createElement('div');
        profileCard.className = 'apartment-card roommate-card';
        
        const compatibilityColor = getCompatibilityColor(profile.compatibilityScore);
        
        profileCard.innerHTML = `
            <div class="apartment-header">
                <div>
                    <div class="apartment-name">${profile.name}</div>
                    <div class="apartment-location">
                        <i class="fas fa-user"></i>
                        ${profile.age} years old • ${getOccupationDisplay(profile.occupation)}
                    </div>
                </div>
                <div class="compatibility-score" style="background: ${compatibilityColor}">
                    ${profile.compatibilityScore}%
                </div>
            </div>
            
            <div class="apartment-details">
                <div class="detail-item">
                    <i class="fas fa-dollar-sign"></i>
                    <span>Budget: ${getBudgetDisplay(profile.budget)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-bed"></i>
                    <span>Bedtime: ${getBedtimeDisplay(profile.bedtime)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-broom"></i>
                    <span>Cleanliness: ${getCleanlinessDisplay(profile.cleanliness)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-book"></i>
                    <span>Study Environment: ${getStudyDisplay(profile.studyQuiet)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-users"></i>
                    <span>Social Level: ${getSocialDisplay(profile.socialHome)}</span>
                </div>
                <div class="detail-item">
                    <i class="fas fa-utensils"></i>
                    <span>Cooking: ${getCookingDisplay(profile.cooking)}</span>
                </div>
            </div>
            
            <div class="apartment-description">
                ${profile.bio}
            </div>
            
            <div class="match-reasons">
                <h4>Why this person is compatible:</h4>
                <ul>
                    ${profile.reasons.map(reason => `<li>${reason}</li>`).join('')}
                </ul>
            </div>
            
            <div class="roommate-actions">
                <button class="btn btn-secondary" onclick="contactRoommate(${profile.id})">
                    <i class="fas fa-envelope"></i>
                    Contact
                </button>
                <button class="btn btn-outline" onclick="saveRoommate(${profile.id})">
                    <i class="fas fa-heart"></i>
                    Save Profile
                </button>
            </div>
        `;
        
        roommateResultsContent.appendChild(profileCard);
    });
}

// Helper functions for roommate display
function getOccupationDisplay(occupation) {
    const occupationMap = {
        'student': 'Student',
        'graduate-student': 'Graduate Student',
        'professional': 'Professional',
        'faculty': 'Faculty/Staff',
        'researcher': 'Researcher',
        'other': 'Other'
    };
    return occupationMap[occupation] || occupation;
}

function getBudgetDisplay(budget) {
    const budgetMap = {
        '500-800': '$500-$800',
        '800-1200': '$800-$1,200',
        '1200-1500': '$1,200-$1,500',
        '1500-2000': '$1,500-$2,000',
        '2000+': '$2,000+'
    };
    return budgetMap[budget] || budget;
}

function getBedtimeDisplay(bedtime) {
    const bedtimeMap = {
        'early': 'Early (9-10 PM)',
        'normal': 'Normal (10-11 PM)',
        'late': 'Late (11 PM-12 AM)',
        'very-late': 'Very Late (12 AM+)'
    };
    return bedtimeMap[bedtime] || bedtime;
}

function getCleanlinessDisplay(cleanliness) {
    const cleanlinessMap = {
        'very-clean': 'Very Clean',
        'clean': 'Clean',
        'moderate': 'Moderate',
        'messy': 'Messy'
    };
    return cleanlinessMap[cleanliness] || cleanliness;
}

function getStudyDisplay(studyQuiet) {
    const studyMap = {
        5: 'Very Quiet',
        4: 'Quiet',
        3: 'Moderate',
        2: 'Some Noise OK',
        1: 'Noise Doesn\'t Bother Me'
    };
    return studyMap[studyQuiet] || 'Moderate';
}

function getSocialDisplay(socialHome) {
    const socialMap = {
        'very-social': 'Very Social',
        'social': 'Social',
        'moderate': 'Moderate',
        'private': 'Private'
    };
    return socialMap[socialHome] || socialHome;
}

function getCookingDisplay(cooking) {
    const cookingMap = {
        'daily': 'Daily',
        'often': 'Often (4-5 times/week)',
        'sometimes': 'Sometimes (2-3 times/week)',
        'rarely': 'Rarely (1-2 times/week)',
        'never': 'Never'
    };
    return cookingMap[cooking] || cooking;
}

// Roommate action functions
function contactRoommate(profileId) {
    showNotification('Contact feature coming soon!', 'info');
}

function saveRoommate(profileId) {
    showNotification('Profile saved to favorites!', 'success');
}

// Helper functions for display
function getCompatibilityColor(score) {
    if (score >= 80) return 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
    if (score >= 60) return 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)';
    return 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)';
}

function getRatingStars(rating) {
    const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));
    return stars;
}

// Render a noise indicator: speaker icon with 0-4 vertical bars to represent loudness
function renderNoiseIndicator(noiseLevel) {
    // Expect noiseLevel in 1..5 (1 quiet, 5 loud). We'll map to 0..4 bars (0 = very quiet)
    const level = Math.max(1, Math.min(5, Number(noiseLevel) || 1));
    const bars = Math.max(0, level - 1); // 0..4
    let barsHtml = '';
    for (let i = 0; i < 4; i++) {
        // fill bars up to `bars`
        const filled = i < bars;
        barsHtml += `<span class="noise-bar ${filled ? 'filled' : ''}" aria-hidden="true"></span>`;
    }
    return `<span class="noise-indicator" aria-label="Noise level ${level}">${barsHtml}</span>`;
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Load saved data on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedProfile = localStorage.getItem('userProfile');
    const savedSurvey = localStorage.getItem('surveyResponses');
    const savedRoommateSurvey = localStorage.getItem('roommateSurveyResponses');
    const savedPreferences = localStorage.getItem('preferenceRankings');
    
    if (savedProfile) {
        userProfile = JSON.parse(savedProfile);
        populateForm(profileForm, userProfile);
    }
    
    if (savedSurvey) {
        surveyResponses = JSON.parse(savedSurvey);
        populateForm(surveyForm, surveyResponses);
        
        // If both profile and survey are complete, show results
        if (Object.keys(userProfile).length > 0 && Object.keys(surveyResponses).length > 0) {
            const matches = calculateCompatibility(userProfile, surveyResponses);
            displayResults(matches);
        }
    }
    
    if (savedRoommateSurvey) {
        roommateSurveyResponses = JSON.parse(savedRoommateSurvey);
        populateForm(roommateSurveyForm, roommateSurveyResponses);
        
        // If both profile and roommate survey are complete, show roommate results
        if (Object.keys(userProfile).length > 0 && Object.keys(roommateSurveyResponses).length > 0) {
            const roommateMatches = calculateRoommateCompatibility(userProfile, roommateSurveyResponses);
            displayRoommateResults(roommateMatches);
        }
    }
    
    if (savedPreferences) {
        preferenceRankings = JSON.parse(savedPreferences);
        populateForm(preferencesForm, preferenceRankings);
    }
});

// Helper function to populate forms with saved data
function populateForm(form, data) {
    Object.keys(data).forEach(key => {
        const element = form.querySelector(`[name="${key}"]`);
        if (element) {
            if (element.type === 'radio') {
                const radio = form.querySelector(`[name="${key}"][value="${data[key]}"]`);
                if (radio) radio.checked = true;
            } else {
                element.value = data[key];
            }
        }
    });
    // If profile contains bio/hobbies/profilePic show preview in profile section
    if (form === profileForm) {
        const previewBox = document.getElementById('profilePreview');
        const previewImg = document.getElementById('profilePicPreview');
        const previewName = document.getElementById('profileNamePreview');
        const previewBio = document.getElementById('profileBioPreview');
        const picData = data.profilePic || localStorage.getItem('profilePicData');
        if (picData && previewImg && previewBox) {
            previewImg.src = picData;
            previewBox.style.display = 'block';
        }
        if (data.name && previewName) previewName.textContent = data.name;
        if (data.bio && previewBio) previewBio.textContent = data.bio;
    }
}

// Preference reorder handlers
function updatePreferenceOrderFromDOM() {
    const items = Array.from(document.querySelectorAll('.ranking-item'));
    preferenceOrder = items.map(it => it.getAttribute('data-feature'));
    const hidden = document.getElementById('preference-order');
    if (hidden) hidden.value = preferenceOrder.join(',');
    // Save
    localStorage.setItem('preferenceOrder', JSON.stringify(preferenceOrder));
}

function installPreferenceButtons() {
    document.querySelectorAll('.ranking-item').forEach(item => {
        const up = item.querySelector('.move-up');
        const down = item.querySelector('.move-down');
        if (up) up.addEventListener('click', () => {
            const prev = item.previousElementSibling;
            if (prev && prev.classList.contains('ranking-item')) {
                item.parentNode.insertBefore(item, prev);
                updatePreferenceOrderFromDOM();
            }
        });
        if (down) down.addEventListener('click', () => {
            const next = item.nextElementSibling;
            if (next && next.classList.contains('ranking-item')) {
                item.parentNode.insertBefore(next, item);
                updatePreferenceOrderFromDOM();
            }
        });
    });
}

// Load saved preference order on init
const savedOrder = localStorage.getItem('preferenceOrder');
if (savedOrder) {
    try { preferenceOrder = JSON.parse(savedOrder); } catch (e) { /* ignore */ }
}

// After DOM content loaded, install handlers
document.addEventListener('DOMContentLoaded', () => {
    // Install preference move handlers
    installPreferenceButtons();
    // If a hidden preference-order input exists, read it first
    const hidden = document.getElementById('preference-order');
    if (hidden && hidden.value) {
        try {
            preferenceOrder = hidden.value.split(',').map(s => s.trim()).filter(Boolean);
        } catch (e) { /* ignore */ }
    }
    updatePreferenceOrderFromDOM();

    // If a profile pic is already stored, show it in preview
    const storedPic = localStorage.getItem('profilePicData');
    if (storedPic) {
        const previewBox = document.getElementById('profilePreview');
        if (previewBox) {
            const previewImg = document.getElementById('profilePicPreview');
            if (previewImg) previewImg.src = storedPic;
            previewBox.style.display = 'block';
        }
    }
    // Load saved percentages if present
    const saved = localStorage.getItem('preferencePercentages');
    if (saved) {
        try { preferencePercentages = JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    // Load override flag
    const savedOverride = localStorage.getItem('preferencesOverrideSurvey');
    if (savedOverride) {
        try { preferencesOverrideSurvey = JSON.parse(savedOverride); } catch (e) { }
    }
    // Load roommate override flag
    const savedRmOverride = localStorage.getItem('roommatePreferencesOverrideSurvey');
    if (savedRmOverride) {
        try { roommatePreferencesOverrideSurvey = JSON.parse(savedRmOverride); } catch (e) { }
    }
    // Load locked states
    const savedLocked = localStorage.getItem('preferenceLocked');
    if (savedLocked) {
        try { preferenceLocked = JSON.parse(savedLocked); } catch (e) { }
    }
    // Load roommate locked states
    const savedRmLocked = localStorage.getItem('roommatePreferenceLocked');
    if (savedRmLocked) {
        try { roommatePreferenceLocked = JSON.parse(savedRmLocked); } catch (e) { }
    }
    // Load roommate percentages if present
    const savedRm = localStorage.getItem('roommatePreferencePercentages');
    if (savedRm) {
        try { roommatePreferencePercentages = JSON.parse(savedRm); } catch (e) { /* ignore */ }
    }
    // Legacy custom preference storage removed earlier; no-op
    // Load saved preference rankings (legacy selects)
    const savedPreferences = localStorage.getItem('preferenceRankings');
    if (savedPreferences) {
        try {
            preferenceRankings = JSON.parse(savedPreferences);
            // If legacy ranking selects existed, keep them but we primarily use percentages now
            populateForm(preferencesForm, preferenceRankings);
        } catch (e) { /* ignore */ }
    }

    // Initialize sliders and pie
    initPreferenceSliders();
    renderPreferencesPie();
    // Initialize roommate sliders and pie
    initRoommatePreferenceSliders();
    renderRoommatePreferencesPie();
});

// Roommate preference slider init
function initRoommatePreferenceSliders() {
    const sliders = document.querySelectorAll('.roommate-pref-range');
    sliders.forEach(slider => {
        const feature = slider.name;
        if (roommatePreferencePercentages[feature] !== undefined) {
            slider.value = roommatePreferencePercentages[feature];
            const num = slider.closest('.ranking-item')?.querySelector('.roommate-pref-number');
            if (num) num.value = Number(roommatePreferencePercentages[feature]).toFixed(1);
        }
        slider.addEventListener('input', (e) => {
            handleRoommateSliderChange(feature, Number(e.target.value));
        });
    });
    const numbers = document.querySelectorAll('.roommate-pref-number');
    numbers.forEach(num => {
        let feature = null;
        const range = num.closest('.ranking-item')?.querySelector('.roommate-pref-range');
        if (range) feature = range.name;
        if (!feature) return;
        num.value = Number(roommatePreferencePercentages[feature] || 0).toFixed(1);
        num.addEventListener('change', (e) => {
            const v = Number(e.target.value);
            if (isNaN(v)) return;
            const clamped = Math.max(0, Math.min(100, v));
            handleRoommateSliderChange(feature, clamped);
            e.target.value = Number(roommatePreferencePercentages[feature]).toFixed(1);
        });
        num.addEventListener('input', (e) => {
            const v = Number(e.target.value);
            if (isNaN(v)) return;
            const clamped = Math.max(0, Math.min(100, v));
            const s = num.closest('.ranking-item')?.querySelector('.roommate-pref-range');
            if (s) s.value = clamped;
        });
    });
}

function handleRoommateSliderChange(feature, newVal) {
    newVal = Math.max(0, Math.min(100, newVal));
    const oldVal = roommatePreferencePercentages[feature] || 0;
    const delta = newVal - oldVal;
    if (roommatePreferenceLocked[feature]) {
        const s = document.querySelector(`input.roommate-pref-range[name="${feature}"]`);
        if (s) s.value = oldVal;
        return;
    }
    roommatePreferencePercentages[feature] = newVal;
    roommatePreferencesOverrideSurvey = true;
    try { localStorage.setItem('roommatePreferencesOverrideSurvey', JSON.stringify(true)); } catch (e) {}

    // Distribute delta among unlocked roommate prefs
    const unlocked = Object.keys(roommatePreferencePercentages).filter(f => f !== feature && !roommatePreferenceLocked[f]);
    if (unlocked.length === 0) {
        roommatePreferencePercentages[feature] = oldVal;
    } else {
        const sumUnlocked = unlocked.reduce((s,f) => s + roommatePreferencePercentages[f], 0);
        if (delta > 0) {
            if (sumUnlocked === 0) {
                const each = (100 - newVal) / unlocked.length;
                unlocked.forEach(f => roommatePreferencePercentages[f] = each);
            } else {
                unlocked.forEach(f => {
                    const share = roommatePreferencePercentages[f] / sumUnlocked;
                    roommatePreferencePercentages[f] = Math.max(0, roommatePreferencePercentages[f] - share * delta);
                });
            }
        } else if (delta < 0) {
            const freed = -delta;
            const addSum = unlocked.reduce((s,f) => s + roommatePreferencePercentages[f], 0);
            if (addSum === 0) {
                const each = freed / unlocked.length;
                unlocked.forEach(f => roommatePreferencePercentages[f] = roommatePreferencePercentages[f] + each);
            } else {
                unlocked.forEach(f => {
                    const share = roommatePreferencePercentages[f] / addSum;
                    roommatePreferencePercentages[f] = roommatePreferencePercentages[f] + freed * share;
                });
            }
        }
    }

    // Normalize and persist
    normalizeRoommatePreferencePercentages();
    Object.keys(roommatePreferencePercentages).forEach(f => {
        const s = document.querySelector(`input.roommate-pref-range[name="${f}"]`);
        if (s) s.value = roommatePreferencePercentages[f];
        const numEl = (s && s.closest('.ranking-item')?.querySelector('.roommate-pref-number')) || null;
        if (numEl) numEl.value = Number(roommatePreferencePercentages[f]).toFixed(1);
    });
    renderRoommatePreferencesPie();
    try { localStorage.setItem('roommatePreferencePercentages', JSON.stringify(roommatePreferencePercentages)); } catch (e) {}
    // trigger recalculation of roommate matches if visible
    if (document.getElementById('roommate-survey') && document.getElementById('roommate-survey').classList.contains('active')) {
        const matches = calculateRoommateCompatibility(userProfile, roommateSurveyResponses);
        displayRoommateResults(matches);
    }
    // refresh profile modal if open so compatibility updates live
    setTimeout(() => refreshProfileModalIfOpen(), 50);
}

function normalizeRoommatePreferencePercentages() {
    const keys = Object.keys(roommatePreferencePercentages);
    const lockedKeys = keys.filter(k => roommatePreferenceLocked[k]);
    const unlockedKeys = keys.filter(k => !roommatePreferenceLocked[k]);
    const lockedTotal = lockedKeys.reduce((s,k) => s + (Number(roommatePreferencePercentages[k]) || 0), 0);
    let unlockedTotal = unlockedKeys.reduce((s,k) => s + (Number(roommatePreferencePercentages[k]) || 0), 0);
    const remaining = Math.max(0, 100 - lockedTotal);
    if (unlockedKeys.length === 0) {
        const factor = lockedTotal > 0 ? 100 / lockedTotal : 0;
        lockedKeys.forEach(k => roommatePreferencePercentages[k] = Number((roommatePreferencePercentages[k] * factor).toFixed(2)));
    } else {
        if (unlockedTotal === 0) {
            const each = remaining / unlockedKeys.length;
            unlockedKeys.forEach(k => roommatePreferencePercentages[k] = Number(each.toFixed(2)));
        } else {
            const scale = remaining / unlockedTotal;
            unlockedKeys.forEach(k => roommatePreferencePercentages[k] = Number((roommatePreferencePercentages[k] * scale).toFixed(2)));
        }
    }
    let totalAfter = keys.reduce((s,k) => s + (Number(roommatePreferencePercentages[k]) || 0), 0);
    const diff = Math.round((100 - totalAfter) * 100) / 100;
    if (Math.abs(diff) >= 0.01) {
        const targetKeys = unlockedKeys.length ? unlockedKeys : lockedKeys;
        if (targetKeys.length) roommatePreferencePercentages[targetKeys[0]] = Number((roommatePreferencePercentages[targetKeys[0]] + diff).toFixed(2));
    }
    try { localStorage.setItem('roommatePreferencePercentages', JSON.stringify(roommatePreferencePercentages)); } catch (e) {}
}

function renderRoommatePreferencesPie() {
    const pieEl = document.getElementById('roommate-preferences-pie');
    if (!pieEl) return;
    const keys = Object.keys(roommatePreferencePercentages);
    const colors = ['#66a3ff','#66cc99','#ffb366','#ff9966','#cc99ff','#ffcc66','#99ccff','#ff8fa3','#8fd3ff','#c2f0c2'];
    let start = 0;
    const stops = keys.map((k,i) => {
        const val = Number(roommatePreferencePercentages[k]) || 0;
        const end = start + val;
        const color = colors[i % colors.length];
        const seg = `${color} ${start}% ${end}%`;
        start = end;
        return seg;
    });
    pieEl.style.background = `conic-gradient(${stops.join(',')})`;
    let labels = document.getElementById('roommate-preferences-pie-labels');
    if (!labels) {
        labels = document.createElement('div');
        labels.id = 'roommate-preferences-pie-labels';
        labels.style.marginTop = '8px';
        labels.style.fontSize = '13px';
        pieEl.parentElement.appendChild(labels);
    }
    labels.innerHTML = '';
    keys.forEach((k,i) => {
        const color = colors[i % colors.length];
        const displayName = prettifyFeatureName(k);
        const pct = Number(roommatePreferencePercentages[k]).toFixed(1);
        const item = document.createElement('div');
        item.style.display = 'flex'; item.style.alignItems = 'center'; item.style.gap = '8px';
        item.innerHTML = `<span style="width:12px;height:12px;background:${color};display:inline-block;border-radius:2px"></span><strong>${displayName}:</strong> ${pct}%`;
        labels.appendChild(item);
    });
}

// custom preferences feature removed; legacy entries will be cleaned on startup

function initPreferenceSliders() {
    const sliders = document.querySelectorAll('.pref-range');
    sliders.forEach(slider => {
        const feature = slider.name;
        if (preferencePercentages[feature] !== undefined) {
            slider.value = preferencePercentages[feature];
            const num = slider.closest('.ranking-item')?.querySelector('.pref-number');
            if (num) num.value = Number(preferencePercentages[feature]).toFixed(1);
        }
        slider.addEventListener('input', (e) => {
            handleSliderChange(feature, Number(e.target.value));
        });
    });
    // wire numeric inputs (typed percentages)
    const numbers = document.querySelectorAll('.pref-number');
    numbers.forEach(num => {
        // try to get feature name from nearby range or parent ranking-item
        let feature = null;
        const range = num.closest('.ranking-item')?.querySelector('.pref-range');
        if (range) feature = range.name;
        if (!feature && num.previousElementSibling && num.previousElementSibling.name) feature = num.previousElementSibling.name;
        if (!feature) return;
        // set current value
        num.value = Number(preferencePercentages[feature] || 0).toFixed(1);
        num.addEventListener('change', (e) => {
            const v = Number(e.target.value);
            if (isNaN(v)) return;
            // clamp
            const clamped = Math.max(0, Math.min(100, v));
            handleSliderChange(feature, clamped);
            // reflect possibly adjusted value back to input
            e.target.value = Number(preferencePercentages[feature]).toFixed(1);
        });
        num.addEventListener('input', (e) => {
            // live-update the displayed slider thumb while typing
            const v = Number(e.target.value);
            if (isNaN(v)) return;
            const clamped = Math.max(0, Math.min(100, v));
            const s = num.closest('.ranking-item')?.querySelector('.pref-range');
            if (s) s.value = clamped;
        });
    });
    // wire lock buttons
    const locks = document.querySelectorAll('.lock-btn');
    locks.forEach(btn => {
        const f = btn.getAttribute('data-feature');
        // reflect current state
        if (preferenceLocked[f]) btn.textContent = '🔒'; else btn.textContent = '🔓';
        btn.addEventListener('click', () => {
            const f2 = btn.getAttribute('data-feature');
            preferenceLocked[f2] = !preferenceLocked[f2];
            btn.textContent = preferenceLocked[f2] ? '🔒' : '🔓';
            localStorage.setItem('preferenceLocked', JSON.stringify(preferenceLocked));
        });
    });
    // add-custom-pref removed
    // wire reset button
    const resetBtn = document.getElementById('reset-preferences');
    if (resetBtn) resetBtn.addEventListener('click', () => {
        // Reset preferences to survey-derived weights if a survey exists; otherwise equal distribution
        const keys = Object.keys(preferencePercentages);
        if (surveyResponses && Object.keys(surveyResponses).length > 0) {
            const raw = keys.map(k => mapSurveyValueToRaw(k, surveyResponses[k] ? surveyResponses[k] : null));
            const s = raw.reduce((a,b) => a + b, 0) || 1;
            keys.forEach((k, i) => preferencePercentages[k] = Number(((raw[i] / s) * 100).toFixed(2)));
        } else {
            // fall back to equal distribution respecting locked values
            const unlocked = keys.filter(k => !preferenceLocked[k]);
            const lockedTotal = keys.filter(k => preferenceLocked[k]).reduce((s,k) => s + (Number(preferencePercentages[k])||0), 0);
            const remaining = Math.max(0, 100 - lockedTotal);
            const each = unlocked.length ? remaining / unlocked.length : 0;
            unlocked.forEach(k => preferencePercentages[k] = Number(each.toFixed(2)));
        }
        // custom preferences removed earlier; reset focuses on canonical keys only

        normalizePreferencePercentages();
        // update UI
        Object.keys(preferencePercentages).forEach(f => {
            const s = document.querySelector(`input.pref-range[name="${f}"]`);
            if (s) s.value = preferencePercentages[f];
            const num = document.querySelector(`.ranking-item[data-feature="${f}"] .pref-number`);
            if (num) num.value = Number(preferencePercentages[f]).toFixed(1);
            const numEl = (s && s.closest('.ranking-item')?.querySelector('.pref-number')) || null;
            if (numEl) numEl.value = Number(preferencePercentages[f]).toFixed(1);
        });
        renderPreferencesPie();
        localStorage.setItem('preferencePercentages', JSON.stringify(preferencePercentages));
        // Clear manual override so survey (if present) becomes authoritative
        preferencesOverrideSurvey = false;
        try { localStorage.removeItem('preferencesOverrideSurvey'); } catch (e) {}
        // Recalculate using survey weights (or fallback)
        const matches = calculateCompatibility(userProfile, surveyResponses || {});
        displayResults(matches);
    });
}

function handleSliderChange(feature, newVal) {
    // Clamp
    newVal = Math.max(0, Math.min(100, newVal));
    const oldVal = preferencePercentages[feature] || 0;
    const delta = newVal - oldVal;
    // If feature is locked, revert slider to old value
    if (preferenceLocked[feature]) {
        const s = document.querySelector(`input.pref-range[name="${feature}"]`);
        if (s) s.value = oldVal;
        return;
    }

    // Update this feature first
    preferencePercentages[feature] = newVal;

    // Mark that user has manually adjusted preferences; persist override flag
    preferencesOverrideSurvey = true;
    try { localStorage.setItem('preferencesOverrideSurvey', JSON.stringify(true)); } catch (e) {}

    // If the new value is 100, set others to 0 except locked ones, but if locked others exist, distribute to unlocked
    if (newVal === 100) {
        Object.keys(preferencePercentages).forEach(f => {
            if (f !== feature && !preferenceLocked[f]) preferencePercentages[f] = 0;
        });
    } else {
        // Distribute delta among unlocked OTHER preferences proportionally
        const unlocked = Object.keys(preferencePercentages).filter(f => f !== feature && !preferenceLocked[f]);
        if (unlocked.length === 0) {
            // no unlocked to adjust; clamp this feature back to oldVal
            preferencePercentages[feature] = oldVal;
        } else {
            const sumUnlocked = unlocked.reduce((s, f) => s + preferencePercentages[f], 0);
            if (delta > 0) {
                // need to remove total of delta from unlocked features proportionally
                if (sumUnlocked === 0) {
                    // all others zero, if user increases this one, reduce it back or set others uniformly
                    const each = (100 - newVal) / unlocked.length;
                    unlocked.forEach(f => preferencePercentages[f] = each);
                } else {
                    unlocked.forEach(f => {
                        const share = preferencePercentages[f] / sumUnlocked;
                        preferencePercentages[f] = Math.max(0, preferencePercentages[f] - share * delta);
                    });
                }
            } else if (delta < 0) {
                // freed up percentage; distribute it proportionally to unlocked features based on current sizes
                const freed = -delta;
                const addSum = unlocked.reduce((s, f) => s + preferencePercentages[f], 0);
                if (addSum === 0) {
                    // spread evenly
                    const each = freed / unlocked.length;
                    unlocked.forEach(f => preferencePercentages[f] = preferencePercentages[f] + each);
                } else {
                    unlocked.forEach(f => {
                        const share = preferencePercentages[f] / addSum;
                        preferencePercentages[f] = preferencePercentages[f] + freed * share;
                    });
                }
            }
        }
    }

    // Special: if feature was lowered from exactly 100 to a lower value, distribute the freed percentage evenly to all other UNlocked preferences
    if (oldVal === 100 && newVal < 100) {
        const freed = 100 - newVal;
        const others = Object.keys(preferencePercentages).filter(f => f !== feature && !preferenceLocked[f]);
        if (others.length > 0) {
            const each = freed / others.length;
            others.forEach(f => preferencePercentages[f] = (preferencePercentages[f] || 0) + each);
        }
    }

    normalizePreferencePercentages();
    // Update UI sliders/labels
    Object.keys(preferencePercentages).forEach(f => {
        const s = document.querySelector(`input.pref-range[name="${f}"]`);
        if (s) s.value = preferencePercentages[f];
    const numEl = (s && s.closest('.ranking-item')?.querySelector('.pref-number')) || null;
    if (numEl) numEl.value = Number(preferencePercentages[f]).toFixed(1);
    });
    renderPreferencesPie();
    // Persist immediately
    localStorage.setItem('preferencePercentages', JSON.stringify(preferencePercentages));
    // If reorder logic exists, update stored order from DOM
    if (typeof updatePreferenceOrderFromDOM === 'function') {
        try { updatePreferenceOrderFromDOM(); } catch (e) { /* ignore */ }
    }
    // Recalculate results immediately so user sees effect of changing percentages
    recalculateAndRenderResults();
}

function recalculateAndRenderResults() {
    // Only recalc if we have a user profile and either a survey or at least percentage preferences
    if (Object.keys(userProfile).length === 0) return;
    // If the user has adjusted sliders and chosen to override the survey, use preferencePercentages
    const forcePrefs = preferencesOverrideSurvey === true;
    const matches = calculateCompatibility(userProfile, {}, { forcePreferences: forcePrefs });
    displayResults(matches);
}

function normalizePreferencePercentages() {
    // Respect locked preferences: locked values remain fixed; unlocked values are scaled to fill the remaining percentage to 100
    const keys = Object.keys(preferencePercentages);
    const lockedKeys = keys.filter(k => preferenceLocked[k]);
    const unlockedKeys = keys.filter(k => !preferenceLocked[k]);

    const lockedTotal = lockedKeys.reduce((s, k) => s + (Number(preferencePercentages[k]) || 0), 0);
    let unlockedTotal = unlockedKeys.reduce((s, k) => s + (Number(preferencePercentages[k]) || 0), 0);

    const remaining = Math.max(0, 100 - lockedTotal);

    if (unlockedKeys.length === 0) {
        // nothing to distribute; if lockedTotal isn't 100, scale locked values proportionally
        const factor = lockedTotal > 0 ? 100 / lockedTotal : 0;
        lockedKeys.forEach(k => preferencePercentages[k] = Number((preferencePercentages[k] * factor).toFixed(2)));
    } else {
        if (unlockedTotal === 0) {
            // Distribute remaining evenly among unlocked
            const each = remaining / unlockedKeys.length;
            unlockedKeys.forEach(k => preferencePercentages[k] = Number(each.toFixed(2)));
        } else {
            // Scale unlocked proportionally to fill remaining
            const scale = remaining / unlockedTotal;
            unlockedKeys.forEach(k => preferencePercentages[k] = Number((preferencePercentages[k] * scale).toFixed(2)));
        }
    }

    // If rounding left total != 100, adjust smallest unlocked or locked accordingly
    let totalAfter = keys.reduce((s, k) => s + (Number(preferencePercentages[k]) || 0), 0);
    const diff = Math.round((100 - totalAfter) * 100) / 100;
    if (Math.abs(diff) >= 0.01) {
        // find an unlocked key to adjust, else locked
        const targetKeys = unlockedKeys.length ? unlockedKeys : lockedKeys;
        if (targetKeys.length) {
            preferencePercentages[targetKeys[0]] = Number((preferencePercentages[targetKeys[0]] + diff).toFixed(2));
        }
    }

    // Persist
    localStorage.setItem('preferencePercentages', JSON.stringify(preferencePercentages));
}

function renderPreferencesPie() {
    // Render apartment preferences pie (from preferencePercentages)
    const renderPieFor = (containerId, dataMap) => {
        const pieEl = document.getElementById(containerId);
        if (!pieEl) return;
        const keys = Object.keys(dataMap);
        const colors = ['#EA7B0A','#660000','#ffb380','#ffddcc','#f5a623','#cc5a00','#ff8f66','#8a2b1a'];
        let start = 0;
        const stops = keys.map((k, i) => {
            const val = Number(dataMap[k]) || 0;
            const end = start + val;
            const color = colors[i % colors.length];
            const seg = `${color} ${start}% ${end}%`;
            start = end;
            return seg;
        });
        pieEl.style.background = `conic-gradient(${stops.join(',')})`;

        // attach/update labels below the pie
        let labels = document.getElementById(containerId + '-labels');
        if (!labels) {
            labels = document.createElement('div');
            labels.id = containerId + '-labels';
            labels.style.marginTop = '8px';
            labels.style.fontSize = '13px';
            pieEl.parentElement.appendChild(labels);
        }
        labels.innerHTML = '';
        keys.forEach((k, i) => {
            const color = colors[i % colors.length];
        const displayName = prettifyFeatureName(k);
            const pct = Number(dataMap[k]).toFixed(1);
            const item = document.createElement('div');
            item.style.display = 'flex';
            item.style.alignItems = 'center';
            item.style.gap = '8px';
            item.innerHTML = `<span style="width:12px;height:12px;background:${color};display:inline-block;border-radius:2px"></span><strong>${displayName}:</strong> ${pct}%`;
            labels.appendChild(item);
        });
    };

    // Apartment pie: reflect the survey choices when available (preferences tab shows a reflection of the survey)
    const apartmentMap = {};
    const keys = Object.keys(preferencePercentages);
    if (surveyResponses && Object.keys(surveyResponses).length > 0) {
        // map 1..5 -> 0..100 then normalize using centralized mapper
        const raw = keys.map(k => {
            const v = surveyResponses[k] ? surveyResponses[k] : null;
            return mapSurveyValueToRaw(k, v);
        });
        const ssum = raw.reduce((a,b) => a + b, 0) || 1;
        keys.forEach((k, i) => apartmentMap[k] = (raw[i] / ssum) * 100);
    } else {
        keys.forEach(k => apartmentMap[k] = Number(preferencePercentages[k] || 0));
    }
    renderPieFor('preferences-pie', apartmentMap);

    // Roommate pie: derive percentages from roommateSurveyResponses (map 1-5 -> a raw value), fall back to neutral distribution
    const roommateMap = {};
    const rKeys = Object.keys(preferencePercentages); // keep same keys for alignment
    let anyRoommate = false;
    rKeys.forEach(k => {
        const v = roommateSurveyResponses && roommateSurveyResponses[k] ? Number(roommateSurveyResponses[k]) : null;
        if (v) anyRoommate = true;
        // convert 1..5 into 0..100 raw (1->0, 5->100)
        roommateMap[k] = v ? ((v - 1) / 4) * 100 : 0;
    });
    if (!anyRoommate) {
        // default to equal distribution matching preferencePercentages keys
        const equal = 100 / rKeys.length;
        rKeys.forEach(k => roommateMap[k] = equal);
    } else {
        // normalize roommateMap to sum 100
        const s = Object.values(roommateMap).reduce((a,b) => a + b, 0) || 1;
        rKeys.forEach(k => roommateMap[k] = (roommateMap[k] / s) * 100);
    }
    renderPieFor('roommate-preferences-pie', roommateMap);
}

function prettifyFeatureName(key) {
    return key.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}


// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
