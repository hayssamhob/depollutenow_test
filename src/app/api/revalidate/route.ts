import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

/**
 * API Route: Revalidate
 * Webhook endpoint for Sanity to trigger ISR revalidation
 * Production best practice for CMS integration
 */
export async function POST(request: NextRequest) {
  try {
    // Verify webhook secret
    const secret = request.nextUrl.searchParams.get('secret');
    
    if (secret !== process.env.REVALIDATION_SECRET) {
      return NextResponse.json({ 
        message: 'Invalid secret' 
      }, { status: 401 });
    }
    
    const body = await request.json();
    
    // Revalidate specific paths or tags based on document type
    if (body.path) {
      await revalidatePath(body.path);
    }
    
    if (body.tag) {
      await revalidateTag(body.tag);
    }
    
    // Revalidate common paths
    await revalidatePath('/');
    await revalidatePath('/community');
    await revalidatePath('/resources');
    
    return NextResponse.json({ 
      revalidated: true, 
      now: Date.now() 
    });
    
  } catch (error) {
    console.error('Revalidation error:', error);
    return NextResponse.json({ 
      message: 'Error revalidating' 
    }, { status: 500 });
  }
}
