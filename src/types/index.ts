export interface Quote {
  id: string;
  text: string;
  name: string; // Author name, usually Donald J. Trump
  source: string;
  year: string;
}

export type Theme = 'dark' | 'light' | 'american';

export interface UserData {
  favorites: string[]; // Array of Quote IDs
  theme: Theme; 
  viewedQuotes: string[]; // History
}

export type SwipeDirection = 'up' | 'down' | 'left' | 'right' | null;
