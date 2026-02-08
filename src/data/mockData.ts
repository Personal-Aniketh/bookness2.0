export type BookFormat = 'eBook' | 'Audiobook' | 'Hardcover';

export interface Book {
    id: string;
    title: string;
    author: string;
    description: string;
    coverImage: string;
    genres: string[];
    formats: BookFormat[];
    price: {
        ebook?: number;
        audiobook?: number;
        hardcover?: number;
    };
    rating: number;
    reviewsCount: number;
    language: 'Dzongkha' | 'English' | 'Lhotshamkha';
    publishedDate: string;
    content?: string;
}

export interface Review {
    id: string;
    bookId: string;
    userName: string;
    userAvatar: string;
    rating: number;
    comment: string;
    date: string;
}

export const MOCK_BOOKS: Book[] = [
    {
        id: '1',
        title: 'The Hero with a Thousand Eyes',
        author: 'Karma Singye Dorji',
        description: 'A beautiful tale blending myth and modernity in the heart of the Himalayas. Follow the journey of a young man as he discovers the secrets of his ancestors.',
        coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400',
        genres: ['Folklore', 'Contemporary'],
        formats: ['eBook', 'Audiobook', 'Hardcover'],
        price: {
            ebook: 299,
            audiobook: 399,
            hardcover: 599
        },
        rating: 4.8,
        reviewsCount: 124,
        language: 'English',
        publishedDate: '2023-10-15',
        content: 'Long ago, in the mist-shrouded valleys of Bhutan, there lived a hero who could see through the eyes of every creature...'
    },
    {
        id: '2',
        title: 'Circle of Karma',
        author: 'Kunzang Choden',
        description: 'A poignant story of a woman journeying across Bhutan and Northern India, seeking to complete her ritual duties and find inner peace.',
        coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
        genres: ['Modern Fiction', 'Cultural'],
        formats: ['eBook', 'Hardcover'],
        price: {
            ebook: 349,
            hardcover: 699
        },
        rating: 4.9,
        reviewsCount: 89,
        language: 'English',
        publishedDate: '2021-05-20'
    },
    {
        id: '3',
        title: 'The Silken Knot',
        author: 'Tshering Yangdon',
        description: 'An exploration of modern Bhutanese society through the eyes of a young woman navigating tradition and change.',
        coverImage: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=400',
        genres: ['Modern Fiction', 'Poetry'],
        formats: ['eBook', 'Audiobook'],
        price: {
            ebook: 250,
            audiobook: 300
        },
        rating: 4.5,
        reviewsCount: 56,
        language: 'English',
        publishedDate: '2022-08-12'
    },
    {
        id: '4',
        title: 'Tales in Colour',
        author: 'Kunzang Choden',
        description: 'A collection of traditional Bhutanese stories passed down through generations, captured for the modern reader.',
        coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400',
        genres: ['Folklore', 'Spirituality'],
        formats: ['eBook', 'Hardcover'],
        price: {
            ebook: 199,
            hardcover: 399
        },
        rating: 4.7,
        reviewsCount: 210,
        language: 'Dzongkha',
        publishedDate: '2020-12-01'
    },
    {
        id: '5',
        title: 'Kyetsel: The Garden of Happiness',
        author: 'Karma Singye Dorji',
        description: 'A philosophical exploration of Gross National Happiness and its practical applications in modern life.',
        coverImage: 'https://images.unsplash.com/photo-1491841573634-28140fc7ced7?auto=format&fit=crop&q=80&w=400',
        genres: ['Spirituality', 'History'],
        formats: ['eBook', 'Audiobook'],
        price: {
            ebook: 499,
            audiobook: 599
        },
        rating: 4.8,
        reviewsCount: 45,
        language: 'English',
        publishedDate: '2024-01-10'
    }
];

export const MOCK_REVIEWS: Review[] = [
    {
        id: 'r1',
        bookId: '1',
        userName: 'Pema Wangmo',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pema',
        rating: 5,
        comment: 'A masterpiece! It truly captures the spirit of our mountains.',
        date: '2023-11-20'
    },
    {
        id: 'r2',
        bookId: '1',
        userName: 'Dorji Penjor',
        userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dorji',
        rating: 4,
        comment: 'Very engaging story. The descriptions are vivid.',
        date: '2023-11-25'
    }
];
