import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/adminAuth";

export async function GET() {
    const admin = await getAdmin();
    if (!admin) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    return NextResponse.json({ email: admin.email });
}