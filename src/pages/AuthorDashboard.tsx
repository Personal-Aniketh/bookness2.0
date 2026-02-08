import { LayoutDashboard, BookPlus, PieChart, DollarSign, Edit, Trash2, Plus, ArrowUpRight } from 'lucide-react';
import { MOCK_BOOKS } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const MOCK_SALES = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5500 },
    { name: 'Apr', sales: 4800 },
    { name: 'May', sales: 7100 },
    { name: 'Jun', sales: 6200 },
];

export const AuthorDashboard = () => {
    const myBooks = MOCK_BOOKS.slice(0, 2);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen pt-16 bg-gray-50 dark:bg-bhutan-dark/10 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-bhutan-dark border-r border-gray-100 dark:border-gray-800 hidden lg:flex flex-col pt-8">
                <nav className="flex-1 px-4 space-y-2">
                    {[
                        { name: 'Analytics', icon: <LayoutDashboard className="h-5 w-5" />, active: true },
                        { name: 'My Books', icon: <BookPlus className="h-5 w-5" />, active: false },
                        { name: 'Earnings', icon: <DollarSign className="h-5 w-5" />, active: false },
                        { name: 'Marketing', icon: <PieChart className="h-5 w-5" />, active: false },
                    ].map((item) => (
                        <button
                            key={item.name}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-inter text-sm font-semibold ${item.active
                                    ? 'bg-bhutan-crimson text-white shadow-lg shadow-bhutan-crimson/20'
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-bhutan-crimson dark:hover:bg-gray-800'
                                }`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-6xl">
                    <header className="flex justify-between items-center mb-12">
                        <div>
                            <h1 className="text-3xl font-playfair font-bold text-gray-900 dark:text-white mb-2">Editor's Studio</h1>
                            <p className="text-gray-500 font-inter">Manage your Bhutanese masterpieces and track your global reach.</p>
                        </div>
                        <button
                            onClick={() => navigate('/editor')}
                            className="bg-bhutan-saffron text-white px-6 py-3 rounded-full font-bold shadow-lg flex items-center space-x-2 hover:scale-105 transition-transform"
                        >
                            <Plus className="h-5 w-5" />
                            <span>Publish New Book</span>
                        </button>
                    </header>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        {[
                            { label: 'Total Books', value: '12', inc: '+2 this month', color: 'bg-bhutan-blue' },
                            { label: 'Total Royalties', value: 'Nu. 45,290', inc: '+15%', color: 'bg-bhutan-crimson' },
                            { label: 'Global Readers', value: '1,240', inc: '+120 new', color: 'bg-bhutan-saffron' },
                        ].map((stat) => (
                            <div key={stat.label} className="glass-card p-6 rounded-3xl border-gray-100">
                                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 font-inter">{stat.label}</p>
                                <div className="flex items-end justify-between">
                                    <div>
                                        <h3 className="text-3xl font-playfair font-bold">{stat.value}</h3>
                                        <p className="text-xs text-green-500 mt-1 font-inter">{stat.inc}</p>
                                    </div>
                                    <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center text-white`}>
                                        <ArrowUpRight className="h-5 w-5" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sales Chart */}
                    <div className="glass-card p-8 rounded-[2.5rem] mb-12">
                        <h3 className="text-xl font-playfair font-bold mb-8">Sales Performance</h3>
                        <div className="h-72 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={MOCK_SALES}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9CA3AF' }} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Line type="monotone" dataKey="sales" stroke="#CC0000" strokeWidth={4} dot={{ r: 6, fill: '#CC0000', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Published Books Table */}
                    <div className="bg-white dark:bg-bhutan-dark rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                            <h3 className="text-lg font-playfair font-bold">Manage My Content</h3>
                            <button className="text-sm font-bold text-bhutan-saffron hover:underline font-inter">View All</button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 font-inter">Book Details</th>
                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 font-inter">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 font-inter text-right">Royalties</th>
                                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400 font-inter text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                    {myBooks.map((book) => (
                                        <tr key={book.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-900/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-4">
                                                    <img src={book.coverImage} className="h-12 w-9 object-cover rounded shadow" />
                                                    <div>
                                                        <p className="font-bold text-sm">{book.title}</p>
                                                        <p className="text-xs text-gray-400 font-inter uppercase tracking-tighter">{book.genres[0]}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2.5 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-bold rounded-full uppercase tracking-widest">Live</span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <p className="text-sm font-bold">Nu. 8,240</p>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end space-x-2">
                                                    <button onClick={() => navigate('/editor')} className="p-2 text-gray-400 hover:text-bhutan-saffron bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                                                        <Edit className="h-4 w-4" />
                                                    </button>
                                                    <button className="p-2 text-gray-400 hover:text-red-500 bg-gray-50 dark:bg-gray-800 rounded-lg transition-colors">
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
