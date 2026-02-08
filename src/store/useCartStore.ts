import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Book, BookFormat } from '../data/mockData';

interface CartItem {
    book: Book;
    format: BookFormat;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addItem: (book: Book, format: BookFormat) => void;
    removeItem: (bookId: string, format: BookFormat) => void;
    updateQuantity: (bookId: string, format: BookFormat, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (book, format) => {
                const items = get().items;
                const existingItem = items.find(
                    (item) => item.book.id === book.id && item.format === format
                );

                if (existingItem) {
                    set({
                        items: items.map((item) =>
                            item.book.id === book.id && item.format === format
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        ),
                    });
                } else {
                    set({ items: [...items, { book, format, quantity: 1 }] });
                }
            },
            removeItem: (bookId, format) => {
                set({
                    items: get().items.filter(
                        (item) => !(item.book.id === bookId && item.format === format)
                    ),
                });
            },
            updateQuantity: (bookId, format, quantity) => {
                set({
                    items: get().items.map((item) =>
                        item.book.id === bookId && item.format === format
                            ? { ...item, quantity }
                            : item
                    ),
                });
            },
            clearCart: () => set({ items: [] }),
        }),
        {
            name: 'booknese-cart',
        }
    )
);
