// Dynamic Contextual Linguistic Rendering Engine (British English Structure)
const ReportGenerator = {
    generateHTML: function(context, scoring, userData) {
        let scorePattern = this.determineScorePattern(scoring.pillars);
        let sectionLabel = this.getSectionLabel(scorePattern);
        
        // Transform user raw inputs into elegant architectural phrase variables
        let phraseContext = this.buildPhraseVariables(context);
        let execSummary = this.buildExecutiveSummary(phraseContext, scoring, scorePattern);
        
        let html = `
            <div class="pdf-page space-y-8" id="pdf-page-1">
                <div class="flex justify-between items-start border-b-2 border-slate-900 pb-4">
                    <div>
                        <h1 class="text-2xl font-bold tracking-tight text-slate-900 uppercase">Africa Workforce Expansion Readiness Report</h1>
                        <p class="text-xs text-slate-500 font-medium">Prepared for: <span class="text-slate-800 font-bold">${userData.org}</span></p>
                    </div>
                    <div class="text-right">
                        <p class="text-xs font-bold text-slate-900">Workforce Africa</p>
                        <p class="text-[10px] text-slate-400 font-medium">${new Date().toLocaleDateString('en-GB')}</p>
                    </div>
                </div>

                <div class="p-3 bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed italic rounded">
                    <strong>Disclaimer:</strong> This diagnostic document presents an executive operational readiness evaluation based entirely upon self-reported internal assessments. It does not constitute formal corporate legal compliance certification.
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-center bg-slate-900 text-white rounded-xl p-6 shadow-md">
                    <div class="md:col-span-1 text-center md:border-r border-slate-700/60 py-2">
                        <p class="text-xs uppercase tracking-widest text-slate-400 font-semibold">Overall Score</p>
                        <p class="text-5xl font-black text-emerald-400 my-1">${Math.round(scoring.totalScore)}<span class="text-xl text-white/50">/100</span></p>
                    </div>
                    <div class="md:col-span-2 space-y-1">
                        <p class="text-xs uppercase tracking-widest text-slate-400 font-semibold">Readiness Classification</p>
                        <h2 class="text-xl font-bold text-white">${scoring.classification}</h2>
                        <p class="text-xs text-slate-300 leading-relaxed pt-1">${this.getClassificationMeaning(scoring.classification)}</p>
                    </div>
                </div>

                <div class="space-y-3">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-1">Contextual Executive Summary</h3>
                    <p class="text-sm text-slate-800 leading-relaxed space-y-2">${execSummary}</p>
                </div>
            </div>

            <div class="pdf-page space-y-8 pt-12 mt-12 border-t border-dashed border-slate-200" id="pdf-page-2">
                <div class="space-y-4">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-1">Pillar Performance Summary</h3>
                    <div class="space-y-3">
                        ${Object.keys(scoring.pillars).map(id => {
                            let p = scoring.pillars[id];
                            return `
                                <div class="space-y-1">
                                    <div class="flex justify-between text-xs font-semibold">
                                        <span class="text-slate-800">${p.name}</span>
                                        <span class="text-slate-900 font-bold">${Math.round(p.score)}/100</span>
                                    </div>
                                    <div class="flex items-center space-x-3">
                                        <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                            <div class="h-2 rounded-full ${p.score < 50 ? 'bg-rose-500' : p.score < 70 ? 'bg-amber-500' : 'bg-emerald-600'}" style="width: ${p.score}%"></div>
                                        </div>
                                        <span class="text-[10px] whitespace-nowrap text-slate-500 font-medium w-48 text-right">${p.interpretation}</span>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="space-y-4">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-1">${sectionLabel}</h3>
                    <div class="grid gap-4">
                        ${this.renderPriorityModules(scorePattern, scoring.pillars, context)}
                    </div>
                </div>
            </div>

            <div class="pdf-page space-y-8 pt-12 mt-12 border-t border-dashed border-slate-200" id="pdf-page-3">
                <div class="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
                    <span class="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">Recommended Advisory Framework</span>
                    <h3 class="text-lg font-bold text-slate-900">${this.getPathwayTitle(scoring.classification)}</h3>
                    <p class="text-sm text-slate-700 leading-relaxed">
                        Based on your current operational metrics and programmatic footprint across Africa, your engagement maps into our formal expert delivery track.
                    </p>
                    
                    <div class="space-y-2 pt-2">
                        <p class="text-xs font-bold text-slate-800 uppercase tracking-wider">Targeted Service Integration Engagements:</p>
                        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                            ${this.getMappedServices(scoring.classification, scoring.pillars).map(s => `
                                <li class="flex items-center space-x-2 bg-white p-2 rounded border border-slate-200/60">
                                    <span class="w-1.5 h-1.5 rounded-full bg-slate-800 shrink-0"></span>
                                    <span>${s}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                ${this.renderSectorSpecificRiskNote(scoring.pillars)}

                <div class="bg-slate-900 text-white rounded-xl p-6 text-center space-y-4">
                    <h4 class="text-base font-bold tracking-tight">${this.getCTAPhrase(scoring.classification, context["Q10"])}</h4>
                    <p class="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                        Your diagnostic results highlight the areas that may require further review before your organisation hires, deploys, manages or scales talent across African markets. Speak with a Workforce Africa expert to review your results and identify the right support pathway.
                    </p>
                    <div class="pt-2 flex flex-wrap justify-center gap-3">
                        <a href="#" class="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold px-5 py-2.5 rounded text-xs transition uppercase tracking-wider shadow shadow-emerald-900/50">
                            ${this.getPrimaryCTALabel(scoring.classification)}
                        </a>
                        <a href="#" class="border border-slate-600 hover:bg-slate-800 text-white font-medium px-5 py-2.5 rounded text-xs transition uppercase tracking-wider">
                            Request Advisory Support
                        </a>
                    </div>
                </div>
            </div>
        `;
        return html;
    },

    determineScorePattern: function(pillars) {
        let scores = Object.values(pillars).map(p => p.score);
        let max = Math.max(...scores);
        let min = Math.min(...scores);
        
        if (scores.every(s => s === 100)) return "PERFECT_SCORE";
        if (scores.every(s => s >= 80)) return "UNIFORMLY_STRONG";
        if (scores.every(s => s < 40)) return "UNIFORMLY_WEAK";
        
        let sortedGaps = Object.values(pillars).sort((a,b) => b.priorityGap - a.priorityGap);
        if (Math.abs(sortedGaps[0].priorityGap - sortedGaps[1].priorityGap) <= 2) {
            return "TIED_NEAR_TIED";
        }
        
        if (max - min <= 15) return "EVEN_PROFILE";
        return "CLEAR_MIXED";
    },

    getSectionLabel: function(pattern) {
        switch(pattern) {
            case "CLEAR_MIXED": return "Priority Readiness Gaps";
            case "TIED_NEAR_TIED": return "Shared Priority Areas";
            case "UNIFORMLY_STRONG": return "Scale Priorities";
            case "UNIFORMLY_WEAK": return "Broad Readiness Concerns";
            case "EVEN_PROFILE": return "Readiness Profile";
            case "PERFECT_SCORE": return "Scale Optimisation Areas";
            default: return "Priority Readiness Gaps";
        }
    },

    buildPhraseVariables: function(context) {
        return {
            profile: context["Q1"] === "We are entering Africa for the first time" ? "planned first-time entry into Africa" : "multi-market regional expansion",
            scope: context["Q3"] && context["Q3"].includes("Countries not yet finalised") ? "unfinalised geographic markets" : "selected African markets",
            need: context["Q4"] ? context["Q4"].toLowerCase() : "workforce structural build",
            model: context["Q7"] === "Not yet decided" ? "undecided workforce operating model" : "targeted deployment structure",
            scale: ["21–100", "101–500", "500+"].includes(context["Q5"]) ? "sizeable workforce mobilisation" : "measured human capital deployment",
            timeline: context["Q9"] ? `with a deployment horizon slated as ${context["Q9"].toLowerCase()}` : ""
        };
    },

    buildExecutiveSummary: function(phrases, scoring, pattern) {
        let base = `Based on your organisation’s <strong>${phrases.profile}</strong> across <strong>${phrases.scope}</strong> to address your core operational focus of <strong>${phrases.need}</strong>, your verified tracking maps directly inside the <strong>${scoring.classification}</strong> parameters with an aggregate technical alignment score of <strong>${Math.round(scoring.totalScore)}/100</strong>. `;
        
        switch(pattern) {
            case "CLEAR_MIXED":
                let pKeys = Object.keys(scoring.pillars).sort((a,b) => scoring.pillars[b].score - scoring.pillars[a].score);
                base += `Your analytical validation patterns show prominent relative structural strength within <strong>${scoring.pillars[pKeys[0]].name}</strong>, whereas <strong>${scoring.pillars[pKeys[pKeys.length-1]].name}</strong> marks an immediate capability gap requiring close pre-execution review. `;
                break;
            case "UNIFORMLY_STRONG":
                base += `Your global deployment profile presents structural consistency and balanced positioning across all operating frameworks. The immediate prioritization phase parameters shift directly from technical gap remediation towards comprehensive systemic optimization and structural scaling modules. `;
                break;
            case "PERFECT_SCORE":
                base += `Your execution architecture records maximum parameters across every vector of our benchmarking scale. This highly established pattern indicates strong framework design, suggesting operations should target continuous systemic localization, market risk mitigation reviews, and scale optimization. `;
                break;
            case "UNIFORMLY_WEAK":
                base += `Your structural indices demonstrate significant baseline exposure across several core components. Rather than deploying decentralized local fixes, immediate management priority should focus on executing an enterprise readiness design phase prior to initiating talent acquisition. `;
                break;
            default:
                base += `Your internal tracking values are evenly balanced, demonstrating programmatic consistency throughout your corporate operating framework. Recommended adjustments map cleanly to your comprehensive readiness banding. `;
        }

        base += ` Given your designated <strong>${phrases.model}</strong>, projected <strong>${phrases.scale}</strong>, and operational target metrics ${phrases.timeline}, it is recommended to address highlighted execution variations before finalizing large-scale human resource deployments.`;
        return base;
    },

    getClassificationMeaning: function(cls) {
        switch(cls) {
            case "High Risk": return "Expansion ambition materially exceeds current execution readiness. Immediate expert-led remediation sprint is recommended.";
            case "Foundational Readiness": return "Some building blocks exist, but execution would likely be fragile. Implementation plans require foundational expansion build tracks.";
            case "Developing Readiness": return "Progress is possible, but targeted structural gaps must be closed first before operational scaling can be confidently executed.";
            case "Advancing Readiness": return "The organisation can move forward, but reinforcement is still needed in weaker pillars and execution architecture.";
            default: return "The organisation has a strong base, but continuous benchmarking, optimization, and scale support services will optimize resilience, speed, and corporate control.";
        }
    },

    renderPriorityModules: function(pattern, pillars, context) {
        let sorted = Object.values(pillars).sort((a,b) => b.priorityGap - a.priorityGap);
        
        if (pattern === "UNIFORMLY_STRONG" || pattern === "PERFECT_SCORE") {
            return `
                <div class="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                    <h4 class="font-bold text-slate-900 text-sm">Continuous Benchmarking & Cross-Border Optimization</h4>
                    <p class="text-xs text-slate-700">Maintain leading operational integrity by introducing secondary governance cycles, conducting currency and transfer pricing assessments, and mapping candidate tracking mechanisms to regional networks.</p>
                </div>
            `;
        }

        if (pattern === "UNIFORMLY_WEAK") {
            return `
                <div class="p-4 bg-rose-50/50 border border-rose-200 rounded-lg space-y-2">
                    <h4 class="font-bold text-rose-900 text-sm">Comprehensive Operational Structural Redesign</h4>
                    <p class="text-xs text-slate-700">Core execution capacities remain limited or reactive. Focus engineering timelines onto structural baseline planning workshops covering target classification legal definitions and standard multi-country payroll compliance routines.</p>
                </div>
            `;
        }

        // Standard or Mixed execution presentation mapping the top operational gaps
        return sorted.slice(0, 3).map((p, idx) => `
            <div class="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div class="flex justify-between items-center">
                    <h4 class="font-bold text-slate-900 text-sm">Priority ${idx+1}: ${p.name}</h4>
                    <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Gap Index: ${Math.round(p.priorityGap)}</span>
                </div>
                <p class="text-xs text-slate-700 leading-relaxed pt-1">
                    Your calculated performance rating of <span class="font-bold">${Math.round(p.score)}/100</span> indicates a status of <strong>${p.interpretation}</strong>. In structural context, this configuration creates compliance or talent dependencies that require review before local implementation begins.
                </p>
                <p class="text-xs text-slate-800 font-semibold pt-1">Recommended Execution Shift: Implement dedicated mitigation frameworks and initiate localized review processes.</p>
            </div>
        `).join('');
    },

    getMappedServices: function(cls, pillars) {
        let services = [...DIAGNOSTIC_DATA.serviceMapping.bands[cls]];
        // Extract services for the lowest scoring pillar to add granular context
        let sorted = Object.keys(pillars).sort((a,b) => pillars[a].score - pillars[b].score);
        let lowestPillar = sorted[0];
        
        if (pillars[lowestPillar].score < 60) {
            let pillarSpecific = DIAGNOSTIC_DATA.serviceMapping.pillars[lowestPillar].slice(0, 2);
            services = [...pillarSpecific, ...services];
        }
        return [...new Set(services)].slice(0, 6);
    },

    getPathwayTitle: function(cls) {
        switch(cls) {
            case "High Risk": return "Immediate Expert-Led Remediation Sprint";
            case "Foundational Readiness": return "Foundational Workforce Expansion Build Plan";
            case "Developing Readiness": return "Priority Gap-Closure Support by Pillar";
            case "Advancing Readiness": return "Reinforcement and Execution-Design Review";
            default: return "Benchmarking, Optimisation and Scale-Execution Advisory";
        }
    },

    renderSectorSpecificRiskNote: function(pillars) {
        let p1 = pillars["P1"];
        if (p1 && p1.score < 60) {
            return `
                <div class="p-4 bg-amber-50 border border-amber-200 rounded-lg space-y-2">
                    <div class="flex items-center space-x-2 text-amber-900 font-bold text-xs uppercase tracking-wider">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                        <span>Sector-Specific Operational Risk Signal</span>
                    </div>
                    <p class="text-xs text-slate-700 leading-relaxed">
                        Your baseline score configuration inside <strong>Compliance and Sector Risk Readiness</strong> establishes systemic exposures. This variation could impact candidate classifications, data privacy standards, and statutory operational licensing across target markets if left unaddressed.
                    </p>
                </div>
            `;
        }
        return "";
    },

    getCTAPhrase: function(cls, buyingIntent) {
        if (buyingIntent === "We are actively looking for support and would like to speak with an expert") {
            return "Accelerate Your Deployment with Dedicated Expert Support";
        }
        switch(cls) {
            case "High Risk": return "Your workforce expansion plan may require urgent expert review.";
            case "Foundational Readiness": return "Strengthen your workforce foundations before execution.";
            case "Developing Readiness": return "Close the priority gaps before scaling further.";
            case "Advancing Readiness": return "Validate your execution model before moving forward.";
            default: return "Benchmark, optimise and strengthen your Africa workforce model.";
        }
    },

    getPrimaryCTALabel: function(cls) {
        switch(cls) {
            case "High Risk": return "Book an Urgent Readiness Consultation";
            case "Foundational Readiness": return "Book a Workforce Expansion Consultation";
            case "Developing Readiness": return "Book a Gap-Closure Consultation";
            case "Advancing Readiness": return "Book an Execution-Design Review";
            default: return "Book a Scale-Readiness Consultation";
        }
    }
};