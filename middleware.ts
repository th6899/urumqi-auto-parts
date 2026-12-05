import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "ccwu_admin_session";

function fromBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

async function isValidSession(token: string | undefined) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!token || !secret) return false;
  const [expiresAt, signature] = token.split(".");
  const expiry = Number(expiresAt);
  if (!Number.isFinite(expiry) || expiry <= Date.now() || !signature) return false;
  try {
    const key = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );
    return await crypto.subtle.verify("HMAC", key, fromBase64Url(signature), new TextEncoder().encode(expiresAt));
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const method = request.method.toUpperCase();
  const isAdminPage = path === "/admin" || path.startsWith("/admin/");
  const isInquiryPrivate = path === "/api/inquiries" && method !== "POST";
  const isUploadPrivate = path === "/api/upload";
  const isPublicInquirySubmit = path === "/api/inquiries" && method === "POST";
  const isApiMutation =
    path.startsWith("/api/") &&
    !path.startsWith("/api/admin/") &&
    !isPublicInquirySubmit &&
    !["GET", "HEAD", "OPTIONS"].includes(method);
  const requiresAuth = isAdminPage || isInquiryPrivate || isUploadPrivate || isApiMutation;

  if (!requiresAuth) return NextResponse.next();
  const valid = await isValidSession(request.cookies.get(COOKIE_NAME)?.value);
  if (valid) return NextResponse.next();

  if (path.startsWith("/api/")) return NextResponse.json({ error: "需要管理员登录" }, { status: 401 });
  const loginUrl = new URL("/admin-login", request.url);
  loginUrl.searchParams.set("next", path);
  return NextResponse.redirect(loginUrl);
}

export const config = { matcher: ["/admin/:path*", "/api/:path*"] };
