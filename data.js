// Authoritative Product Structure Definition and Language Elements (British English)
const DIAGNOSTIC_DATA = {
    layer1: [
        {
            id: "Q1",
            text: "Which best describes your organisation’s Africa workforce expansion profile?",
            type: "single-select-chips",
            options: [
                "We are entering Africa for the first time",
                "We are a global or non-African organisation already operating in Africa and expanding into additional African markets",
                "We are an Africa-headquartered organisation expanding beyond our home market into other African markets",
                "We want to hire talent in Africa without necessarily setting up local operations",
                "We already operate across multiple African markets and want to strengthen or scale our workforce model"
            ]
        },
        {
            id: "Q2",
            text: "What is your organisation’s approximate total employee count globally?",
            type: "single-select-dropdown",
            options: ["1–50", "51–200", "201–1,000", "1,001–5,000", "5,001+"]
        },
        {
            id: "Q3",
            text: "Which African countries are currently in scope for your workforce expansion, hiring, or operating plans?",
            type: "multi-select-dropdown",
            options: [
                "Algeria", "Angola", "Benin", "Botswana", "Burkina Faso", "Burundi", "Cabo Verde", "Cameroon", 
                "Central African Republic", "Chad", "Comoros", "Republic of the Congo", "Democratic Republic of the Congo", 
                "Côte d’Ivoire", "Djibouti", "Egypt", "Equatorial Guinea", "Eritrea", "Eswatini", "Ethiopia", 
                "Gabon", "The Gambia", "Ghana", "Guinea", "Guinea-Bissau", "Kenya", "Lesotho", "Liberia", 
                "Libya", "Madagascar", "Malawi", "Mali", "Mauritania", "Mauritius", "Morocco", "Mozambique", 
                "Namibia", "Niger", "Nigeria", "Rwanda", "São Tomé and Príncipe", "Senegal", "Seychelles", 
                "Sierra Leone", "Somalia", "South Africa", "South Sudan", "Sudan", "Tanzania", "Togo", 
                "Tunisia", "Uganda", "Zambia", "Zimbabwe", "Countries not yet finalised"
            ]
        },
        {
            id: "Q4",
            text: "What is the main workforce need behind your Africa expansion or hiring plan?",
            type: "single-select-chips",
            options: [
                "Hiring talent for a new or growing market",
                "Setting up a reliable local workforce structure",
                "Mobilising people for a project or client delivery need",
                "Improving compliance, payroll or workforce control",
                "Reviewing or changing an existing workforce model",
                "Scaling workforce operations across multiple African markets"
            ]
        },
        {
            id: "Q5",
            text: "How many workers do you expect to hire, transfer, or formalise in Africa over the next 12 months?",
            type: "single-select-dropdown",
            options: ["1–5", "6–20", "21–100", "101–500", "500+", "Not yet defined"]
        },
        {
            id: "Q6",
            text: "Which workforce groups are most critical to your Africa expansion, hiring, or operating plans?",
            type: "multi-select-chips",
            options: [
                "Leadership / Country Management", "Sales / Business Development", "Technical / Specialist Talent",
                "Operations / Support Functions", "Field / Frontline Workforce", "Project / Contract Workforce",
                "Customer Service / Client-Facing Teams", "Digital / Technology Roles", "Finance / Risk / Compliance Roles",
                "Supply Chain / Logistics Roles", "Not yet defined"
            ]
        },
        {
            id: "Q7",
            text: "What workforce operating model best reflects your current or intended Africa setup?",
            type: "single-select-chips",
            options: [
                "Our own local entities", "Employer-of-record / PEO partner", "Recruitment-only support",
                "Outsourced workforce model", "Contractors or project-based talent", "Mixed model across markets",
                "Not yet decided"
            ]
        },
        {
            id: "Q8",
            text: "How defined is your Africa workforce expansion plan today?",
            type: "single-select-chips",
            options: [
                "We are still defining the workforce approach",
                "Our workforce plan is under review",
                "We have identified the workforce needs but have not finalised the execution plan",
                "Our workforce plan is finalised and ready for execution",
                "Our workforce plan is already being implemented"
            ]
        },
        {
            id: "Q9",
            text: "When do you need your Africa workforce plans or actions to begin?",
            type: "single-select-chips",
            options: [
                "Already underway", "Immediately / within 3 months", "In 3–6 months",
                "In 6–12 months", "In more than 12 months", "Timeline not yet confirmed"
            ]
        },
        {
            id: "Q10",
            text: "Which best describes your current buying intent for Africa workforce expansion support?",
            type: "single-select-chips",
            options: [
                "We are actively looking for support and would like to speak with an expert",
                "We are comparing options and may need support soon",
                "We need diagnostic insight before deciding on the right support",
                "We are planning for the future and not ready to engage yet",
                "We are benchmarking our current readiness only"
            ]
        }
    ],
    layer2: {
        scale: [
            { score: 1, label: "Not established", desc: "No defined approach; major exposure likely" },
            { score: 2, label: "Limited", desc: "Reactive or fragmented; relies on workarounds" },
            { score: 3, label: "Partially established", desc: "Basic approach exists but is inconsistent or not proven at scale" },
            { score: 4, label: "Mostly established", desc: "Defined, repeatable and reliable in most intended markets" },
            { score: 5, label: "Well established", desc: "Integrated and well-governed, with clear capacity to scale further and remaining opportunities to optimise, localise and strengthen execution" }
        ],
        pillars: [
            {
                id: "P1",
                name: "Compliance and Sector Risk Readiness",
                weight: 0.24,
                questions: [
                    { id: "CR1", text: "How clear is your approach to determining the right worker classification and contract type for each role in your selected African markets?" },
                    { id: "CR2", text: "To what extent are the key employment obligations for each selected African market understood and accounted for in your workforce plan or current operations?" },
                    { id: "CR3", text: "How prepared is your organisation to manage terminations, redundancies and labour disputes in line with local requirements?" },
                    { id: "CR4", text: "How well can your organisation manage work authorisation, immigration and local workforce requirements where they apply?" },
                    { id: "CR5", text: "To what extent has your organisation identified and planned for sector-specific workforce risks that may affect hiring, deployment, compliance, safety, licensing, data handling or workforce operations in your selected African markets?" }
                ]
            },
            {
                id: "P2",
                name: "Entity and Operating Structure Readiness",
                weight: 0.22,
                questions: [
                    { id: "ES1", text: "How well does your current or intended Africa workforce structure support your expansion goals, control needs and expected scale?" },
                    { id: "ES2", text: "To what extent is the local setup required to manage workforce operations in each selected African market defined or in place?" },
                    { id: "ES3", text: "How clear are the ownership, decision rights and approval processes for managing Africa workforce operations?" },
                    { id: "ES4", text: "To what extent does your organisation have the local execution support needed to deliver workforce operations effectively in each selected African market?" }
                ]
            },
            {
                id: "P3",
                name: "Payroll and Compensation Capability",
                weight: 0.20,
                questions: [
                    { id: "PC1", text: "To what extent are the payroll data, pay elements and approval inputs defined or configured to support accurate payroll in each selected African market?" },
                    { id: "PC2", text: "How well are payroll taxes, statutory deductions, filings and remittances accounted for in line with approved regulations in each selected African market?" },
                    { id: "PC3", text: "How well do your current or planned pay, benefits, allowances and employee packages reflect local market expectations, role value and internal fairness?" },
                    { id: "PC4", text: "To what extent are payment channels, currency requirements and payment timelines defined to ensure employees can be paid reliably across markets?" }
                ]
            },
            {
                id: "P4",
                name: "Cultural and Talent Integration Readiness",
                weight: 0.16,
                questions: [
                    { id: "CT1", text: "To what extent are your managers prepared to adapt to local workforce expectations in your selected African markets?" },
                    { id: "CT2", text: "How clear is your performance management approach for talent in your selected African markets?" },
                    { id: "CT3", text: "To what extent can your organisation onboard talent effectively and provide the tools, information and support needed for them to perform?" },
                    { id: "CT4", text: "How well does your organisation support the day-to-day employee experience, including communication, issue resolution and integration with local or cross-border teams?" }
                ]
            },
            {
                id: "P5",
                name: "Talent Pipeline Strength",
                weight: 0.18,
                questions: [
                    { id: "TP1", text: "How clear is your understanding of the availability of the critical roles you need in your selected African markets?" },
                    { id: "TP2", text: "How well does your organisation understand the hiring difficulty, talent scarcity and time-to-fill expectations for the key roles needed in each selected African market?" },
                    { id: "TP3", text: "How strong are your sourcing channels and candidate assessment methods for finding and validating quality talent in your selected African markets?" },
                    { id: "TP4", text: "How well can your organisation forecast future workforce needs and build a sustainable local talent pipeline in your selected African markets?" }
                ]
            }
        ]
    },
    serviceMapping: {
        bands: {
            "High Risk": [
                "Workforce risk review", "Compliance and sector risk exposure scan", 
                "Payroll and compensation readiness review", "Operating model advisory", 
                "Talent market feasibility review", "Workforce stabilisation support"
            ],
            "Foundational Readiness": [
                "Workforce expansion design workshop", "Country-specific readiness checklist", 
                "Employment model options review", "Payroll and compliance preparation", 
                "Recruitment and workforce planning roadmap", "Local execution support planning"
            ],
            "Developing Readiness": [
                "Compliance and sector risk support", "Entity and operating structure advisory", 
                "Payroll and compensation setup support", "Cultural and talent integration support", 
                "Talent market and workforce planning support"
            ],
            "Advancing Readiness": [
                "Readiness validation", "Operating structure refinement", 
                "Payroll and compliance control review", "Total rewards and benefits review", 
                "Talent integration planning", "Expansion execution roadmap", "Support model design"
            ],
            "Strong Readiness with Scale Priorities": [
                "Readiness benchmarking", "Multi-market workforce optimisation", 
                "Localisation advisory", "Payroll and compensation optimisation", 
                "Benefits and total rewards benchmarking", "Talent pipeline strengthening", 
                "Governance and partner ecosystem review", "Scale-execution support"
            ]
        },
        pillars: {
            "P1": ["Compliance readiness review", "Employment classification support", "Statutory obligation mapping", "Termination and labour dispute risk review", "Immigration and work authorisation advisory", "Sector-specific workforce risk review", "Local workforce requirement review"],
            "P2": ["Operating model advisory", "Entity and workforce structure review", "Local setup roadmap", "Governance and decision-rights design", "Local partner and execution support review"],
            "P3": ["Payroll configuration review", "Market-specific payroll compliance support", "Compensation and benefits benchmarking", "Allowance and employee package review", "Payment and currency feasibility review", "Total rewards governance support"],
            "P4": ["Local management enablement", "Performance management model design", "Onboarding and work enablement support", "Employee experience improvement support", "Culture and communication integration support", "Cross-border team integration support"],
            "P5": ["Talent market scan", "Role-critical talent availability review", "Hiring feasibility and time-to-fill analysis", "Sourcing channel strategy", "Candidate quality assurance design", "Workforce forecasting and local talent pipeline support"]
        }
    }
};