export interface Suggestion {
  id: string;
  name: string;
  category: 'sushi' | 'ramen' | 'tempura' | 'udon' | 'donburi' | 'dessert' | 'beverage' | 'other';
  diet: 'omnivore' | 'vegetarian' | 'vegan';
  description: string;
  imageUrl?: string;
  prepTime?: number; // minutes
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients?: string[];
}
