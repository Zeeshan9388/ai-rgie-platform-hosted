import { NextRequest, NextResponse } from 'next/server';

interface Document {
  id: string;
  name: string;
  size: number;
  type: string;
  projectId: string;
  status: string;
  createdAt: string;
}

export async function GET(request: NextRequest) {
  try {
    // TODO: Fetch user documents from database and storage
    const documents: Document[] = [];

    return NextResponse.json(documents);
  } catch (error) {
    console.error('Fetch documents error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch documents' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const projectId = formData.get('projectId') as string;

    if (!file) {
      return NextResponse.json(
        { error: 'File is required' },
        { status: 400 }
      );
    }

    // TODO: Upload file to Supabase storage and create document record
    const document = {
      id: `doc-${Date.now()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      projectId,
      status: 'processing',
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(document, { status: 201 });
  } catch (error) {
    console.error('Upload document error:', error);
    return NextResponse.json(
      { error: 'Failed to upload document' },
      { status: 500 }
    );
  }
}
