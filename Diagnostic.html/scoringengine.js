// Strict Processing Mathematical Scoring Engine Framework
const ScoringEngine = {
    calculate: function(layer1Answers, layer2Answers) {
        let pillarResults = {};
        let totalWeightedScore = 0;
        let overrideTriggered = false;

        // Process standard calculations across every individual operational pillar
        DIAGNOSTIC_DATA.layer2.pillars.forEach(p => {
            let totalPillarStandardised = 0;
            let lowScoreCount = 0;

            p.questions.forEach(q => {
                let rawVal = parseInt(layer2Answers[q.id]);
                if (rawVal <= 2) lowScoreCount++;
                
                // Formula: Standardised Question Score = ((Raw Answer - 1) / 4) * 100
                let standardised = ((rawVal - 1) / 4) * 100;
                totalPillarStandardised += standardised;
            });

            let pillarAvg = totalPillarStandardised / p.questions.length;
            
            // System Rule: Two or more question scores of 1 or 2 escalates the pillar representation
            let isMaterialGapEscalated = (lowScoreCount >= 2);

            pillarResults[p.id] = {
                name: p.name,
                score: pillarAvg,
                weight: p.weight,
                contribution: pillarAvg * p.weight,
                priorityGap: (100 - pillarAvg) * p.weight,
                isMaterialGapEscalated: isMaterialGapEscalated,
                interpretation: this.getPillarInterpretation(pillarAvg)
            };

            totalWeightedScore += pillarResults[p.id].contribution;
            if (pillarAvg < 40) overrideTriggered = true;
        });

        // Compute classifications based on exact mathematical boundaries
        let calculatedBand = this.getTotalScoreBand(totalWeightedScore);
        let finalClassification = calculatedBand;

        // Apply strict architectural override constraint
        if (overrideTriggered && (calculatedBand === "Advancing Readiness" || calculatedBand === "Strong Readiness with Scale Priorities")) {
            finalClassification = "Developing Readiness";
        }

        // Evaluate automated context and rule combinations (Trigger Rules)
        let triggers = this.evaluateTriggerRules(totalWeightedScore, pillarResults, layer1Answers);

        return {
            totalScore: totalWeightedScore,
            classification: finalClassification,
            originalBand: calculatedBand,
            overrideApplied: overrideTriggered,
            pillars: pillarResults,
            triggers: triggers
        };
    },

    getPillarInterpretation: function(score) {
        if (score < 40) return "Critical vulnerability";
        if (score <= 49) return "Material vulnerability";
        if (score <= 64) return "Developing but exposed";
        if (score <= 79) return "Operationally dependable with reinforcement needs";
        return "Strong capability with scale priorities";
    },

    getTotalScoreBand: function(score) {
        if (score <= 39) return "High Risk";
        if (score <= 54) return "Foundational Readiness";
        if (score <= 69) return "Developing Readiness";
        if (score <= 84) return "Advancing Readiness";
        return "Strong Readiness with Scale Priorities";
    },

    evaluateTriggerRules: function(totalScore, pillars, l1) {
        let flags = [];
        let hasTimelineUnder6M = ["Already underway", "Immediately / within 3 months", "In 3–6 months"].includes(l1["Q9"]);
        let countryCount = Array.isArray(l1["Q3"]) ? l1["Q3"].length : 0;

        // Technical System Triggers Rule Mapping
        Object.keys(pillars).forEach(id => {
            if (pillars[id].score < 50) {
                flags.push(`LOW_SCORE_${id}`);
                if (hasTimelineUnder6M) flags.push(`URGENT_EXPERT_PROMPT_${id}`);
            }
        });

        if (totalScore < 55 && countryCount >= 2) flags.push("STRUCTURED_READINESS_SPRINT");
        if (pillars["P2"].score < 60 && l1["Q7"] === "Not yet decided") flags.push("OPERATING_MODEL_ADVISORY");
        
        let hasActiveFootprint = l1["Q1"] && l1["Q1"].includes("already operating");
        if ((pillars["M1"]?.score < 50 || pillars["P3"].score < 50) && hasActiveFootprint) flags.push("STABILISATION_REVIEW");

        let expectedVolumeHigh = ["21–100", "101–500", "500+"].includes(l1["Q5"]);
        if (pillars["P5"].score < 60 && expectedVolumeHigh) flags.push("TALENT_MARKET_SUPPORT");

        if (totalScore >= 70 && !Object.values(pillars).some(p => p.score < 50)) flags.push("SCALE_ADVISORY_ONLY");

        return flags;
    }
};