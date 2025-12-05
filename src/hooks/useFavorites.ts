'use client';

import { useState, useEffect } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load on mount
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
