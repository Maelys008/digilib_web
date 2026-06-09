import WebLayout from '@/Layouts/WebLayout';
import { useState, useEffect } from 'react';
import { genreIcons } from '../Constants/genreIcons';
import GenreListItem from '@/Components/GenreListItem';
import { ArrowLeft } from 'lucide-react';
import { Link, router } from '@inertiajs/react'; 
import api from '../services/api';

export default function Genres() {
  const [isLoading, setIsLoading] = useState(true);
  const [genresWithCounts, setGenresWithCounts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const genresResponse = await api.getGenres();
        const genres = genresResponse.data || [];
        let allBooks = [];
        let currentPage = 1;
        let hasMore = true;
        while (hasMore) {
          const response = await api.getBooks({ page: currentPage });
          const booksData = response.data?.data || [];
          allBooks = [...allBooks, ...booksData];
          hasMore = response.data?.current_page < response.data?.last_page;
          currentPage++;
        }

        const countsMap = {}; 
        allBooks.forEach(book => {
          const genreName = book.genre?.name;
          if (genreName) {
            countsMap[genreName] = (countsMap[genreName] || 0) + 1;
          }
        });
        const counts = genres.map(g => ({
          genre: g.name,
          count: countsMap[g.name] || 0, 
        }));

        counts.sort((a, b) => a.genre.localeCompare(b.genre));
        setGenresWithCounts(counts);

      } catch (error) {
        console.error('Erreur chargement genres ou livres:', error);

        const { genres: mockGenres, livres: mockBooks } = await import('../data/mockData');
        const countsMap = {};
        mockBooks.forEach(book => {
          if (book.genre) countsMap[book.genre] = (countsMap[book.genre] || 0) + 1;
        });
        const counts = mockGenres.map(g => ({ genre: g, count: countsMap[g] || 0 }));
        setGenresWithCounts(counts);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleGenreClick = (genre) => {
    router.visit(`/genres/${encodeURIComponent(genre.toLowerCase())}`);
  };

  if (isLoading) {
    return (
      <WebLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="w-8 h-8 border-4 border-gray-200 dark:border-gray-700 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
      </WebLayout>
    );
  }

 return (
    <WebLayout>
      <div className="px-8 py-6 flex items-center gap-4 border-b border-gray-100 dark:border-gray-700">
        <button onClick={() => window.history.back()} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Bibliothèque des Genres</h1>
      </div>

      {/* Grid adaptée au Web : 1 col sur mobile, 3 sur tablette, 4 ou 5 sur desktop */}
      <div className="px-8 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {genresWithCounts.map(({ genre, count }) => {
          const IconComponent = genreIcons[genre];
          return (
            <GenreListItem
              key={genre}
              genre={genre}
              icon={IconComponent}
              bookCount={count}
            />
          );
        })}
      </div>
    </WebLayout>
  );
}