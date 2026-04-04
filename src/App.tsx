import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCollection } from './hooks/useCollection';
import scrapedCards from './data/scraped_cards.json';
import { CardItem } from './components/CardItem';
import LoginPage from './components/LoginPage';
import UserMenu from './components/UserMenu';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { MapPin, Search, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const SAMPLE_CARDS = scrapedCards;

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

/**
 * メインアプリコンテンツ（認証済みユーザー向け）
 */
const AppContent: React.FC = () => {
    const { collection, toggleCollection } = useCollection();
    const [filter, setFilter] = useState<'all' | 'collected' | 'uncollected'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const collectedCount = Object.values(collection).filter(Boolean).length;
    const totalCount = SAMPLE_CARDS.length;

    const filteredCards = useMemo(() => {
        return SAMPLE_CARDS.filter(card => {
            const isCollected = !!collection[card.id];
            const matchesFilter = filter === 'all'
                ? true
                : filter === 'collected'
                    ? isCollected
                    : !isCollected;

            const searchLower = searchQuery.toLowerCase();
            const matchesSearch =
                card.prefecture.toLowerCase().includes(searchLower) ||
                card.city.toLowerCase().includes(searchLower) ||
                card.edition.toLowerCase().includes(searchLower);

            return matchesFilter && matchesSearch;
        });
    }, [collection, filter, searchQuery]);

    return (
        <div className="min-h-screen bg-[#fafafa] text-[#050505] font-sans selection:bg-[#102a43]/20">
            {/* Minimal Navy Ribbon Navigation */}
            <nav className="w-full bg-[#102a43] text-white sticky top-0 z-50 shadow-md">
                <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-white/80" />
                        <span className="font-display tracking-[0.1em] text-sm md:text-base">Japan Archive</span>
                    </div>
                    {/* User Menu */}
                    <div className="flex items-center gap-6">
                        <span className="text-[10px] md:text-xs font-semibold tracking-widest uppercase text-white/50 hidden sm:block">National Collection</span>
                        <UserMenu />
                    </div>
                </div>
            </nav>

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
                {/* Header Section - Modern Art Exhibition Style */}
                <header className="mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-12">
                    <div className="max-w-4xl">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="font-display text-7xl md:text-9xl lg:text-[130px] leading-[0.85] text-[#050505] break-words"
                        >
                            COLLECTOR
                            <br />
                            <span className="text-[#102a43]">CARDS</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-gray-500 text-lg md:text-xl font-light max-w-2xl leading-relaxed mt-10 md:mt-12"
                        >
                            Discover, collect, and showcase the infrastructure masterpieces from regions around Japan. Curated for the modern archivist.
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="flex flex-col items-start md:items-end pt-8 md:pt-0 border-t border-gray-200 md:border-t-0"
                    >
                        <div className="text-xs text-gray-400 mb-1 font-bold tracking-widest uppercase">
                            Exhibition Progress
                        </div>
                        <div className="flex items-baseline gap-1 font-display">
                            <span className="text-6xl md:text-7xl text-[#102a43]">{collectedCount}</span>
                            <span className="text-2xl md:text-3xl text-gray-300">/{totalCount}</span>
                        </div>
                    </motion.div>
                </header>

                {/* Controls Section (Ultra-clean Navy underline) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex flex-col md:flex-row gap-8 items-center justify-between mb-20 pb-4 border-b-2 border-black/5"
                >
                    {/* Minimal Search */}
                    <div className="relative w-full md:w-96 group">
                        <div className="absolute inset-y-0 left-0 pl-1 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 transition-colors group-focus-within:text-[#102a43]" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search regions..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-transparent border-0 border-b-2 border-transparent rounded-none py-3 pl-10 pr-4 text-xl font-medium text-[#050505] placeholder-gray-300 focus:outline-none focus:border-[#102a43] transition-colors"
                        />
                    </div>

                    {/* Filter Links */}
                    <div className="flex gap-10 w-full md:w-auto overflow-x-auto hide-scrollbar">
                        {[
                            { id: 'all', label: 'All Items' },
                            { id: 'collected', label: 'In Vault' },
                            { id: 'uncollected', label: 'Missing' },
                        ].map((tab) => {
                            const isActive = filter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setFilter(tab.id as any)}
                                    className={cn(
                                        "pb-3 text-sm md:text-base font-bold tracking-widest uppercase transition-all relative whitespace-nowrap",
                                        isActive
                                            ? "text-[#102a43]"
                                            : "text-gray-400 hover:text-[#050505]"
                                    )}
                                >
                                    {tab.label}
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-filter-navy"
                                            className="absolute bottom-[-18px] left-0 right-0 h-[2px] bg-[#102a43]"
                                        />
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Asymmetrical Grid Section */}
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                    <AnimatePresence mode="popLayout">
                        {filteredCards.map((card, index) => (
                            <div key={card.id} className={cn(
                                // Asymmetrical offset for museum feel
                                index % 3 === 1 ? "md:mt-16" : "",
                                index % 4 === 2 ? "lg:mt-24" : ""
                            )}>
                                <CardItem
                                    card={card}
                                    isCollected={!!collection[card.id]}
                                    onToggle={toggleCollection}
                                />
                            </div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {filteredCards.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-40 text-center"
                    >
                        <h3 className="font-display text-5xl text-gray-200 mb-6">EMPTY</h3>
                        <p className="text-gray-500 font-medium text-lg">No exhibits match your search criteria.</p>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

/**
 * ルートAppコンポーネント
 * AuthProviderで全体をラップし、認証状態に応じてLoginPageかAppContentを表示
 */
const App: React.FC = () => {
    return (
        <AuthProvider>
            <AuthGate />
        </AuthProvider>
    );
};

/**
 * 認証ゲートコンポーネント
 * ログイン状態に応じて表示を切り替える
 */
const AuthGate: React.FC = () => {
    const { user, loading } = useAuth();
    const [timedOut, setTimedOut] = useState(false);

    useEffect(() => {
        if (loading) {
            const timer = setTimeout(() => {
                console.error("[AuthGate] Auth loading timed out after 10s");
                setTimedOut(true);
            }, 10000);
            return () => clearTimeout(timer);
        }
    }, [loading]);

    // 認証状態の読み込み中
    if (loading) {
        return (
            <div className="min-h-screen bg-[#111116] flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                {timedOut && (
                    <div className="text-white/60 text-sm animate-pulse">
                        初期化に時間がかかっています。ネットワーク設定やFirebase設定を確認してください。
                    </div>
                )}
            </div>
        );
    }

    // 未ログイン → ログイン画面を表示
    if (!user) {
        return <LoginPage />;
    }

    // ログイン済み → メインコンテンツ
    return <AppContent />;
};

export default App;
