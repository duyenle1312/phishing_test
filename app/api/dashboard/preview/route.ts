import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/dashboardAuth";
import { buildTrackingUrl, renderTemplate } from "@/lib/renderTemplate";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const templateId = Number(searchParams.get("id"));
  const email = searchParams.get("email")?.trim() || "sample.recipient@rilaglobal.com";
  const name = searchParams.get("name")?.trim() || "there";

  if (!Number.isInteger(templateId) || templateId <= 0) {
    return NextResponse.json({ error: "Invalid template id." }, { status: 400 });
  }

  try {
    const html = renderTemplate(templateId, {
      trackingUrl: buildTrackingUrl(templateId, email),
      name,
      email,
    });
    return new NextResponse(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Render failed." },
      { status: 400 },
    );
  }
}
