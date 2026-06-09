import { BookOpen, Bookmark, Star, Clock } from "lucide-react";
import { router } from "@inertiajs/react";

export default function BookCard({ 
  livre, 
  onClick,
  variant = 'default', 
  showNote = false,
  backgroundColor = null, 
  className = ''
}) {

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '/placeholder-book.jpg';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) return imagePath;
    return `http://localhost:8000/storage/${imagePath.replace('/storage/', '')}`;
  };

  const handleClick = () => {
    if (onClick) onClick();
    else router.visit(`/book/${livre.id}`);
  };

  const imageUrl = getImageUrl(livre.image_couverture);

  // --- NOUVEAU VARIANT : READING (Pour la section "Currently Reading" du web) ---
  if (variant === 'reading') {
    const progression = livre.progression || 0; // en %
    return (
      <div 
        onClick={handleClick}
        className={`flex flex-col bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-3 transition-all hover:shadow-xl group cursor-pointer ${className}`}
      >
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3">
          <img src={imageUrl} alt={livre.titre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] text-white flex items-center gap-1">
             <Clock className="w-3 h-3" /> Hier
          </div>
        </div>
        
        <div className="px-1">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1 mb-0.5">{livre.titre}</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{livre.auteur}</p>
          
          {/* Barre de progression style SaaS */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] font-bold text-gray-400">
              <span>{livre.pages_lues || 0} / {livre.pages_totales || 200} pages</span>
              <span className="text-blue-600">{progression}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 rounded-full transition-all duration-500" 
                style={{ width: `${progression}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- VARIANT : HORIZONTAL (Optimisé pour les grilles Web) ---
  if (variant === 'horizontal') {
    return (
      <div 
        onClick={handleClick}
        className={`min-w-[160px] max-w-[160px] bg-white dark:bg-gray-800 rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-2 group ${className}`}
      >
        <div className="aspect-[3/4] w-full relative">
          <img src={imageUrl} alt={livre.titre} className="w-full h-full object-cover" />
          {livre.nb_disponibles <= 0 && (
            <div className="absolute inset-0  flex items-center justify-center">
              
            </div>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-bold text-xs text-gray-900 dark:text-white line-clamp-1 group-hover:text-orange-600 transition-colors">
            {livre.titre}
          </h3>
          <p className="text-[10px] text-gray-500 dark:text-gray-400 line-clamp-1">{livre.auteur}</p>
        </div>
      </div>
    );
  }

  // --- VARIANT PAR DÉFAUT (Grille standard) ---
  return (
    <div 
      onClick={handleClick}
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden cursor-pointer transition-all hover:shadow-2xl group ${className}`}
    >
      <div className="relative h-56 overflow-hidden">
        <img src={imageUrl} alt={livre.titre} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <button className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 p-2 rounded-xl shadow-lg hover:bg-orange-500 hover:text-white transition-all">
          <Bookmark className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 flex-1">{livre.titre}</h3>
          <div className="flex items-center gap-1 text-orange-500">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-xs font-bold">{livre.note || '4.5'}</span>
          </div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{livre.auteur}</p>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-50 dark:border-gray-700">
          <span className="text-[10px] font-bold uppercase text-gray-400">{livre.genre}</span>
          <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
            livre.nb_disponibles > 0 ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
          }`}>
            {livre.nb_disponibles > 0 ? `${livre.nb_disponibles} dispos` : 'Indisponible'}
          </span>
        </div>
      </div>
    </div>
  );
}