// Importing the necessary modules 
import { NextResponse, NextRequest } from "next/server";

// Creating the middleware 
export function middleware(request: NextRequest) {
    // Getting the cookie 
    const banditAppCookie = request.cookies.get("banditAppCookie")?.value;
    const { pathname } = request.nextUrl;

    // setting the path 
    const isAuthPage = pathname === "/login" || pathname === "/register";
    const isApiRoute = pathname.startsWith("/api");
    const isPublicApiRoute =
        pathname.startsWith("/api/auth/login") ||
        pathname.startsWith("/api/auth/register");

    // Protect private API routes with 401 JSON instead of a page redirect
    if (isApiRoute && !isPublicApiRoute && !banditAppCookie) {
        // return NextResponse.json(
        //     { status: "error", message: "Unauthorized" },
        //     { status: 401 }
        // );
        return NextResponse.redirect(new URL("/login", request.url)); 
    }

    // Logged-in users shouldn't stay on /login or /register
    if (isAuthPage && banditAppCookie) {
        return NextResponse.redirect(new URL("/api/dashboard", request.url));
    }

    // Returnig the next response 
    return NextResponse.next();
}

// Exporting the config data for the url 
export const config = {
    matcher: ["/api/:path*", "/login", "/register"],
};