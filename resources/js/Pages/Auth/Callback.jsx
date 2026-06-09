import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import api from '../../services/api';
import logo from '../../../images/logo .png';

export default function Callback() {
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const handleCallback = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get('token');
      const errorParam = urlParams.get('error');
      
      if (errorParam) {
        setError(decodeURIComponent(errorParam));
        setStatus('error');
        setTimeout(() => router.visit('/login'), 3000);
        return;
      }
      
      if (token) {
        setStatus('success');
        
        localStorage.setItem('auth_token', token);
        
        setTimeout(async () => {
          try {
            const userData = await api.getUser();
            
            if (userData && userData.user) {
              localStorage.setItem('user', JSON.stringify(userData.user));
              
              if (!userData.user.tel) {
                router.visit('/complete-profile');
              } else {
                const redirectUrl = localStorage.getItem('redirectAfterLogin');
                localStorage.removeItem('redirectAfterLogin');
                router.visit(redirectUrl || '/');
              }
            } else {
              router.visit('/login');
            }
          } catch (err) {
            console.error('Erreur:', err);
            router.visit('/login');
          }
        }, 500);
      } else {
        router.visit('/login');
      }
    };
    
    handleCallback();
  }, []);

  if (status === 'error') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
            {/* Logo */}
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/30">
              <img src={logo} alt="DigiLib Logo" className="w-14 h-14 object-contain" />
            </div>
            
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Erreur de connexion</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm">Redirection en cours...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          {/* Logo */}
          <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/30">
            <img src={logo} alt="DigiLib Logo" className="w-14 h-14 object-contain" />
          </div>
          
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 border-4 border-gray-200 dark:border-gray-700 border-t-orange-500 rounded-full animate-spin"></div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Connexion en cours...</h2>
          <p className="text-gray-500 dark:text-gray-400">Veuillez patienter un instant</p>
          
          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Vous allez être redirigé automatiquement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}