import { NextRequest, NextResponse } from "next/server";
import { addResponse, getResponses } from "@/lib/store";

export async function GET(req: NextRequest) {
  const key = req.headers.get("x-admin-key");
  if (!process.env.ADMIN_PASSWORD || key !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  }
  const responses = await getResponses();
  return NextResponse.json({ responses });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { to, date, time, activity, note } = body ?? {};

  if (!date || !time || !activity) {
    return NextResponse.json(
      { error: "Tarih, saat ve aktivite zorunlu." },
      { status: 400 }
    );
  }

  const entry = await addResponse({
    to: typeof to === "string" ? to.slice(0, 60) : null,
    date: String(date).slice(0, 40),
    time: String(time).slice(0, 20),
    activity: String(activity).slice(0, 200),
    note: typeof note === "string" ? note.slice(0, 500) : "",
  });

  return NextResponse.json({ ok: true, entry }, { status: 201 });
}
