// Services content types
export interface ServiceDetails {
    lead: string;
    itemsTitle?: string;
    items: string[];
    note?: string;
    btn?: string;
}

export interface ServiceItem {
    title: string;
    text: string;
    details: ServiceDetails;
    slug: string;
    seoTitle?: string;
    seoDescription?: string;
}

export type TeamMember = {
    name: string;
    role: string;
    practice: string[];
    experience: string;
    bio: string;
    photo?: string; // например "/team/ivan.jpg"; без него показывается заглушка
};