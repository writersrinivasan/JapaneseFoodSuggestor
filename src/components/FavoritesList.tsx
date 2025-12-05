'use client';

import { Suggestion } from '@/types';
import { SuggestionCard } from './SuggestionCard';
import Image from 'next/image';

interface FavoritesListProps {
  favorites: Suggestion[];
  onRemove: (id: string) => void;
  onClose: () => void;
}

export function FavoritesList({ favorites, onRemove, onClose }: FavoritesListProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-2 border-gray-200 p-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">❤️ My Favorites</h2>
          <button
            onClick={onClose}
            aria-label="Close favorites"
            className="text-3xl text-gray-500 hover:text-gray-700 transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          {favorites.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">No favorites yet!</p>
              <p className="text-gray-500">Start adding your favorite Japanese foods 🍜</p>
            </div>
          ) : (
            <div className="space-y-4">
              {favorites.map(suggestion => (
                <div key={suggestion.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                  {/* Thumbnail */}
                  {suggestion.imageUrl && (
                    <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
                      <Image
                        src={suggestion.imageUrl}
                        alt={suggestion.name}
                        fill
                        className="object-cover"
                        sizes="100px"
                      />
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">{suggestion.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{suggestion.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-blue-100 text-blue-800">
                        {suggestion.category}
                      </span>
                      <span className="text-xs font-semibold px-2 py-1 rounded bg-green-100 text-green-800">
                        {suggestion.diet}
                      </span>
                    </div>
                    <button
                      onClick={() => onRemove(suggestion.id)}
                      className="text-sm font-semibold text-red-600 hover:text-red-800 transition"
                    >
                      Remove from favorites
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
