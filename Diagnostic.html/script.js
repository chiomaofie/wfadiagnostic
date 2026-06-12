// State Machine Engine and UI Lifecycle Orchestrator
document.addEventListener("DOMContentLoaded", function() {
    let appState = {
        currentScreen: "welcome",
        layer1Idx: 0,
        layer2PillarIdx: 0,
        layer2QuestionIdx: 0,
        layer1Answers: {},
        layer2Answers: {},
        userData: {}
    };

    // DOM Element Reference Inventory
    const screens = {
        welcome: document.getElementById("screen-welcome"),
        consent: document.getElementById("screen-consent"),
        layer1: document.getElementById("screen-layer1"),
        layer2: document.getElementById("screen-layer2"),
        contact: document.getElementById("screen-contact"),
        report: document.getElementById("screen-report")
    };

    const consentBox = document.getElementById("consent-checkbox");
    const btnConsentNext = document.getElementById("btn-consent-next");
    const l1Container = document.getElementById("layer1-question-container");
    const l2Container = document.getElementById("layer2-question-container");

    // Initialize System Core Context Flows
    function showScreen(screenKey) {
        Object.keys(screens).forEach(key => {
            if(screens[key]) screens[key].classList.add("hidden");
        });
        screens[screenKey].classList.remove("hidden");
        appState.currentScreen = screenKey;
        window.scrollTo(0, 0);
    }

    // Global History Navigation Architecture Back-Tracer Rule
    document.querySelectorAll(".btn-back").forEach(btn => {
        btn.addEventListener("click", () => {
            if (appState.currentScreen === "consent") showScreen("welcome");
            else if (appState.currentScreen === "layer1") {
                if (appState.layer1Idx > 0) {
                    appState.layer1Idx--;
                    renderLayer1Question();
                } else {
                    showScreen("consent");
                }
            } else if (appState.currentScreen === "layer2") {
                if (appState.layer2QuestionIdx > 0) {
                    appState.layer2QuestionIdx--;
                    renderLayer2Question();
                } else if (appState.layer2PillarIdx > 0) {
                    appState.layer2PillarIdx--;
                    appState.layer2QuestionIdx = DIAGNOSTIC_DATA.layer2.pillars[appState.layer2PillarIdx].questions.length - 1;
                    renderLayer2Question();
                } else {
                    appState.layer1Idx = DIAGNOSTIC_DATA.layer1.length - 1;
                    showScreen("layer1");
                    renderLayer1Question();
                }
            } else if (appState.currentScreen === "contact") {
                appState.layer2PillarIdx = DIAGNOSTIC_DATA.layer2.pillars.length - 1;
                appState.layer2QuestionIdx = DIAGNOSTIC_DATA.layer2.pillars[appState.layer2PillarIdx].questions.length - 1;
                showScreen("layer2");
                renderLayer2Question();
            }
        });
    });

    // Welcome Screen Event Triggers
    document.getElementById("btn-welcome-next").addEventListener("click", () => showScreen("consent"));

    // Consent Gate Rule Compliance Verification
    consentBox.addEventListener("change", function() {
        if(this.checked) {
            btnConsentNext.disabled = false;
            btnConsentNext.classList.remove("opacity-50", "cursor-not-allowed");
        } else {
            btnConsentNext.disabled = true;
            btnConsentNext.classList.add("opacity-50", "cursor-not-allowed");
        }
    });

    btnConsentNext.addEventListener("click", () => {
        if(consentBox.checked) {
            showScreen("layer1");
            renderLayer1Question();
        }
    });

    // LAYER 1 PROCESSING LOGIC & INTERACTIVE MECHANISMS
    function renderLayer1Question() {
        let q = DIAGNOSTIC_DATA.layer1[appState.layer1Idx];
        l1Container.innerHTML = `
            <div class="space-y-3">
                <label class="text-xs font-bold text-slate-400 uppercase tracking-widest">${q.id}</label>
                <h3 class="text-lg font-bold text-slate-900 leading-snug">${q.text}</h3>
            </div>
        `;

        document.getElementById("btn-l1-prev").classList.toggle("hidden", appState.layer1Idx === 0);

        // Render appropriate input type based on the question specification
        if (q.type === "single-select-chips") {
            let wrapper = document.createElement("div");
            wrapper.className = "grid gap-3 pt-2";
            q.options.forEach(opt => {
                let active = appState.layer1Answers[q.id] === opt ? "selected" : "";
                wrapper.innerHTML += `<div class="chip-option ${active} border border-slate-200 rounded-xl p-4 text-sm font-medium text-slate-800 cursor-pointer transition select-none" data-val="${opt}">${opt}</div>`;
            });
            l1Container.appendChild(wrapper);

            wrapper.querySelectorAll(".chip-option").forEach(chip => {
                chip.addEventListener("click", function() {
                    wrapper.querySelectorAll(".chip-option").forEach(c => c.classList.remove("selected"));
                    this.classList.add("selected");
                    appState.layer1Answers[q.id] = this.getAttribute("data-val");
                });
            });
        } 
        else if (q.type === "single-select-dropdown") {
            let currentSelection = appState.layer1Answers[q.id] || "";
            let selectHtml = `<select id="select-${q.id}" class="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-slate-900 focus:outline-none bg-white">
                <option value="" disabled ${currentSelection === "" ? "selected" : ""}>Select an options alignment bracket...</option>
                ${q.options.map(opt => `<option value="${opt}" ${currentSelection === opt ? "selected" : ""}>${opt}</option>`).join('')}
            </select>`;
            l1Container.innerHTML += `<div class="pt-2">${selectHtml}</div>`;
            
            document.getElementById(`select-${q.id}`).addEventListener("change", function() {
                appState.layer1Answers[q.id] = this.value;
            });
        } 
        else if (q.type === "multi-select-dropdown" || q.type === "multi-select-chips") {
            let wrapper = document.createElement("div");
            wrapper.className = q.type === "multi-select-dropdown" ? "grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 max-h-64 overflow-y-auto p-2 border border-slate-100 rounded-xl bg-slate-50/50" : "grid gap-3 pt-2";
            
            let currentSelections = appState.layer1Answers[q.id] || [];

            q.options.forEach(opt => {
                let isChecked = currentSelections.includes(opt) ? "selected" : "";
                wrapper.innerHTML += `<div class="chip-option ${isChecked} border border-slate-200 rounded-lg p-3 text-xs sm:text-sm font-medium text-slate-800 cursor-pointer transition bg-white select-none" data-val="${opt}">${opt}</div>`;
            });
            l1Container.appendChild(wrapper);

            wrapper.querySelectorAll(".chip-option").forEach(chip => {
                chip.addEventListener("click", function() {
                    let val = this.getAttribute("data-val");
                    let selectedArr = appState.layer1Answers[q.id] || [];

                    // Strict Question Integrity Isolation Rules (Q3 / Q6 Override Blocks)
                    if (val === "Countries not yet finalised" || val === "Not yet defined") {
                        if (!this.classList.contains("selected")) {
                            wrapper.querySelectorAll(".chip-option").forEach(c => c.classList.remove("selected"));
                            this.classList.add("selected");
                            selectedArr = [val];
                        } else {
                            this.classList.remove("selected");
                            selectedArr = [];
                        }
                    } else {
                        // Prevent selection if exclusive item is active
                        if (selectedArr.includes("Countries not yet finalised") || selectedArr.includes("Not yet defined")) {
                            return; 
                        }
                        if (this.classList.contains("selected")) {
                            this.classList.remove("selected");
                            selectedArr = selectedArr.filter(item => item !== val);
                        } else {
                            this.classList.add("selected");
                            selectedArr.push(val);
                        }
                    }
                    appState.layer1Answers[q.id] = selectedArr;
                });
            });
        }
    }

    document.getElementById("btn-l1-prev").addEventListener("click", () => {
        if(appState.layer1Idx > 0) {
            appState.layer1Idx--;
            renderLayer1Question();
        }
    });

    document.getElementById("btn-l1-next").addEventListener("click", () => {
        let q = DIAGNOSTIC_DATA.layer1[appState.layer1Idx];
        let ans = appState.layer1Answers[q.id];
        
        // Form Validation: Ensure question criteria has been fulfilled
        if (!ans || (Array.isArray(ans) && ans.length === 0)) {
            alert("Please select an answer to fulfill system diagnostic context requirements.");
            return;
        }

        if (appState.layer1Idx < DIAGNOSTIC_DATA.layer1.length - 1) {
            appState.layer1Idx++;
            renderLayer1Question();
        } else {
            showScreen("layer2");
            appState.layer2PillarIdx = 0;
            appState.layer2QuestionIdx = 0;
            renderLayer2Question();
        }
    });

    // LAYER 2 INTERACTIVE RENDERING FLOWS
    function renderLayer2Question() {
        let pillar = DIAGNOSTIC_DATA.layer2.pillars[appState.layer2PillarIdx];
        let q = pillar.questions[appState.layer2QuestionIdx];

        document.getElementById("l2-pillar-indicator").innerText = `Pillar ${appState.layer2PillarIdx + 1} of 5`;
        document.getElementById("l2-pillar-title").innerText = pillar.name;

        // Progress metrics visual calculation
        let totalQ = DIAGNOSTIC_DATA.layer2.pillars.reduce((acc, p) => acc + p.questions.length, 0);
        let currentProgressCount = 0;
        for(let i=0; i<appState.layer2PillarIdx; i++) {
            currentProgressCount += DIAGNOSTIC_DATA.layer2.pillars[i].questions.length;
        }
        currentProgressCount += appState.layer2QuestionIdx;
        let percentage = (currentProgressCount / totalQ) * 100;
        document.getElementById("l2-overall-progress").style.width = `${percentage}%`;

        l2Container.innerHTML = `
            <div class="space-y-2">
                <label class="text-xs font-bold text-emerald-600 uppercase tracking-widest">${q.id}</label>
                <h3 class="text-lg font-bold text-slate-900 leading-snug">${q.text}</h3>
            </div>
            <div class="space-y-3 pt-2" id="l2-scale-options"></div>
        `;

        let scaleOptionsWrapper = document.getElementById("l2-scale-options");
        DIAGNOSTIC_DATA.layer2.scale.forEach(scaleItem => {
            let active = appState.layer2Answers[q.id] == scaleItem.score ? "selected" : "";
            scaleOptionsWrapper.innerHTML += `
                <div class="chip-option ${active} border border-slate-200 rounded-xl p-4 cursor-pointer transition bg-white flex items-start space-x-4 select-none" data-score="${scaleItem.score}">
                    <div class="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center font-bold text-xs shrink-0 bg-slate-50 text-slate-700 select-none">${scaleItem.score}</div>
                    <div class="space-y-0.5">
                        <p class="text-sm font-bold text-slate-900 leading-none">${scaleItem.label}</p>
                        <p class="text-xs text-slate-500 leading-relaxed">${scaleItem.desc}</p>
                    </div>
                </div>
            `;
        });

        scaleOptionsWrapper.querySelectorAll(".chip-option").forEach(chip => {
            chip.addEventListener("click", function() {
                scaleOptionsWrapper.querySelectorAll(".chip-option").forEach(c => c.classList.remove("selected"));
                this.classList.add("selected");
                appState.layer2Answers[q.id] = this.getAttribute("data-score");
            });
        });
    }

    document.getElementById("btn-l2-prev").addEventListener("click", () => {
        if (appState.layer2QuestionIdx > 0) {
            appState.layer2QuestionIdx--;
            renderLayer2Question();
        } else if (appState.layer2PillarIdx > 0) {
            appState.layer2PillarIdx--;
            appState.layer2QuestionIdx = DIAGNOSTIC_DATA.layer2.pillars[appState.layer2PillarIdx].questions.length - 1;
            renderLayer2Question();
        }
    });

    document.getElementById("btn-l2-next").addEventListener("click", () => {
        let pillar = DIAGNOSTIC_DATA.layer2.pillars[appState.layer2PillarIdx];
        let q = pillar.questions[appState.layer2QuestionIdx];
        
        if (!appState.layer2Answers[q.id]) {
            alert("Please pick a metrics status baseline to proceed.");
            return;
        }

        if (appState.layer2QuestionIdx < pillar.questions.length - 1) {
            appState.layer2QuestionIdx++;
            renderLayer2Question();
        } else if (appState.layer2PillarIdx < DIAGNOSTIC_DATA.layer2.pillars.length - 1) {
            appState.layer2PillarIdx++;
            appState.layer2QuestionIdx = 0;
            renderLayer2Question();
        } else {
            showScreen("contact");
        }
    });

    // CONTACT FORM INTERCEPT INTEGRATION
    document.getElementById("contact-form").addEventListener("submit", function(e) {
        e.preventDefault();
        
        appState.userData = {
            name: document.getElementById("input-name").value,
            org: document.getElementById("input-org").value,
            email: document.getElementById("input-email").value,
            title: document.getElementById("input-title").value,
            location: document.getElementById("input-location").value
        };

        // Fire algorithmic analytical generation systems
        let scoringOutput = ScoringEngine.calculate(appState.layer1Answers, appState.layer2Answers);
        let finalReportHTML = ReportGenerator.generateHTML(appState.layer1Answers, scoringOutput, appState.userData);
        
        document.getElementById("report-document-target").innerHTML = finalReportHTML;
        showScreen("report");
    });

    // PDF DISPATCH ACTION TERMINAL
    document.getElementById("btn-download-pdf").addEventListener("click", function() {
        PDFGenerator.download(appState.userData);
    });
});