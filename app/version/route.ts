import { NextResponse } from 'next/server';

// 版本查詢：回 build 時寫入的 git sha 與建置時間（值在 next.config.js 的 env 注入）。
export const dynamic = 'force-dynamic';

export function GET() {
  return NextResponse.json(
    {
      sha: process.env.BUILD_GIT_SHA || 'unknown',
      builtAt: process.env.BUILD_AT || 'unknown'
    },
    {
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow'
      }
    }
  );
}
