import { requireAdmin } from "@/lib/adminAuth";

export default async function AdminHome() {
    const admin = await requireAdmin();
    return <p className="text-muted">Logged in as: {admin.email}</p>;
}