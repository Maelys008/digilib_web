import { Building2, BookOpen, Users, MapPin, ShieldCheck } from 'lucide-react';
import { router } from '@inertiajs/react';

export default function LibraryCard({ library, userRole = 'Member' }) {
  const handleClick = () => {
    router.visit(`/libraries/${library.id}`);
  };

 const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith('http')) return imagePath;
    
    // Utilise le port actuel du serveur
    const port = window.location.port;
    const baseUrl = `${window.location.protocol}//${window.location.hostname}${port ? ':' + port : ''}`;
    
    return `${baseUrl}/storage/${imagePath.replace('/storage/', '')}`;
};

  const imageUrl = getImageUrl(library.library_image);
  const isOwner = library.user_id === library.current_user_id || userRole === 'Owner';

  return (
    <div 
      onClick={handleClick}
      className="group relative w-full md:w-[350px] bg-white dark:bg-gray-900 rounded-2xl overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-800 transition-all hover:shadow-2xl hover:-translate-y-1 flex-shrink-0"
    >
      {/* Badge de rôle (Owner/Member) style SaaS */}
      <div className="absolute top-3 right-3 z-10">
        <span className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md ${
          isOwner 
          ? 'bg-orange-500 text-white' 
          : 'bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-300'
        }`}>
          {isOwner && <ShieldCheck className="w-3 h-3" />}
          {isOwner ? 'Owner' : 'Member'}
        </span>
      </div>

      <div className="flex flex-col">
        {/* Banner Image */}
        <div className="h-32 w-full relative overflow-hidden bg-gray-100 dark:bg-gray-800">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={library.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
              <Building2 className="w-10 h-10 text-gray-300 dark:text-gray-600" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
          
          {/* Nom sur l'image pour un look plus moderne */}
          <div className="absolute bottom-3 left-4">
            <h3 className="font-bold text-white text-lg leading-tight line-clamp-1">
              {library.name}
            </h3>
          </div>
        </div>
        
        {/* Détails en bas */}
        <div className="p-4 bg-white dark:bg-gray-900">
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-xs mb-4">
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            <span className="line-clamp-1">{library.adress || 'Cotonou, Bénin'}</span>
          </div>
          
          {/* Stats style "Dashboard" */}
          <div className="grid grid-cols-2 gap-3 py-3 border-t border-gray-50 dark:border-gray-800">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <BookOpen className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Livres</span>
                <span className="text-xs font-bold dark:text-white">{library.books_count || 0}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <Users className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase font-bold">Membres</span>
                <span className="text-xs font-bold dark:text-white">{library.members_count || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}