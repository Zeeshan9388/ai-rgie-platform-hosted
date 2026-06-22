import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // TODO: Calculate and fetch dashboard statistics
    const stats = {
      totalDocuments: 0,
      totalProjects: 0,
      activeConversations: 0,
      storageUsed: 0,
      storageLimit: 104857600, // 100MB default
      apiCallsUsed: 0,
      apiCallsLimit: 10000,
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Fetch stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
