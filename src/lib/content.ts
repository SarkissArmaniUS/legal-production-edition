import { ServiceItem } from "@/types/types";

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
    { href: "#about", label: "About" },
    { href: "#cases", label: "Cases" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contacts" },
];

export const roman = ["I", "II", "III", "IV", "V"];

export const audience = [
    {
        title: "For Individuals",
        lead: "Protection in situations where a mistake costs freedom, property, or family.",
        items: ["Legal assessment of the situation and strategy", "Military issues: TCC, VLC, deferments", "Defense in criminal proceedings", "Family, inheritance, and property disputes"],
        cta: "Describe the situation",
    }
];

export const steps = [
    { title: "Contact", text: "Call or leave a request — we will get back to you the same day." },
    { title: "Analysis", text: "We study documents, circumstances, and risks." },
    { title: "Strategy", text: "We offer an action plan, terms, and cost." },
    { title: "Result", text: "We handle the case to the decision and report at every stage." },
];

// PLACEHOLDER: replace with real cases (with client permission)
export const cases = [
    { area: "Military Law", date: "October 2026", title: "Cancellation of VLC decision", result: "Declared unfit and payments assigned" },
    { area: "Administrative Law", date: "September 2026", title: "Closing proceedings under Art. 130 of the Code of Administrative Offenses", result: "Achieved full dismissal of the case" },
    { area: "Criminal Law", date: "September 2026", title: "Change of preventive measure", result: "Achieved mitigation of preventive measure" },
    { area: "Civil Law", date: "August 2026", title: "Debt collection under a loan agreement", result: "Debt returned in full" },
];

export const stats = [
    { value: "15+", label: "years of practice" },
    { value: "500+", label: "successful cases" },
    { value: "100%", label: "confidentiality" },
];

export const trust = [
    { icon: "lock", title: "Confidentiality", text: "Everything you tell is protected by attorney-client privilege." },
    { icon: "pen", title: "Responsibility", text: "We fix obligations in the contract and report at every stage." },
    { icon: "target", title: "Individual Approach", text: "We build the strategy for your situation, not by a template." },
    { icon: "shield", title: "Complex Cases", text: "We take on non-standard cases that others refuse." },
] as const;

// PLACEHOLDER: without Review markup until real reviews are available
export const reviews = [
    { text: "Appealed the VLC decision in three weeks. Everything is clear: strategy, terms, result. Thank you for the peace of mind in the most difficult moment.", name: "Private client", meta: "Military Law · Poltava" },
    { text: "Case under Art. 130 of the Code of Administrative Offenses was closed completely. The lawyer was at every meeting, constantly in touch.", name: "Marina D.", meta: "Administrative Law · online" },
    { text: "Helped return the debt under a loan agreement. Explained every step and were in touch until the court decision.", name: "Private client", meta: "Civil Law · Dnipro" },
];

// Photo for hero: put file in /public/images and enter the path, e.g., "/images/hero.jpg". null — CSS background only.
export const media = { hero: "/hero.webp" as string | null };
// export const media = { hero: null as string | null };



// Services with description and types
export const services: ServiceItem[] = [
    {
        title: "MILITARY LAW",
        text: "TCC, VLC, deferments, mobilization, service, payments",
        details: {
            lead: "TCC, VLC, mobilization, deferments, military service, and social guarantees for military personnel.",
            itemsTitle: "What we do:",
            items: [
                "Criminal proceedings regarding unauthorized abandonment of unit (AWOL)",
                "appealing conclusions and decisions of the VLC",
                "support for passing the VLC",
                "appealing decisions of the TCC and SP",
                "military registration issues",
                "registration and confirmation of the right to deferment",
                "appealing illegal mobilization",
                "issues of conscription and military service",
                "discharge from military service on grounds provided by law",
                "payments to military personnel and their family members",
                "establishing the fact of injury, illness, causal relationship",
                "appealing the command's inaction",
                "protection of the rights of military personnel during service",
                "lawyer's requests and representation of interests in state bodies and military units",
                "Visit to the TCC"
            ],
            btn: "EVALUATE MY SITUATION",
        },
    },
    {
        title: "CRIMINAL LAW",
        text: "Defense at all stages of criminal proceedings — from interrogation to court",
        details: {
            lead: "Protection of the client's rights and interests at all stages of criminal proceedings — from inspection and interrogation to court.",
            itemsTitle: "What we do:",
            items: [
                "defense during pre-trial investigation",
                "lawyer's participation during interrogations and investigative actions",
                "defense of suspects and accused",
                "preparation of statements, motions, and objections",
                "appealing illegal decisions, actions, and inaction of the investigator",
                "issues of preventive measures",
                "participation in court hearings",
                "building a defense strategy",
                "defense at the appeal and cassation stages",
            ],
            btn: "GET PROTECTION",
        },
    },
    {
        title: "ADMINISTRATIVE LAW",
        text: "Art. 130 of the Code of Administrative Offenses, appealing decisions of authorities, administrative disputes",
        details: {
            lead: "Appealing decisions of authorities, administrative offenses, and protection of citizens' rights in relations with the state.",
            itemsTitle: "What we do:",
            items: [
                "appealing resolutions and decisions of state authorities",
                "cases under Art. 130 of the Code of Administrative Offenses",
                "appealing protocols on administrative offenses",
                "defense in cases of administrative offenses",
                "appealing decisions and actions of local self-government bodies",
                "disputes with state bodies",
                "appealing inaction of subjects of power",
                "preparation of administrative lawsuits",
                "representation in administrative court",
                "appealing at the appeal and cassation stages",
            ],
            btn: "APPEAL THE DECISION",
        },
    },
    {
        title: "CIVIL LAW",
        text: "Debts, contracts, inheritance, property and family disputes",
        details: {
            lead: "Protection of property and personal rights in contractual, inheritance, family, and other civil-law disputes.",
            itemsTitle: "What we do:",
            items: [
                "contractual disputes",
                "debt collection",
                "compensation for material and moral damage",
                "inheritance disputes",
                "protection of property rights",
                "division of property",
                "family and property disputes",
                "alimony",
                "determining the child's place of residence",
                "establishment and contestation of paternity",
                "representation in courts",
                "appealing at the appeal and cassation stages",
            ],
            btn: "DISCUSS THE CASE",
        },
    },
];