import { NextResponse } from 'next/server'

// Demo mode - no authentication callback needed
export async function GET(request: Request) {
  // Redirect ke dashboard
  return NextResponse.redirect(new URL('/dashboard', request.url))
}
