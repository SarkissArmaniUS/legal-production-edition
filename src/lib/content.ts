import { ServiceItem, TeamMember } from "@/types/types";

// All text and config here. Content placeholder: changes after design approval.
export const site = {
    name: "ORDEN Law Group",
    tagline: "Order works for your results",
    phone: "+38 075 919 7853",
    phoneHref: "tel:+380759197853",
    city: "Poltava",
    hours: "Mon–Fri · 9:00–19:00",
    address: "Poltava",
    mapQuery: "Poltava, Ukraine",
    mapEmbedUrl: null as string | null,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    telegram: "https://t.me/+380759197853",
    viber: "viber://chat?number=%2B380759197853",
    whatsapp: "https://wa.me/380759197853",
};

export const nav = [
    { href: "#top", label: "Home" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About us" },
    { href: "#cases", label: "Cases" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contacts" },
];

export const roman = ["I", "II", "III", "IV", "V"];

export const audience = [
    {
        title: "For Individuals",
        lead: "Protection in situations where an error costs freedom, property, or family.",
        items: ["Legal assessment of the situation and strategy", "Military issues: TCC, VLC, deferments", "Defense in criminal proceedings", "Family, inheritance, and property disputes"],
        cta: "Describe the situation",
    }
];

// PLACEHOLDER: replace with real data and photos after agreement with lawyers
export const teamIntro =
    "A team of advocates and lawyers who handle cases from the first consultation to the decision and report to the client at every stage.";

export const team: TeamMember[] = [
    { name: "Firstname Lastname", role: "Advocate, managing partner", practice: ["Military law", "Criminal law"], experience: "10+ years of practice", bio: "Brief description of experience and approach to cases. Replace with real data." },
    { name: "Firstname Lastname", role: "Advocate", practice: ["Administrative law"], experience: "8+ years of practice", bio: "Brief description of experience and approach to cases. Replace with real data." },
    { name: "Firstname Lastname", role: "Lawyer", practice: ["Civil law"], experience: "5+ years of practice", bio: "Brief description of experience and approach to cases. Replace with real data." },
];

export const steps = [
    { title: "Contact", text: "Call or leave a request — we will contact you on the same day." },
    { title: "Analysis", text: "We study documents, circumstances, and risks." },
    { title: "Strategy", text: "We offer an action plan, terms, and cost." },
    { title: "Result", text: "We lead the case to a decision and report at every stage." },
];

// PLACEHOLDER: replace with real cases (with client permission)
export const cases = [
    { area: "Military law", date: "October 2026", title: "Cancellation of the VLC decision", result: "Declared unfit and payments assigned" },
    { area: "Administrative law", date: "September 2026", title: "Closing proceedings under Art. 130 of the CCAO", result: "Full dismissal of the case achieved" },
    { area: "Criminal law", date: "September 2026", title: "Change of preventive measure", result: "Achieved mitigation of the preventive measure" },
    { area: "Civil law", date: "August 2026", title: "Debt recovery under a loan agreement", result: "Debt returned in full" },
];

export const stats = [
    { value: "15+", label: "years of practice" },
    { value: "500+", label: "successful cases" },
    { value: "100%", label: "confidentiality" },
];

export const trust = [
    { icon: "lock", title: "Confidentiality", text: "Everything you tell is protected by attorney-client privilege." },
    { icon: "pen", title: "Responsibility", text: "We fix obligations in the contract and report at every stage." },
    { icon: "target", title: "Individual approach", text: "We build the strategy for your situation, not according to a template." },
    { icon: "shield", title: "Complex cases", text: "We take on non-standard cases that others refuse." },
] as const;

// PLACEHOLDER: no Review markup until there are real reviews
export const reviews = [
    { text: "Appealed the VLC decision in three weeks. Everything is clear: strategy, terms, result. Thank you for peace of mind at the most difficult moment.", name: "Private client", meta: "Military law · Poltava" },
    { text: "Closed the case under Art. 130 of the CCAO completely. The lawyer was at every meeting, constantly in touch.", name: "Maryna D.", meta: "Administrative law · online" },
    { text: "Helped to return the debt under the loan agreement. Explained every step and were in touch until the court's decision.", name: "Private client", meta: "Civil law · Dnipro" },
];

// Photo for hero: put the file in /public/images and enter the path, e.g. "/images/hero.jpg". null — CSS-background only.
export const media = { hero: "/hero.webp" as string | null };
// export const media = { hero: null as string | null };



// Services with description and types
export const services: ServiceItem[] = [
    {
        title: "MILITARY LAW",
        text: "TCC, VLC, deferments, mobilization, service, payments",
        slug: "military-law",
        seoTitle: "Military law advocate in Poltava",
        seoDescription: "Appealing VLC and TCC decisions, deferments, mobilization, payments to military personnel. Consultation of an advocate in Poltava and online throughout Ukraine.",
        details: {
            lead: "TCC, VLC, mobilization, deferments, military service, and social guarantees for military personnel.",
            itemsTitle: "What we do:",
            items: [
                "Criminal proceedings regarding AWOL",
                "appealing VLC findings and decisions",
                "support of VLC passing",
                "appealing TCC and SS decisions",
                "military registration issues",
                "obtaining and confirming the right to deferment",
                "appealing illegal mobilization",
                "conscription and military service issues",
                "discharge from military service on the grounds provided by law",
                "payments to military personnel and their family members",
                "establishing the fact of injury, disease, causal relationship",
                "appealing the command's inaction",
                "protection of the rights of military personnel during service",
                "advocate's requests and representation of interests in state bodies and military units",
                "Visit to TCC"
            ],
            btn: "EVALUATE MY SITUATION",
        },
    },
    {
        title: "CRIMINAL LAW",
        text: "Defense at all stages of criminal proceedings — from interrogation to court",
        slug: "criminal-law",
        seoTitle: "Criminal advocate in Poltava",
        seoDescription: "Defense at all stages of criminal proceedings: from interrogation to court. Consultation of an advocate in Poltava and online.",
        details: {
            lead: "Protection of the rights and interests of the client at all stages of criminal proceedings — from inspection and interrogation to court.",
            itemsTitle: "What we do:",
            items: [
                "defense during pre-trial investigation",
                "advocate's participation during interrogations and investigative actions",
                "defense of suspects and accused",
                "preparation of applications, motions, and objections",
                "appealing illegal decisions, actions, and inaction of the investigator",
                "preventive measures issues",
                "participation in court hearings",
                "building a defense strategy",
                "defense at the stage of appeal and cassation",
            ],
            btn: "GET PROTECTION",
        },
    },
    {
        title: "ADMINISTRATIVE LAW",
        text: "Art. 130 of the CCAO, appealing decisions of authorities, administrative disputes",
        slug: "administrative-law",
        seoTitle: "Administrative advocate in Poltava",
        seoDescription: "Cases under Art. 130 of the CCAO, appealing decisions of authorities, administrative disputes. Consultation of an advocate in Poltava and online.",
        details: {
            lead: "Appealing decisions of authorities, administrative offenses, and protection of citizens' rights in relations with the state.",
            itemsTitle: "What we do:",
            items: [
                "appealing resolutions and decisions of state authorities",
                "cases under Art. 130 of the CCAO",
                "appealing protocols on administrative offenses",
                "defense in cases of administrative offenses",
                "appealing decisions and actions of local self-government bodies",
                "disputes with state bodies",
                "appealing the inaction of subjects of power",
                "preparation of administrative lawsuits",
                "representation in administrative court",
                "appellate and cassation appeal",
            ],
            btn: "APPEAL THE DECISION",
        },
    },
    {
        title: "CIVIL LAW",
        text: "Debts, contracts, inheritance, property and family disputes",
        slug: "civil-law",
        seoTitle: "Civil advocate in Poltava",
        seoDescription: "Contractual disputes, debt recovery, inheritance, family and property disputes. Consultation of an advocate in Poltava and online.",
        details: {
            lead: "Protection of property and personal rights in contractual, inheritance, family, and other civil law disputes.",
            itemsTitle: "What we do:",
            items: [
                "contractual disputes",
                "debt recovery",
                "compensation for material and moral damage",
                "inheritance disputes",
                "protection of property rights",
                "division of property",
                "family and property disputes",
                "alimony",
                "determination of the child's place of residence",
                "establishment and contestation of paternity",
                "representation in courts",
                "appellate and cassation appeal",
            ],
            btn: "DISCUSS THE CASE",
        },
    },
];
