import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // In a simple implementation, logout is handled client-side
    // This endpoint can be used for cleanup or logging
    
    return NextResponse.json({ 
      success: true, 
      message: 'Logged out successfully' 
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    );
  }
}