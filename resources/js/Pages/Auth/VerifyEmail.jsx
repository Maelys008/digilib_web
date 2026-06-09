import { useState } from 'react';
import { Mail, ArrowLeft, BookOpen, LogOut } from 'lucide-react';
import { router } from '@inertiajs/react';
import api from '../../services/api';
import logo from '../../../images/logo .png';

export default function VerifyEmail({ status }) {
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(status);
  const [error, setError] = useState('');

  const handleResend = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const response = await api.axios.post('/email/verification-notification');
      if (response.status === 202 || response.status === 200) {
        setStatusMessage('verification-link-sent');
      }
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    router.visit('/login');
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex flex-col">
      {/* Bouton retour en haut à gauche */}
      <div className="flex justify-start px-8 pt-6">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Retour</span>
        </button>
      </div>

      {/* Conteneur principal centré */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Logo / Brand */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/30">
              <img src={logo} alt="DigiLib Logo" className="w-14 h-14 object-contain" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">DigiLib</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Bibliothèque numérique</p>
          </div>

          {/* Carte de vérification */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="mb-6 text-center">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-orange-600 dark:text-orange-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Vérifiez votre email</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                Merci pour votre inscription ! Avant de continuer, veuillez vérifier votre adresse email.
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                Un lien de vérification vous a été envoyé par email.
              </p>
            </div>

            {statusMessage === 'verification-link-sent' && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                    Un nouveau lien de vérification a été envoyé à votre adresse email.
                  </p>
                </div>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            )}

            <div className="space-y-4">
              <button
                onClick={handleResend}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-orange-500/30"
              >
                {isLoading ? 'Envoi en cours...' : 'Renvoyer l\'email de vérification'}
              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Se déconnecter</span>
              </button>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 text-center">
              <p className="text-xs text-gray-400 dark:text-gray-500">
                Vous n'avez pas reçu l'email ? Vérifiez vos spams ou cliquez sur "Renvoyer"
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}