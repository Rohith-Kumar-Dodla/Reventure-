
export const STARTUPS = [
    {
        id: "1",
        name: "EcoLoop",
        logo: "EL",
        industry: "CleanTech",
        problem: "Plastic waste in supply chains is untracked.",
        stage: "MVP",
        teamSize: 5,
        location: "Berlin, DE",
        collaborationStatus: "Actively Collaborating",
        collaborationBadge: "High Synergy",
        activityScore: 92,
        matchReason: "Matches your interest in Circular Economy",
        description: "EcoLoop provides real-time tracking of recyclable materials across the logistics chain, ensuring compliance and reducing waste.",
        foundingTeam: [
            { name: "Sarah Jenkins", role: "CEO", verified: true },
            { name: "Marc Weber", role: "CTO", verified: true }
        ],
        collaborationHistory: [
            {
                partner: "LogiTrans",
                outcome: "Reduced waste by 15% in pilot",
                type: "Pilot"
            }
        ],
        seeking: ["Network", "Mentorship"],
        signals: {
            founderActivity: 85,
            ecosystemParticipation: "Top 10%",
            consistency: "High"
        }
    },
    {
        id: "2",
        name: "MediSync",
        logo: "MS",
        industry: "HealthTech",
        problem: "Patient data fragmentation across clinics.",
        stage: "Revenue",
        teamSize: 12,
        location: "Boston, USA",
        collaborationStatus: "Recently Collaborated",
        collaborationBadge: "Proven Scale",
        activityScore: 88,
        matchReason: "High ecosystem participation",
        description: "A centralized, secure platform for patient data interoperability, verified by 3 major hospital networks.",
        foundingTeam: [
            { name: "Dr. Alisha Ray", role: "CEO", verified: true },
            { name: "James Chen", role: "COO", verified: true }
        ],
        collaborationHistory: [
            {
                partner: "City Hospital",
                outcome: "Interoperability achieved in 3 depts",
                type: "Integration"
            }
        ],
        seeking: ["Capital", "Network"],
        signals: {
            founderActivity: 90,
            ecosystemParticipation: "Top 5%",
            consistency: "Very High"
        }
    },
    {
        id: "3",
        name: "AgriSense",
        logo: "AS",
        industry: "AgriTech",
        problem: "Unpredictable crop yields due to micro-climates.",
        stage: "Idea",
        teamSize: 3,
        location: "Nairobi, KE",
        collaborationStatus: "Solo",
        collaborationBadge: "Rising Star",
        activityScore: 75,
        matchReason: "Emerging sector trend",
        description: "IoT sensors for micro-climate monitoring in small-holder farms.",
        foundingTeam: [
            { name: "David Ochieng", role: "Lead", verified: true }
        ],
        collaborationHistory: [],
        seeking: ["Mentorship"],
        signals: {
            founderActivity: 78,
            ecosystemParticipation: "Growing",
            consistency: "Medium"
        }
    },
    {
        id: "4",
        name: "FinFlow",
        logo: "FF",
        industry: "Fintech",
        problem: "SME cash flow gaps.",
        stage: "MVP",
        teamSize: 8,
        location: "London, UK",
        collaborationStatus: "Actively Collaborating",
        collaborationBadge: "Deal Ready",
        activityScore: 95,
        matchReason: "Strong recent activity",
        description: "AI-driven cash flow forecasting and micro-lending for SMEs.",
        foundingTeam: [
            { name: "Emma Thompson", role: "CEO", verified: true }
        ],
        collaborationHistory: [
            {
                partner: "BankNorth",
                outcome: "API integration complete",
                type: "Technical"
            }
        ],
        seeking: ["Capital"],
        signals: {
            founderActivity: 95,
            ecosystemParticipation: "Top 1%",
            consistency: "High"
        }
    }
];

export const COLLABORATION_STORIES = [
    {
        id: 1,
        title: "From Pilot to Enterprise Contract",
        partners: ["EcoLoop", "LogiTrans"],
        before: "Manual tracking, 40% data loss",
        after: "Automated, 99.9% accuracy",
        impact: "Saved $50k/month in waste",
        image: "bg-emerald-100"
    },
    {
        id: 2,
        title: "Cross-Border Payment Integration",
        partners: ["FinFlow", "GlobalPay"],
        before: "3-day settlement",
        after: "Instant settlement",
        impact: "User retention up 25%",
        image: "bg-blue-100"
    }
];

export const WATCHLIST = [
    { id: "2", dateAdded: "2024-01-15" }
];
