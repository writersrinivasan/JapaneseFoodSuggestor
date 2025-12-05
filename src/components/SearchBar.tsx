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
