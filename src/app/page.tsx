'use client';

import { useState, useMemo } from 'react';
import { SearchBar } from '@/components/SearchBar';
import { Filters } from '@/components/Filters';
import { SuggestionCard } from '@/components/SuggestionCard';
import { FavoritesList } from '@/components/FavoritesList';
import { useFavorites } from '@/hooks/useFavorites';
import suggestions from '@/data/suggestions.json';
import type { Suggestion } from '@/types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [diet, setDiet] = useState<string | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const { favorites, toggleFavorite, isLoaded } = useFavorites();

  // Filter suggestions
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

  // Get favorite suggestion objects
  const favoriteSuggestions = useMemo(() => {
    return (suggestions as Suggestion[]).filter(s => favorites.includes(s.id));
  }, [favorites]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow-md z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-bold text-red-600">🍜 Japanese Food Suggester</h1>
          <button
            onClick={() => setShowFavorites(true)}
            aria-label={`View ${favorites.length} favorites`}
            className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-600 font-semibold rounded-lg hover:bg-red-200 transition"
          >
            <span className="text-2xl">❤️</span>
            <span className="hidden sm:inline">{favorites.length}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Search & Filters Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Find Your Next Meal</h2>
              <SearchBar onSearch={setSearchQuery} />
            </div>
            <Filters
              selectedCategory={category}
              selectedDiet={diet}
              onCategoryChange={setCategory}
              onDietChange={setDiet}
            />
          </div>

          {/* Results Summary */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filtered.length}</span> result{filtered.length !== 1 ? 's' : ''}
              {(searchQuery || category || diet) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setCategory(null);
                    setDiet(null);
                  }}
                  className="ml-2 text-red-600 hover:text-red-800 font-semibold underline"
                >
                  Clear filters
                </button>
              )}
            </p>
          </div>
        </div>

        {/* Suggestions Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filtered.map(s => (
              <SuggestionCard
                key={s.id}
                suggestion={s}
                isFavorite={favorites.includes(s.id)}
                onToggleFavorite={() => toggleFavorite(s.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg mb-4">🔍 No suggestions found</p>
            <p className="text-gray-400 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setCategory(null);
                setDiet(null);
              }}
              className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </main>

      {/* Favorites Modal */}
      {showFavorites && (
        <FavoritesList
          favorites={favoriteSuggestions}
          onRemove={toggleFavorite}
          onClose={() => setShowFavorites(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">🍱 Discover the flavors of Japan</p>
          <p className="text-sm text-gray-500">Made with ❤️ for food lovers everywhere</p>
        </div>
      </footer>
    </div>
  );
}
