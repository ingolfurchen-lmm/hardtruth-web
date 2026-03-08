import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Quote, Theme } from '../types';
import rawQuotes from '../assets/quotes.json';

// Enrich quotes with IDs
const quotes: Quote[] = rawQuotes.map((q, index) => ({
  ...q,
  id: `q-${index}`,
}));

interface Note {
  id: string;
  text: string;
  author?: string;
  createdAt: number;
}

interface State {
  quotes: Quote[];
  favorites: string[];
  likes: Record<string, number>; // Map of quote ID to like count
  notes: Note[]; // User notes
  theme: Theme;
  currentQuoteId: string | null;
  history: string[]; // Stack of viewed quote IDs
  
  // Actions
  toggleFavorite: (id: string) => void;
  nextQuote: () => void;
  prevQuote: () => void;
  setQuote: (id: string) => void;
  getRandomQuote: () => Quote;
  setTheme: (theme: Theme) => void;
  addNote: (text: string, author?: string) => void;
  deleteNote: (id: string) => void;
}

export const useStore = create<State>()(
  persist(
    (set, get) => {
      // Initialize likes with random values (30-300)
      const initialLikes: Record<string, number> = {};
      quotes.forEach(q => {
        initialLikes[q.id] = Math.floor(Math.random() * (300 - 30 + 1)) + 30;
      });

      // Pick a random start quote
      const startQuote = quotes[Math.floor(Math.random() * quotes.length)];

      return {
        quotes: quotes,
        favorites: [],
        likes: initialLikes,
        notes: [],
        theme: 'dark',
        currentQuoteId: startQuote.id,
        history: [],

        toggleFavorite: (id) => set((state) => {
          const isFavorite = state.favorites.includes(id);
          return {
            favorites: isFavorite
              ? state.favorites.filter((fav) => fav !== id)
              : [...state.favorites, id],
          };
        }),

        nextQuote: () => {
          const { quotes, currentQuoteId } = get();
          
          let nextQuote;
          do {
             const randomIndex = Math.floor(Math.random() * quotes.length);
             nextQuote = quotes[randomIndex];
          } while (nextQuote.id === currentQuoteId && quotes.length > 1);

          set((state) => ({
            currentQuoteId: nextQuote.id,
            history: [...state.history, currentQuoteId!].filter(Boolean)
          }));
        },

        prevQuote: () => {
          const { history } = get();
          if (history.length === 0) return;

          const previousId = history[history.length - 1];
          set((state) => ({
            currentQuoteId: previousId,
            history: state.history.slice(0, -1),
          }));
        },

        setQuote: (id) => set({ currentQuoteId: id }),

        getRandomQuote: () => {
          const randomIndex = Math.floor(Math.random() * quotes.length);
          return quotes[randomIndex];
        },

        setTheme: (theme) => set({ theme }),

        addNote: (text, author) => set((state) => ({
          notes: [
            { id: Date.now().toString(), text, author, createdAt: Date.now() },
            ...state.notes
          ]
        })),

        deleteNote: (id) => set((state) => ({
          notes: state.notes.filter(n => n.id !== id)
        })),
      };
    },
    {
      name: 'hardtruth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        favorites: state.favorites,
        likes: state.likes, 
        notes: state.notes,
        theme: state.theme
      }),
    }
  )
);
