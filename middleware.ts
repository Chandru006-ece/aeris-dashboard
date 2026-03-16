import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    // In demo mode (no Supabase configured), allow all access
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl || !supabaseUrl.startsWith("https://")) {
        return NextResponse.next();
    }

    // Check for Supabase auth cookie
    const hasAuthCookie = request.cookies.getAll().some(
        (cookie) => cookie.name.startsWith("sb-") && cookie.name.endsWith("-auth-token")
    );

    const isLoginPage = request.nextUrl.pathname === "/login";
    const isApiRoute = request.nextUrl.pathname.startsWith("/api");

    // Allow API routes and login page
    if (isApiRoute || isLoginPage) {
        return NextResponse.next();
    }

    // Redirect to login if no auth cookie
    if (!hasAuthCookie) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization)
         * - favicon.ico
         * - public folder
         */
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    ],
};
