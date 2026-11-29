import { NextResponse } from "next/server";
import {
  createAdminToken,
  getAdminCookieConfig,
  getClearAdminCookieConfig,
  verifyAdminCredentials,
} from "@/lib/auth";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const attemptsByIp = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (attemptsByIp.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  attemptsByIp.set(ip, recent);
  return recent.length >= MAX_ATTEMPTS;
}

function recordFailedAttempt(ip: string) {
  const now = Date.now();
  const recent = (attemptsByIp.get(ip) || []).filter((ts) => now - ts < WINDOW_MS);
  recent.push(now);
  attemptsByIp.set(ip, recent);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait 15 minutes before trying again." },
      { status: 429, headers: { "Retry-After": "900" } },
    );
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = String(body.email || "");
    const password = String(body.password || "");

    if (!verifyAdminCredentials(email, password)) {
      recordFailedAttempt(ip);
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    attemptsByIp.delete(ip);
    const token = createAdminToken(email.trim().toLowerCase());
    const response = NextResponse.json({ ok: true });
    response.cookies.set(getAdminCookieConfig(token));
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getClearAdminCookieConfig());
  return response;
}
