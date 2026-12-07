import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { createRemoteJWKSet, jwtVerify } from "jose";

export type AdminUser = { email: string };

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;

/** Returns the admin or null. If not configured or no token = access denied. */
export async function getAdmin(): Promise<AdminUser | null> {
    // For local development only: set in .dev.vars, NEVER set this in Cloudflare
    if (process.env.ADMIN_DEV_BYPASS === "true") return { email: "dev@local" };

    const team = process.env.CF_ACCESS_TEAM_DOMAIN;
    const aud = process.env.CF_ACCESS_AUD;
    if (!team || !aud) return null;

    const token = (await headers()).get("cf-access-jwt-assertion");
    if (!token) return null;

    try {
        jwks ??= createRemoteJWKSet(new URL(`${team}/cdn-cgi/access/certs`));
        const { payload } = await jwtVerify(token, jwks, { issuer: team, audience: aud });
        const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
        if (!email) return null;

        const allowed = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
        if (allowed.length && !allowed.includes(email)) return null;
        return { email };
    } catch {
        return null;
    }
}

/** For pages: if not an admin, shows 404 (does not reveal that the section exists). */
export async function requireAdmin(): Promise<AdminUser> {
    const admin = await getAdmin();
    if (!admin) notFound();
    return admin;
}