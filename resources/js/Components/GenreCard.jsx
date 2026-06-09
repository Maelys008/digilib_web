import { router } from '@inertiajs/react';

export default function GenreCard({ 
    genre, 
    icon: Icon, 
    onClick,
    className = '' 
}) {
  
    const handleClick = () => {
        if (onClick) {
            onClick();
        } else {
            router.visit(`/genres/${encodeURIComponent(genre.toLowerCase())}`);
        }
    };

    return (
        <button
            onClick={handleClick}
            className={`
                flex flex-col items-center gap-3 bg-white dark:bg-gray-800 rounded-3xl p-6 min-w-[150px] shadow-sm hover:shadow-xl hover:bg-orange-50 hover:-translate-y-2 transition-all active:scale-95 group border border-gray-100 dark:border-gray-700
                ${className}
            `}
        >
            {/* Conteneur d'icône plus grand et carré, fond orange au survol */}
            <div className="w-20 h-20 bg-[#F6F6F6] dark:bg-gray-700 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-white transition-colors duration-300">
                {Icon && (
                    <Icon className="w-10 h-10 text-gray-700 dark:text-gray-200 group-hover:text-orange-600 transition-colors" />
                )}
            </div>
            
            {/* Texte plus gros et centré */}
            <span className="text-base font-bold text-gray-900 dark:text-white group-hover:text-orange-600 transition-colors text-center line-clamp-1">
                {genre}
            </span>
        </button>
    );
}