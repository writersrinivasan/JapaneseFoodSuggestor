'use client';

interface FiltersProps {
  selectedCategory: string | null;
  selectedDiet: string | null;
  onCategoryChange: (category: string | null) => void;
  onDietChange: (diet: string | null) => void;
}

const CATEGORIES = [
  { value: 'sushi', label: '🍣 Sushi' },
  { value: 'ramen', label: '🍜 Ramen' },
  { value: 'tempura', label: '🍤 Tempura' },
  { value: 'udon', label: '🍝 Udon' },
  { value: 'donburi', label: '🍚 Donburi' },
  { value: 'dessert', label: '🍡 Dessert' },
  { value: 'beverage', label: '🍶 Beverage' },
  { value: 'other', label: '🍽️ Other' },
];

const DIETS = [
  { value: 'omnivore', label: '🍖 Omnivore' },
  { value: 'vegetarian', label: '🥬 Vegetarian' },
  { value: 'vegan', label: '🌱 Vegan' },
];

export function Filters({ selectedCategory, selectedDiet, onCategoryChange, onDietChange }: FiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Category Filter */}
      <div className="flex-1">
        <label htmlFor="category-select" className="block text-sm font-semibold text-gray-700 mb-2">
          Category
        </label>
        <select
          id="category-select"
          value={selectedCategory || ''}
          onChange={(e) => onCategoryChange(e.target.value || null)}
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900 bg-white cursor-pointer"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Diet Filter */}
      <div className="flex-1">
        <label htmlFor="diet-select" className="block text-sm font-semibold text-gray-700 mb-2">
          Diet
        </label>
        <select
          id="diet-select"
          value={selectedDiet || ''}
          onChange={(e) => onDietChange(e.target.value || null)}
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-gray-900 bg-white cursor-pointer"
        >
          <option value="">All Diets</option>
          {DIETS.map(diet => (
            <option key={diet.value} value={diet.value}>
              {diet.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
