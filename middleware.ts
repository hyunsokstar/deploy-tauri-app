// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // /api로 시작하는 요청을 /personal/api로 리다이렉트
    if (request.nextUrl.pathname.startsWith('/api')) {
        const url = request.nextUrl.clone();
        url.pathname = '/personal' + url.pathname;
        return NextResponse.rewrite(url);
    }
}

export const config = {
    matcher: '/api/:path*',
};