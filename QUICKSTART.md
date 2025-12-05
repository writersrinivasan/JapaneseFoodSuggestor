# Quick Start Guide - Japanese Food Suggester

## ⚡ 5-Minute Setup

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Step 1: Navigate to Project
```bash
cd /Users/srinivasanramanujam/Documents/AgenticAI/Test2/jp-food
```

### Step 2: Install & Run
```bash
npm install
npm run dev
```

### Step 3: Open Browser
Visit `http://localhost:3000`

✨ **You're done!** The app is now running locally.

---

## 🚀 Deployment Options

### Option A: Vercel (Easiest - 2 minutes)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Japanese Food Suggester"
   git remote add origin https://github.com/YOUR_USERNAME/jp-food.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Deploy"
   - ✅ Done! Site is live (auto-deploys on every push)

**Live URL:** `https://jp-food-<random-id>.vercel.app`

---

### Option B: Netlify (3 minutes)

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://netlify.com)
   - Drag & drop the `.next` folder
   - ✅ Your site is live

---

### Option C: GitHub Pages (Static Export)

1. **Update config:**
   ```bash
   # Edit next.config.ts
   export const output = 'export';
   export const basePath = '/jp-food';
   ```

2. **Build:**
   ```bash
   npm run build
   ```

3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Static export build"
   git push origin main
   ```

4. **Enable GitHub Pages:**
   - Go to repo settings → Pages
   - Select `main` branch, `/out` folder
   - ✅ Site live at `https://YOUR_USERNAME.github.io/jp-food`

---

## 📊 What You Get

| Feature | Included |
|---------|----------|
| Search | ✅ Real-time search |
| Filters | ✅ Category & diet |
| Favorites | ✅ localStorage persistence |
| Responsive | ✅ Mobile, tablet, desktop |
| Accessible | ✅ WCAG AA compliant |
| Images | ✅ 23 food items with photos |
| API | ✅ Optional serverless endpoint |
| SEO | ✅ Meta tags, structured data |

---

## 🎨 Customization

### Add More Foods
Edit `src/data/suggestions.json`:
```json
{
  "id": "unique-id",
  "name": "Dish Name",
  "category": "sushi",
  "diet": "vegetarian",
  "description": "Your description",
  "imageUrl": "https://...",
  "prepTime": 30,
  "difficulty": "easy",
  "ingredients": ["item1", "item2"]
}
```

### Change Colors
Edit `src/app/globals.css` or `tailwind.config.ts`:
```css
/* Change from red-600 to your color */
text-red-600 → text-blue-600
bg-red-100 → bg-blue-100
```

### Change Fonts
Edit `src/app/layout.tsx`:
```typescript
import { YourFont } from "next/font/google";
```

---

## 🧪 Testing

### Lighthouse Performance Test
```bash
npm run build
npm run start
# Open DevTools → Lighthouse → Run audit
```

### Mobile Responsiveness
```bash
npm run dev
# Open DevTools → Ctrl+Shift+M (toggle device toolbar)
```

### Accessibility
- Tab through all interactive elements ✅
- All buttons have labels ✅
- All images have alt text ✅
- Keyboard navigation works ✅

---

## 📱 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Android)

---

## 🔧 Development Commands

```bash
npm run dev        # Start dev server (auto-reload)
npm run build      # Create production build
npm run start      # Run production build
npm run lint       # Run linter (if configured)
npm run type-check # TypeScript check (if configured)
```

---

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Use different port
npm run dev -- -p 3001
```

### Images not loading
- Check `imageUrl` in `suggestions.json` is valid URL
- Use placeholder URLs from [unsplash.com](https://unsplash.com)

### Favorites not persisting
- Check browser allows localStorage
- Clear browser cache and try again
- Check DevTools Console for errors

### Build fails
```bash
# Clean and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

---

## 📚 File Reference

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main page component |
| `src/components/SearchBar.tsx` | Search functionality |
| `src/components/Filters.tsx` | Category & diet filters |
| `src/components/SuggestionCard.tsx` | Food card display |
| `src/components/FavoritesList.tsx` | Favorites modal |
| `src/hooks/useFavorites.ts` | localStorage management |
| `src/data/suggestions.json` | Food database |
| `src/types/index.ts` | TypeScript interfaces |
| `src/app/api/suggestions/route.ts` | API endpoint |

---

## 💡 Pro Tips

1. **Search Optimization**: Users can search by ingredients too
2. **Category Emojis**: Each category has an emoji prefix for UX
3. **Mobile First**: Test on mobile to ensure best experience
4. **SEO Ready**: Already has meta tags and Open Graph support
5. **Scalable**: Easy to add 100+ more dishes without perf impact

---

## 🎯 Next Steps

1. ✅ Run locally: `npm run dev`
2. ✅ Deploy to Vercel (recommended)
3. ✅ Add more food items to `suggestions.json`
4. ✅ Share with friends!

---

**Questions?** Check `README.md` for detailed documentation.

**Happy coding!** 🍜✨
