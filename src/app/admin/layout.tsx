import type { Metadata } from "next";
import { requireAdmin } from "@/lib/adminAuth";

export const metadata: Metadata = { title: "Admin Panel", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const admin = await requireAdmin();
    return (
        <div className="mx-auto max-w-5xl px-6 py-10">
            <header className="flex items-center justify-between border-b border-line pb-4">
                <p className="eyebrow">Admin Panel</p>
                <p className="text-sm text-muted">{admin.email}</p>
            </header>
            <div className="mt-8">{children}</div>
        </div>
    );
}