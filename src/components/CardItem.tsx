import React from 'react';
import { motion } from 'framer-motion';
import { ManholeCard } from '../types/card';
import { Check, Plus, Image as ImageIcon } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface Props {
    card: ManholeCard;
    isCollected: boolean;
    onToggle: (id: string) => void;
}

export const CardItem: React.FC<Props> = ({ card, isCollected, onToggle }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={twMerge(
                clsx(
                    "museum-card relative flex flex-col justify-between overflow-hidden relative",
                    // Subtle border change when collected
                    isCollected ? "border-[#102a43]" : "border-[#eaeaea]"
                )
            )}
        >
            {/* Navy status ribbon if collected */}
            {isCollected && (
                <div className="absolute top-0 left-0 w-full h-1 bg-[#102a43] z-30" />
            )}

            {/* Image Cover Section */}
            <div className="relative h-64 w-full bg-[#f4f4f4] flex items-center justify-center z-10 overflow-hidden group">
                {(card.remoteImageUrl || card.imageUrl) ? (
                    <img
                        src={card.remoteImageUrl || card.imageUrl}
                        alt={`${card.prefecture} ${card.city} Manhole Card`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="text-gray-400 flex flex-col items-center gap-2">
                        <ImageIcon className="w-8 h-8 opacity-50" />
                        <span className="text-sm font-medium tracking-wider uppercase opacity-50">No Image</span>
                    </div>
                )}

                {/* Edition Tag */}
                <div className="absolute top-4 right-4 z-20">
                    <span className="inline-flex bg-white px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#050505] shadow-sm tracking-[0.2em] font-display">
                        {card.edition}
                    </span>
                </div>
            </div>

            <div className="p-6 md:p-8 relative z-10 flex flex-col flex-grow bg-white">
                <div className="mb-8">
                    <div className="flex justify-between items-start mb-2">
                        <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold">
                            {card.prefecture}
                        </p>
                        <span className="text-xs font-mono text-gray-300">
                            {card.id}
                        </span>
                    </div>
                    <h3 className="font-display text-3xl font-bold text-[#050505] leading-tight mt-1">
                        {card.city}
                    </h3>
                </div>

                <div className="mt-auto pt-6 border-t border-[#f0f0f0]">
                    <button
                        onClick={() => onToggle(card.id)}
                        className={twMerge(
                            clsx(
                                "flex items-center w-full justify-between py-2 text-sm uppercase tracking-widest font-bold transition-all duration-300 group",
                                isCollected
                                    ? "text-[#102a43]"
                                    : "text-[#050505] hover:text-[#102a43]"
                            )
                        )}
                    >
                        <span>{isCollected ? "In Vault" : "Add to Vault"}</span>
                        <div className={twMerge(clsx(
                            "h-8 w-8 rounded-full border flex items-center justify-center transition-colors",
                            isCollected 
                                ? "border-[#102a43] bg-[#102a43] text-white" 
                                : "border-[#eaeaea] text-[#050505] group-hover:border-[#102a43]"
                        ))}>
                            {isCollected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </div>
                    </button>
                </div>
            </div>
        </motion.div>
    );
};
