# 🍜 Japanese Food Suggester

A lightweight, modern web application for discovering Japanese food recommendations with filtering by category and dietary preferences. Built with Next.js, React, and Tailwind CSS.

## 🚀 Features

- **Smart Search**: Find dishes by name, description, or ingredients in real-time
- **Category Filtering**: Browse by sushi, ramen, tempura, udon, donburi, desserts, beverages, and more
- **Diet Preferences**: Filter by omnivore, vegetarian, or vegan options
- **Favorites**: Save your favorite dishes locally (stored in browser)
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Accessibility**: WCAG AA compliant with keyboard navigation and semantic HTML
- **Fast & Lightweight**: Pre-rendered static site, no backend database needed

## 📋 Requirements

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd jp-food
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   - Navigate to `http://localhost:3000`

## 📁 Project Structure

```
jp-food/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Main home page
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global Tailwind styles
│   │   └── api/
│   │       └── suggestions/
│   │           └── route.ts      # Optional: Serverless API endpoint
│   ├── components/
│   │   ├── SearchBar.tsx         # Search input component
│   │   ├── Filters.tsx           # Category & diet filter dropdowns
│   │   ├── SuggestionCard.tsx    # Individual food suggestion card
│   │   └── FavoritesList.tsx     # Modal for viewing/managing favorites
│   ├── hooks/
│   │   └── useFavorites.ts       # Custom hook for localStorage management
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   └── data/
│       └── suggestions.json      # 20+ Japanese food suggestions
├── public/                        # Static assets
├── package.json
├── next.config.ts
└── tsconfig.json
```

## 🎯 Main Components

### SearchBar
- Real-time search functionality
- Filters by food name, description, and ingredients
- Accessible text input with proper labeling

### Filters
- Category dropdown (8 categories)
- Diet preference dropdown (3 options)
- Clear filters button for easy reset

### SuggestionCard
- Displays food image, name, description
- Shows category, diet type, and difficulty badges
- Prep time and ingredient count
- Expandable ingredients list
- Add/remove favorites button

### FavoritesList
- Modal overlay showing saved favorites
- Quick removal of items
- Shows thumbnail images
- Beautiful, easy-to-scan layout

### useFavorites Hook
- Manages favorites state with localStorage
- Automatic persistence across sessions
- SSR-safe implementation

## 💾 Data Schema

Each suggestion includes:
```typescript
{
  id: string;
  name: string;
  category: 'sushi' | 'ramen' | 'tempura' | 'udon' | 'donburi' | 'dessert' | 'beverage' | 'other';
  diet: 'omnivore' | 'vegetarian' | 'vegan';
  description: string;
  imageUrl?: string;
  prepTime?: number;
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients?: string[];
}
```

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server on port 3000

# Production
npm run build            # Build for production
npm run start            # Start production server
```

## 🌐 API Endpoint (Optional)

The app includes a serverless API endpoint for dynamic suggestions:

```bash
GET /api/suggestions?category=sushi&diet=vegetarian
```

**Parameters:**
- `category` (optional): Filter by category
- `diet` (optional): Filter by diet type

**Response:**
```json
[
  {
    "id": "tonkotsu-ramen",
    "name": "Tonkotsu Ramen",
    ...
  }
]
```

## 🎨 Customization

### Adding More Foods
Edit `src/data/suggestions.json` to add more dishes:
```json
{
  "id": "your-dish",
  "name": "Your Dish Name",
  "category": "ramen",
  "diet": "vegetarian",
  "description": "Description here",
  "imageUrl": "https://...",
  "prepTime": 30,
  "difficulty": "easy",
  "ingredients": ["ingredient1", "ingredient2"]
}
```

### Styling
- **Global Styles**: Edit `src/app/globals.css`
- **Tailwind Config**: Modify `tailwind.config.ts`
- **Color Scheme**: Change Tailwind theme colors in config

### Adding Categories
Update the `Suggestion` type in `src/types/index.ts` and `CATEGORIES` constant in `src/components/Filters.tsx`.

## 🚀 Deployment

### Vercel (Recommended)
```bash
# 1. Push to GitHub
git push origin main

# 2. Import to Vercel
# Visit vercel.com → New Project → Select GitHub repo
# Auto-deploys on every push to main
```

### Netlify
```bash
npm run build
# Deploy the `.next` folder via Netlify UI or CLI
```

### GitHub Pages
```bash
# Update next.config.js
export const output = 'export';
export const basePath = '/jp-food';

npm run build
# Deploy `out/` folder to GitHub Pages
```

## ♿ Accessibility

- ✅ Semantic HTML (`<button>`, `<nav>`, `<main>`, `<article>`)
- ✅ ARIA labels for buttons and interactive elements
- ✅ Keyboard navigation support
- ✅ Color contrast ≥4.5:1 ratio
- ✅ Touch targets ≥44×44px
- ✅ Alt text on all images
- ✅ Form labels linked to inputs

**Test with Lighthouse:**
```bash
npm run build && npm run start
# Open DevTools → Lighthouse → Run audit
```

## 📱 Responsive Breakpoints

- **Mobile**: 320px+ (single column)
- **Tablet**: 768px+ (`md:` breakpoints, 2 columns)
- **Desktop**: 1024px+ (`lg:` breakpoints, 3 columns)

## 🔒 Privacy

- All favorites are stored **locally** in your browser's localStorage
- No data is sent to any server
- No analytics or tracking

## 📝 Future Enhancements (Tier 2)

- Mood-based recommendations ("I'm feeling adventurous")
- User ratings and comments
- Shareable favorite lists
- Dark mode toggle
- Multi-language support
- Database integration for dynamic content
- Social sharing features

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🍱 About

Created as a lean, MVP-first web application showcasing modern React development practices. Perfect for learning Next.js, Tailwind CSS, and building production-ready SPAs.

---

**Made with ❤️ for food lovers everywhere** 🍜🍣🍡
