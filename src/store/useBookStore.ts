import { create } from 'zustand';
import { MOCK_BOOKS } from '../data/mockData';
import type { Book } from '../data/mockData';

interface BookState {
    books: Book[];
    filteredBooks: Book[];
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    filterByGenre: (genre: string) => void;
    resetFilters: () => void;
    addBook: (book: Book) => void;
}

export const useBookStore = create<BookState>((set) => ({
    books: MOCK_BOOKS,
    filteredBooks: MOCK_BOOKS,
    searchQuery: '',
    setSearchQuery: (query) => {
        set((state) => ({
            searchQuery: query,
            filteredBooks: state.books.filter((book) =>
                book.title.toLowerCase().includes(query.toLowerCase()) ||
                book.author.toLowerCase().includes(query.toLowerCase())
            ),
        }));
    },
    filterByGenre: (genre) => {
        set((state) => ({
            filteredBooks: genre === 'All'
                ? state.books
                : state.books.filter((book) => book.genres.includes(genre)),
        }));
    },
    resetFilters: () => {
        set((state) => ({
            filteredBooks: state.books,
            searchQuery: '',
        }));
    },
    addBook: (book) => {
        set((state) => ({
            books: [book, ...state.books],
            filteredBooks: [book, ...state.filteredBooks],
        }));
    },
}));
