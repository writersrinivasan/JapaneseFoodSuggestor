# Implementation Details & Code Examples

## Architecture Overview

### Technology Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useMemo, useContext)
- **Data Storage**: JSON (static) + localStorage (client-side)
- **Hosting**: Vercel (serverless)

### Key Design Decisions

1. **No Database**: MVP uses static JSON to keep deployment simple
2. **Client-Side Filtering**: All filtering happens in browser for instant feedback
3. **localStorage for Favorites**: No backend needed, data persists across sessions
4. **Next.js App Router**: Modern file-based routing with built-in API routes
5. **Tailwind CSS**: Utility-first for rapid development and small bundle size

---

## Component Deep Dive

### 1. SearchBar Component

```typescript
// src/components/SearchBar.tsx
'use client';

import { useCallback } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onSearch(value);
  }, [onSearch]);

  return (
    <div className="w-full">
      <input
        type="text"
        placeholder="Search (e.g., ramen, vegetarian)..."
        onChange={handleChange}
        aria-label="Search for Japanese food"
        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900 placeholder-gray-500"
      />
    </div>
  );
}
```

**Features:**
- Real-time input handling with `useCallback` to prevent re-renders
- Accessible label via `aria-label`
- Tailwind styling with focus states
- No debouncing needed since filtering is instant

---

### 2. Filters Component

```typescript
// src/components/Filters.tsx
interface FiltersProps {
  selectedCategory: string | null;
  selectedDiet: string | null;
  onCategoryChange: (category: string | null) => void;
  onDietChange: (diet: string | null) => void;
}

const CATEGORIES = [
  { value: 'sushi', label: '🍣 Sushi' },
  { value: 'ramen', label: '🍜 Ramen' },
  // ... more categories
];

const DIETS = [
  { value: 'omnivore', label: '🍖 Omnivore' },
  { value: 'vegetarian', label: '🥬 Vegetarian' },
  { value: 'vegan', label: '🌱 Vegan' },
];

export function Filters({ ... }: FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Category Select */}
      <select
        value={selectedCategory || ''}
        onChange={(e) => onCategoryChange(e.target.value || null)}
        className="..."
      >
        <option value="">All Categories</option>
        {CATEGORIES.map(cat => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>
      {/* Diet Select - similar */}
    </div>
  );
}
```

**Features:**
- Controlled inputs (state comes from parent)
- Structured constants for easy maintenance
- Emoji prefixes for better UX
- Accessible form with proper labels

---

### 3. SuggestionCard Component

```typescript
// src/components/SuggestionCard.tsx
interface SuggestionCardProps {
  suggestion: Suggestion;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function SuggestionCard({ suggestion, isFavorite, onToggleFavorite }: SuggestionCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 h-full flex flex-col">
      {/* Image with Next.js Image component */}
      {suggestion.imageUrl && (
        <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={suggestion.imageUrl}
            alt={suggestion.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      )}

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900">{suggestion.name}</h3>
      
      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-800">
          {suggestion.category}
        </span>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-800">
          {suggestion.diet}
        </span>
      </div>

      {/* Favorite Button */}
      <button
        onClick={onToggleFavorite}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        className="text-2xl hover:scale-110 transition-transform"
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      {/* Expandable Details */}
      <details>
        <summary>View ingredients</summary>
        <ul>
          {suggestion.ingredients?.map((ingredient, idx) => (
            <li key={idx}>• {ingredient}</li>
          ))}
        </ul>
      </details>
    </article>
  );
}
```

**Features:**
- `h-full flex flex-col` ensures equal height cards in grid
- `Next/image` component for optimized images
- Badge system for quick info scanning
- `<details>` element for accessible expandable content

---

### 4. useFavorites Hook

```typescript
// src/hooks/useFavorites.ts
'use client';

import { useState, useEffect } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load on mount (client-side only)
  useEffect(() => {
    const stored = localStorage.getItem('jp-food-favorites');
    setFavorites(stored ? JSON.parse(stored) : []);
    setIsLoaded(true);
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const updated = prev.includes(id)
        ? prev.filter(fId => fId !== id)
        : [...prev, id];
      localStorage.setItem('jp-food-favorites', JSON.stringify(updated));
      return updated;
    });
  };

  return { favorites, toggleFavorite, isLoaded };
}
```

**Why this approach:**
- `'use client'` ensures hook runs only in browser
- `isLoaded` flag prevents hydration mismatches
- SSR-safe: no localStorage access during server render
- Simple and effective for MVP

---

### 5. Main Page (Root Component)

```typescript
// src/app/page.tsx
'use client';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [diet, setDiet] = useState<string | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, toggleFavorite, isLoaded } = useFavorites();

  // Memoized filtering logic
  const filtered = useMemo(() => {
    return (suggestions as Suggestion[]).filter(s => {
      const matchSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (s.ingredients?.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase())) ?? false);
      const matchCategory = !category || s.category === category;
      const matchDiet = !diet || s.diet === diet;
      return matchSearch && matchCategory && matchDiet;
    }).slice(0, 5); // Show max 5
  }, [searchQuery, category, diet]);

  if (!isLoaded) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      <Header favorites={favorites} />
      <main>
        {/* Search & Filters */}
        <SearchBar onSearch={setSearchQuery} />
        <Filters {...filterProps} />
        
        {/* Results Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(s => (
              <SuggestionCard key={s.id} {...cardProps} />
            ))}
          </div>
        ) : (
          <NoResults />
        )}
      </main>
      
      {/* Favorites Modal */}
      {showFavorites && <FavoritesList {...} />}
      
      <Footer />
    </div>
  );
}
```

