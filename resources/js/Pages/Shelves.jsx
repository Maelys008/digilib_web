import WebLayout from '@/Layouts/WebLayout';
import { useEffect, useState } from 'react';
import { ArrowLeft, Plus, BookOpen, Loader2 } from 'lucide-react';
import { router } from '@inertiajs/react';
import { useAuth } from '@/contexts/AuthContext';
import api from '../services/api';

export default function Shelves() {
    const { isAuthenticated } = useAuth();
    const [shelves, setShelves] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fonction pour obtenir l'URL complète de l'image avec le port dynamique
    const getImageUrl = (imagePath) => {
        if (!imagePath) return null;
        if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
            return imagePath;
        }
        const port = window.location.port;
        const baseUrl = `${window.location.protocol}//${window.location.hostname}${port ? ':' + port : ''}`;
        
        if (imagePath.startsWith('/storage/')) {
            return `${baseUrl}${imagePath}`;
        }
        return `${baseUrl}/storage/${imagePath}`;
    };

    useEffect(() => {
        if (isAuthenticated) {
            fetchShelves();
        }
    }, [isAuthenticated]);

    const fetchShelves = async () => {
        setIsLoading(true);
        try {
            const data = await api.getShelves();
            console.log('Étagères reçues:', data);
            setShelves(data);
        } catch (error) {
            console.error('Erreur chargement étagères:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateShelf = () => {
        router.visit('/shelves/create');
    };

    const handleShelfClick = (shelfId) => {
        router.visit(`/shelves/${shelfId}`);
    };

    const handleGoBack = () => {
        window.history.back();
    };

    if (isLoading) {
        return (
            <>
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 text-orange-500 dark:text-orange-400 animate-spin" />
                </div>
            </>
        );
    }

    return (
        <>
            <div className="px-8 py-6">
                {/* Header avec bouton Créer à droite */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button 
                            onClick={handleGoBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                        >
                            <ArrowLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                        </button>
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white">Mes Étagères</h1>
                    </div>

                    <button
                        onClick={handleCreateShelf}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-orange-500/20 transition-all hover:-translate-y-1 active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Créer une étagère
                    </button>
                </div>

                {shelves.length === 0 && !isLoading ? (
                    /* Vue vide optimisée pour le Web */
                    <div className="flex flex-col items-center justify-center py-32 bg-white dark:bg-gray-800/50 rounded-3xl border-2 border-dashed border-gray-100 dark:border-gray-700">
                        <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                            <BookOpen className="w-10 h-10 text-gray-300 dark:text-gray-600" />
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Votre bibliothèque est vide</h2>
                        <p className="text-gray-500 mt-2 text-center max-w-sm">
                            Commencez par créer une étagère pour organiser vos lectures favorites.
                        </p>
                    </div>
                ) : (
                    /* Grille Web : 4 colonnes sur laptop, 5 sur grand écran */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                        {shelves.map((shelf) => {
                            const imageUrl = getImageUrl(shelf.shelf_image);
                            return (
                                <div
                                    key={shelf.id}
                                    onClick={() => handleShelfClick(shelf.id)}
                                    className="group cursor-pointer"
                                >
                                    {/* Container Image avec effet Hover */}
                                    <div className="aspect-[4/3] w-full mb-4 relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 shadow-sm transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-2">
                                        {imageUrl ? (
                                            <img
                                                src={imageUrl}
                                                alt={shelf.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.style.display = 'none';
                                                    e.target.parentElement.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center"><svg class="w-12 h-12 text-white opacity-80" stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg></div>';
                                                }}
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                                                <BookOpen className="w-12 h-12 text-white opacity-80" />
                                            </div>
                                        )}
                                        {/* Overlay au survol */}
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="bg-white text-black px-4 py-2 rounded-lg font-bold text-sm">Voir l'étagère</span>
                                        </div>
                                    </div>

                                    {/* Infos de l'étagère */}
                                    <div className="px-1">
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-orange-500 transition-colors truncate">
                                            {shelf.name}
                                        </h3>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                            {shelf.books_count || 0} livre{shelf.books_count > 1 ? 's' : ''}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}