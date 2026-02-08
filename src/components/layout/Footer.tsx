import { Github, Twitter, Instagram, Shell } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 dark:bg-bhutan-dark dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <Shell className="h-6 w-6 text-bhutan-saffron" />
                            <span className="text-xl font-playfair font-bold text-bhutan-crimson dark:text-bhutan-saffron">
                                Booknese
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Preserving Bhutan’s soul through stories. The first dedicated digital home for Bhutanese authors and readers.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                            Explore
                        </h3>
                        <ul className="space-y-2">
                            <li><a href="/books" className="text-sm text-gray-500 hover:text-bhutan-saffron dark:text-gray-400 font-inter">All Books</a></li>
                            <li><a href="/catalog?genre=Folklore" className="text-sm text-gray-500 hover:text-bhutan-saffron dark:text-gray-400 font-inter">Folklore</a></li>
                            <li><a href="/catalog?genre=Contemporary" className="text-sm text-gray-500 hover:text-bhutan-saffron dark:text-gray-400 font-inter">Modern Classics</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                            Community
                        </h3>
                        <ul className="space-y-2">
                            <li><a href="/author" className="text-sm text-gray-500 hover:text-bhutan-saffron dark:text-gray-400 font-inter">Become an Author</a></li>
                            <li><a href="#" className="text-sm text-gray-500 hover:text-bhutan-saffron dark:text-gray-400 font-inter">Writing Contests</a></li>
                            <li><a href="#" className="text-sm text-gray-500 hover:text-bhutan-saffron dark:text-gray-400 font-inter">Literary Grants</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                            Connect
                        </h3>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-bhutan-saffron"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-bhutan-saffron"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-bhutan-saffron"><Github className="h-5 w-5" /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
                    <p className="text-sm text-gray-400">
                        &copy; {new Date().getFullYear()} Booknese. Made with ❤️ in Thimphu.
                    </p>
                    <div className="flex items-center space-x-1 opacity-20">
                        <Shell className="h-4 w-4" />
                        <span className="text-xs font-playfair">Druk Gyalkhap</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};
