import { ArrowLeft, Sun, Moon, Type, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { MOCK_BOOKS } from '../data/mockData';
import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export const Reader = () => {
    const { id } = useParams();
    const book = MOCK_BOOKS.find((b) => b.id === id);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [fontSize, setFontSize] = useState(18);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const winScroll = document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            setProgress(scrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!book) return <div className="pt-24 text-center">Book not found.</div>;

    return (
        <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-bhutan-dark text-gray-300' : 'bg-[#FDFCF0] text-gray-800'}`}>
            {/* Reader Nav */}
            <nav className={`fixed top-0 w-full z-50 border-b flex justify-between items-center px-6 h-16 ${isDarkMode ? 'bg-bhutan-dark/95 border-gray-800' : 'bg-[#FDFCF0]/95 border-gray-200'}`}>
                <div className="flex items-center space-x-4">
                    <Link to="/reader" className="p-2 hover:bg-black/5 rounded-full">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="hidden md:block">
                        <h1 className="font-playfair font-bold text-sm line-clamp-1">{book.title}</h1>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-inter">By {book.author}</p>
                    </div>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 mr-4 bg-black/5 p-1 rounded-lg">
                        <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="p-2 hover:bg-white/10 rounded">
                            <Type className="h-4 w-4 transform scale-75" />
                        </button>
                        <span className="text-xs font-bold w-6 text-center">{fontSize}</span>
                        <button onClick={() => setFontSize(Math.min(30, fontSize + 2))} className="p-2 hover:bg-white/10 rounded">
                            <Type className="h-4 w-4" />
                        </button>
                    </div>
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 hover:bg-black/5 rounded-full">
                        {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </button>
                    <button className="bg-bhutan-saffron text-white p-2 rounded-full hidden sm:block">
                        <Bookmark className="h-5 w-5" />
                    </button>
                </div>
            </nav>

            {/* Reading Content */}
            <main className="max-w-3xl mx-auto px-6 pt-32 pb-24 font-inter leading-relaxed space-y-8" style={{ fontSize: `${fontSize}px` }}>
                <header className="mb-20 text-center">
                    <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">{book.title}</h1>
                    <div className="w-20 h-1 bg-bhutan-saffron mx-auto mb-6" />
                    <p className="text-xl italic text-gray-400">Chapter I: The Awakening</p>
                </header>

                <p>
                    The morning mist clung to the cedar forests of Punakha like a silken khadhar. Young Tashi sat by the river,
                    the glacial waters of the Mo Chhu rushing past with a symphony of secrets. He had heard the elders speak
                    of the Hidden Valley, a place where time stood still and the stories of the ancestors remained etched
                    in the very stones.
                </p>

                <p>
                    "Patience," his grandfather would always say, turning his prayer wheel in slow, rhythmic circles.
                    "The wisdom of the mountains is not found in the summit, but in the journey through the clouds."
                    Today, the clouds seemed lower than usual, almost touching the golden roofs of the Dzong.
                </p>

                {/* Mocking long content */}
                {[...Array(10)].map((_, i) => (
                    <p key={i}>
                        The path ahead was winding and steep, shaded by rhododendrons in vibrant shades of crimson and white.
                        Every step took him further from the familiar comforts of his village, deeper into the heart of the
                        wilderness. He carried with him nothing but a small bag of parched rice, a flask of butter tea,
                        and the unwavering belief that his destiny lay beyond the next ridge.
                    </p>
                ))}
            </main>

            {/* Progress Bar */}
            <div className="fixed bottom-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 z-50">
                <div className="h-full bg-bhutan-saffron transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>

            {/* Reader Footer Controls */}
            <div className={`fixed bottom-0 w-full h-16 border-t px-6 flex justify-between items-center backdrop-blur-md ${isDarkMode ? 'bg-bhutan-dark/95 border-gray-800' : 'bg-[#FDFCF0]/95 border-gray-200'}`}>
                <button className="flex items-center space-x-2 text-sm font-bold opacity-50">
                    <ChevronLeft className="h-5 w-5" />
                    <span>Previous</span>
                </button>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest font-inter">Page 1 of 42</span>
                <button className="flex items-center space-x-2 text-sm font-bold text-bhutan-saffron">
                    <span>Next Chapter</span>
                    <ChevronRight className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};
