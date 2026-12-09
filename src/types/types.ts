export interface ServiceItem {
    title: string;
    text: string;
    slug: string;
    seoTitle?: string;
    seoDescription?: string;
    details: {
        lead: string;
        itemsTitle?: string;
        items: string[];
        btn?: string;
        note?: string;
    };
}

export interface TeamMember {
    name: string;
    role: string;
    practice: string[];
    experience: string;
    bio: string;
    photo?: string; // e.g., "/team/ivan.jpg"; without it, a placeholder is shown
}
