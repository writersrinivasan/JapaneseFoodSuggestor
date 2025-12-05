import { NextRequest, NextResponse } from 'next/server';
import suggestions from '@/data/suggestions.json';
import type { Suggestion } from '@/types';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category');
  const diet = searchParams.get('diet');

  try {
    let filtered = (suggestions as Suggestion[]);

    if (category) {
      filtered = filtered.filter(s => s.category === category);
    }

    if (diet) {
      filtered = filtered.filter(s => s.diet === diet);
    }

    return NextResponse.json(filtered.slice(0, 5));
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch suggestions' },
      { status: 500 }
    );
  }
}
