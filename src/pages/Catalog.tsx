import { useState, useMemo } from 'react';
import { Search, Filter, ChevronDown, BookOpen, Headphones, Package, Languages } from 'lucide-react';
import { useBookStore } from '../store/useBookStore';
import { Link } from 'react-router-dom';

export const Catalog = () => {
    const { filteredBooks, searchQuery, setSearchQuery } = useBookStore();
    const [selectedGenre, setSelectedGenre] = useState('All');
    const [selectedLanguage, setSelectedLanguage] = useState('All');

    const genres = ['All', 'Folklore', 'History', 'Modern Fiction', 'Poetry', 'Spirituality'];
    const languages = ['All', 'Dzongkha', 'English', 'Lhotshamkha'];

    const filtered = useMemo(() => {
        return filteredBooks.filter((book) => {
            const genreMatch = selectedGenre === 'All' || book.genres.includes(selectedGenre);
            const languageMatch = selectedLanguage === 'All' || book.language === selectedLanguage;
            return genreMatch && languageMatch;
        });
    }, [filteredBooks, selectedGenre, selectedLanguage]);

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50 dark:bg-bhutan-dark/10 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Search & Filters */}
                <div className="mb-12 space-y-6">
                    <h1 className="text-4xl font-playfair font-bold text-gray-900 dark:text-white">Literary Catalog</h1>

                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by title, author or keyword..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-bhutan-saffron outline-none dark:bg-gray-900 dark:text-white"
                            />
                        </div>

                        <div className="flex gap-4 w-full lg:w-auto">
                            <div className="relative flex-1 lg:w-48">
                                <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <select
                                    value={selectedGenre}
                                    onChange={(e) => setSelectedGenre(e.target.value)}
                                    className="w-full pl-10 pr-8 py-4 rounded-2xl border-none shadow-sm appearance-none focus:ring-2 focus:ring-bhutan-saffron outline-none dark:bg-gray-900 dark:text-white text-sm font-semibold cursor-pointer"
                                >
                                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>

                            <div className="relative flex-1 lg:w-48">
                                <Languages className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <select
                                    value={selectedLanguage}
                                    onChange={(e) => setSelectedLanguage(e.target.value)}
                                    className="w-full pl-10 pr-8 py-4 rounded-2xl border-none shadow-sm appearance-none focus:ring-2 focus:ring-bhutan-saffron outline-none dark:bg-gray-900 dark:text-white text-sm font-semibold cursor-pointer"
                                >
                                    {languages.map(l => <option key={l} value={l}>{l}</option>)}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filtered.map((book) => (
                            <Link
                                to={`/books/${book.id}`}
                                key={book.id}
                                className="group bg-white dark:bg-bhutan-dark rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                            >
                                <div className="aspect-[2/3] relative overflow-hidden">
                                    <img
                                        src={book.coverImage}
                                        alt={book.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                                        {book.formats.includes('eBook') && (
                                            <div className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm dark:bg-gray-800/90">
                                                <BookOpen className="h-4 w-4 text-bhutan-blue" />
                                            </div>
                                        )}
                                        {book.formats.includes('Audiobook') && (
                                            <div className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm dark:bg-gray-800/90">
                                                <Headphones className="h-4 w-4 text-bhutan-crimson" />
                                            </div>
                                        )}
                                        {book.formats.includes('Hardcover') && (
                                            <div className="bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm dark:bg-gray-800/90">
                                                <Package className="h-4 w-4 text-bhutan-saffron" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex gap-2 mb-3">
                                        {book.genres.slice(0, 1).map(g => (
                                            <span key={g} className="text-[10px] font-bold uppercase tracking-widest text-bhutan-saffron px-2 py-1 bg-bhutan-saffron/10 rounded">
                                                {g}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-xl font-playfair font-bold text-gray-900 dark:text-white line-clamp-1 mb-1">
                                        {book.title}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                                        {book.author}
                                    </p>
                                    <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800">
                                        <span className="text-lg font-bold text-bhutan-crimson">
                                            Nu. {book.price.hardcover || book.price.ebook || 0}
                                        </span>
                                        <span className="text-xs font-medium text-gray-400">
                                            {book.language}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="h-24 w-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search className="h-10 w-10 text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">No books found</h3>
                        <p className="text-gray-500">Try adjusting your filters or search query.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
