'use client';

import { Suggestion } from '@/types';
import Image from 'next/image';

interface SuggestionCardProps {
  suggestion: Suggestion;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function SuggestionCard({ suggestion, isFavorite, onToggleFavorite }: SuggestionCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 h-full flex flex-col">
      {/* Image */}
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
      <div className="flex-1 flex flex-col">
        {/* Name & Favorite Button */}
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 flex-1">{suggestion.name}</h3>
          <button
            onClick={onToggleFavorite}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className="ml-2 flex-shrink-0 text-2xl hover:scale-110 transition-transform"
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>

        {/* Category & Diet Badges */}
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-800">
            {suggestion.category}
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-100 text-green-800">
            {suggestion.diet}
          </span>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800">
            {suggestion.difficulty}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm mb-4 flex-1">{suggestion.description}</p>

        {/* Meta Info */}
        <div className="flex gap-4 text-sm text-gray-600 mb-3 flex-wrap">
          {suggestion.prepTime && (
            <div className="flex items-center gap-1">
              <span>⏱️</span>
              <span>{suggestion.prepTime} min</span>
            </div>
          )}
          {suggestion.ingredients && suggestion.ingredients.length > 0 && (
            <div className="flex items-center gap-1">
              <span>🥘</span>
              <span>{suggestion.ingredients.length} ingredients</span>
            </div>
          )}
        </div>

        {/* Ingredients List */}
        {suggestion.ingredients && suggestion.ingredients.length > 0 && (
          <details className="mt-auto">
            <summary className="cursor-pointer text-sm font-semibold text-gray-700 hover:text-gray-900">
              View ingredients
            </summary>
            <ul className="mt-2 text-sm text-gray-600 space-y-1">
              {suggestion.ingredients.map((ingredient, idx) => (
                <li key={idx} className="ml-4">
                  • {ingredient}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </article>
  );
}
