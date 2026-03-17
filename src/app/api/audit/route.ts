import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.formData();

  const payload = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    website: String(formData.get("website") ?? ""),
    notes: String(formData.get("notes") ?? ""),
    createdAt: new Date().toISOString(),
  };

  // In a real app, send this to your CRM / email provider.
  // Keeping the API route lightweight for a landing page demo.
  console.info("[audit-request]", payload);

  return NextResponse.json({ ok: true });
}