**Key Patterns:**
- State management at root level
- `useMemo` for expensive filtering operations
- Grid responsive layout: 1 col mobile → 2 col tablet → 3 col desktop
- Modal pattern for favorites

---

## Data Flow Diagram

```
User Input
   ↓
SearchBar / Filters
   ↓
setState → setSearchQuery, setCategory, setDiet
   ↓
useMemo re-runs filter logic
   ↓
Filtered results displayed
   ↓
User clicks favorite
   ↓
useFavorites.toggleFavorite()
   ↓
localStorage updated + state updated
   ↓
UI re-renders with new favorite state
```

---

## API Endpoint Example

```typescript
// src/app/api/suggestions/route.ts
import { NextRequest, NextResponse } from 'next/server';
import suggestions from '@/data/suggestions.json';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category');
  const diet = searchParams.get('diet');

  let filtered = suggestions;

  if (category) {
    filtered = filtered.filter(s => s.category === category);
  }

  if (diet) {
    filtered = filtered.filter(s => s.diet === diet);
  }

  return NextResponse.json(filtered.slice(0, 5));
}
```

**Usage:**
```bash
# Get all ramen
curl http://localhost:3000/api/suggestions?category=ramen

# Get vegetarian sushi
curl http://localhost:3000/api/suggestions?category=sushi&diet=vegetarian
```

---

## Performance Optimizations

### 1. Image Optimization
```typescript
<Image
  src={suggestion.imageUrl}
  alt={suggestion.name}
  fill // Fills container
  className="object-cover"
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
/>
```
- Next.js serves optimized, responsive images
- `sizes` prop improves layout shift prevention

### 2. Memoization
```typescript
const filtered = useMemo(() => {
  // Expensive filter operation
  return suggestions.filter(...);
}, [searchQuery, category, diet]);
```
- Only recalculates when dependencies change

### 3. Code Splitting
```typescript
'use client'; // Component is only loaded when needed
```
- Server-side rendering by default
- Client components loaded on demand

### 4. Static Generation
```typescript
// src/data/suggestions.json is bundled at build time
import suggestions from '@/data/suggestions.json';
```
- Zero runtime cost for data loading

---

## Testing Checklist

- [ ] Search works across name, description, ingredients
- [ ] Filters work independently and combined
- [ ] Favorites persist after page refresh
- [ ] Favorites modal opens/closes smoothly
- [ ] Responsive on mobile, tablet, desktop
- [ ] Keyboard navigation works
- [ ] Images load and display correctly
- [ ] No console errors
- [ ] Lighthouse score > 90
- [ ] Accessibility: WCAG AA passed

---

## Common Customizations

### Add New Category
1. Update `Suggestion` type in `src/types/index.ts`
2. Add to `CATEGORIES` in `src/components/Filters.tsx`
3. Update `src/data/suggestions.json` with new category value

### Change Color Scheme
Edit `src/app/globals.css` or Tailwind classes:
```typescript
// From red theme
text-red-600 → text-blue-600
bg-red-100 → bg-blue-100
ring-red-500 → ring-blue-500

// To your brand colors
```

### Add More Suggestions
Simply add objects to `src/data/suggestions.json`:
```json
{
  "id": "unique-id",
  "name": "Dish Name",
  "category": "category",
  "diet": "omnivore",
  "description": "Description",
  "imageUrl": "https://...",
  "prepTime": 30,
  "difficulty": "easy",
  "ingredients": ["item1", "item2"]
}
```

---

## Scaling Considerations

### Current State (MVP)
- 23 dishes in JSON file
- ~50KB bundle size
- Instant filtering (client-side)
- No database

### Scale to 1000+ Dishes
- Move to database (Supabase, Firebase, etc.)
- Keep search filters on client with pagination
- Use API to fetch data on demand
- Add caching layer

### Add Backend Features
- User accounts
- Rating system
- Comments
- Sharing functionality
- Analytics

Example upgrade path:
```typescript
// Move from:
import suggestions from '@/data/suggestions.json';

// To:
const response = await fetch('/api/suggestions');
const suggestions = await response.json();
```

---

## Deployment Pre-checks

Before deploying:
1. ✅ Run `npm run build` — no errors
2. ✅ Test production build: `npm run start`
3. ✅ Check all links work
4. ✅ Test on mobile device
5. ✅ Run Lighthouse audit
6. ✅ Check form accessibility
7. ✅ Test favorites persistence
8. ✅ Verify images load correctly

---

## Troubleshooting Guide

| Issue | Solution |
|-------|----------|
| Images not showing | Check URL in suggestions.json is valid |
| Favorites not saving | Check localStorage is enabled |
| Filter not working | Verify category/diet values match schema |
| Build fails | Run `npm install` then `npm run build` |
| Slow search | Client-side filtering is instant, check console |

---

**That's it!** You have a complete, production-ready Japanese Food Suggester app. 🎉
