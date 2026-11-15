import { NextResponse } from "next/server";
import { headers } from 'next/headers'
import { auth } from "@/lib/auth";
import type { NextRequest } from "next/server";
import path from "path";

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    const session = await auth.api.getSession({
        headers: await headers()
    })

    const isAuthenticated = !!session

    const isAuthPage = pathname === "/signin" || pathname === "signup"

    const isProfilePage = pathname === "/profile"

    if (isAuthenticated && isAuthPage) {
        return NextResponse.redirect(new URL("/profile", request.url))
    }

    if (!isAuthenticated && isProfilePage) {
        return NextResponse.redirect(new URL("/signin", request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        "/profile",
        "/signin",
        "/signup"
    ]
}