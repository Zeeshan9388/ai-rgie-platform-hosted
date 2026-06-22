import { NextRequest, NextResponse } from 'next/server';

interface Invoice {
  id: string;
  amount: number;
  status: string;
  createdAt: string;
}

export async function GET(request: NextRequest) {
  try {
    // TODO: Fetch user invoices from Stripe/database
    const invoices: Invoice[] = [];

    return NextResponse.json(invoices);
  } catch (error) {
    console.error('Fetch invoices error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch invoices' },
      { status: 500 }
    );
  }
}
