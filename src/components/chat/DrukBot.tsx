import { useState, useEffect, useRef } from 'react';
import { Send, X, Bot as DrukIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
}

export const DrukBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Kuzuzangpo! I am DrukBot. How can I help you explore Bhutanese literature today?', sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Mock bot response
        setTimeout(() => {
            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: getBotResponse(input),
                sender: 'bot'
            };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const getBotResponse = (query: string) => {
        const q = query.toLowerCase();
        if (q.includes('dzongkha')) return 'We have a growing collection of books in Dzongkha, including traditional folklore and modern poetry. You can filter by language in the Catalog!';
        if (q.includes('recommend')) return 'I highly recommend "The Hero with a Thousand Eyes" for a perfect blend of Bhutanese myth and modern storytelling.';
        if (q.includes('shipping')) return 'We ship physical copies locally within Bhutan. eBooks and Audiobooks are available globally for instant access!';
        return "That's an interesting question about Bhutanese literature! I'm still learning, but you can find a lot of information in our Catalog section.";
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 h-16 w-16 bg-bhutan-crimson text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group"
            >
                <DrukIcon className="h-8 w-8 group-hover:rotate-12 transition-transform" />
                <span className="absolute -top-2 -left-2 flex h-5 w-5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-bhutan-saffron opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-5 w-5 bg-bhutan-saffron"></span>
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-28 right-8 w-[400px] h-[600px] bg-white dark:bg-bhutan-dark rounded-[2.5rem] shadow-2xl z-50 overflow-hidden border border-gray-100 dark:border-gray-800 flex flex-col"
                    >
                        {/* Header */}
                        <div className="bg-bhutan-crimson p-6 text-white flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                                <div className="h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
                                    <DrukIcon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-bold font-playfair tracking-wide">DrukBot</h3>
                                    <p className="text-[10px] uppercase tracking-widest opacity-70">Cultural Assistant</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bhutan-pattern">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-inter ${msg.sender === 'user'
                                            ? 'bg-bhutan-saffron text-white rounded-tr-none'
                                            : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-tl-none shadow-sm'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl rounded-tl-none shadow-sm flex space-x-1">
                                        <span className="h-2 w-2 bg-gray-300 rounded-full animate-bounce"></span>
                                        <span className="h-2 w-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                        <span className="h-2 w-2 bg-gray-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask about Bhutanese books..."
                                    className="w-full bg-white dark:bg-gray-800 pl-12 pr-14 py-4 rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-bhutan-crimson outline-none text-sm dark:text-white"
                                />
                                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                                    <DrukIcon className="h-5 w-5 text-bhutan-crimson" />
                                </div>
                                <button
                                    onClick={handleSend}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-bhutan-crimson text-white rounded-xl shadow-lg hover:rotate-12 transition-all"
                                >
                                    <Send className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
