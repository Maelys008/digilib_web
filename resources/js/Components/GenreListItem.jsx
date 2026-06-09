import { router } from '@inertiajs/react';

export default function GenreListItem({ genre, icon: Icon, bookCount, onClick }) {
  const handleClick = () => {
    if (onClick) onClick();
    else router.visit(`/genres/${encodeURIComponent(genre.toLowerCase())}`);
  };

  return (
    <div 
      onClick={handleClick} 
      className="group relative bg-[#F5F5F7] dark:bg-gray-800/40 rounded-2xl p-6 h-48 w-full cursor-pointer border border-gray-100/50 dark:border-gray-700/50 hover:border-orange-500/40 hover:bg-white dark:hover:bg-gray-800 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
    >
      <div className="flex flex-col relative z-10">
        <span className="text-xl font-bold text-gray-900 dark:text-white leading-tight group-hover:text-orange-600 transition-colors">
          {genre}
        </span>
        <span className="text-sm font-semibold text-gray-400 dark:text-gray-500 mt-1">
          {bookCount} livres
        </span>
      </div>
      
      {/* Icône de fond optimisée pour la pureté */}
      <div className="absolute -bottom-4 -right-4 w-32 h-32 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6">
        {Icon && (
          <Icon 
            size={100} // Taille fixe pour plus de précision
            strokeWidth={1.2} // Trait plus fin pour un look "Premium/Pure"
            className="text-gray-300 dark:text-gray-600 opacity-40 group-hover:text-orange-500 group-hover:opacity-20 transition-all duration-500" 
          />
        )}
      </div>
    </div>
  );
}