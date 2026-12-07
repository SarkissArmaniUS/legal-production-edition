import { z } from "zod";

export const leadSchema = z.object({
    name: z.string().trim().min(2, "Please provide your name").max(80),
    phone: z.string().trim().regex(/^\+?[\d\s()-]{9,18}$/, "Invalid phone number"),
    message: z.string().trim().max(1500).optional().default(""),
    website: z.string().max(0).optional(), // honeypot: must be empty
    consent: z.literal("on", { message: "Consent to data processing is required" })
});
export type Lead = z.infer<typeof leadSchema>;
