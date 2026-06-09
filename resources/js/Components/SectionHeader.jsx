import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

export default function SectionHeader({ 
    titre, 
    voirToutLien = '#', 
    voirToutTexte = 'Voir tout',
    className = '' 
}) {
    return (
        <div className={`flex items-end justify-between mb-6 ${className}`}>
            <div className="space-y-1">
                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                    {titre}
                </h2>
                {/* Petite barre décorative sous le titre pour le style DigiLib */}
                <div className="h-1 w-12 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></div>
            </div>

            <Link 
                href={voirToutLien}
                className="group flex items-center gap-1 text-sm font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-all"
            >
                <span>{voirToutTexte}</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
        </div>
    );
}