import { useState, useEffect } from 'react';
import { User, Phone, CreditCard, AlertCircle, BookOpen } from 'lucide-react';
import { router } from '@inertiajs/react';
import api from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import logo from '../../../images/logo .png';

export default function CompleteProfile() {
  const { updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    tel: '+229 ',
    identityHash: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // Fonction pour formater le numéro de téléphone
  const formatPhoneNumber = (value) => {
    // Enlever tout ce qui n'est pas un chiffre
    let digits = value.replace(/\D/g, '');
    
    // Garder seulement les 10 derniers chiffres (après +229)
    if (digits.length > 10) {
      digits = digits.slice(-10);
    }
    
    // Formater avec des espaces tous les 2 chiffres
    let formatted = '';
    for (let i = 0; i < digits.length; i++) {
      if (i > 0 && i % 2 === 0) {
        formatted += ' ';
      }
      formatted += digits[i];
    }
    
    return formatted;
  };

  const handlePhoneChange = (e) => {
    let inputValue = e.target.value;
    
    // Si l'utilisateur supprime +229, on le remet
    if (!inputValue.startsWith('+229')) {
      setFormData(prev => ({ ...prev, tel: '+229 ' }));
      return;
    }
    
    // Extraire les chiffres après +229
    let digits = inputValue.replace('+229', '').replace(/\s/g, '');
    
    // Limiter à 10 chiffres
    if (digits.length > 10) {
      digits = digits.slice(0, 10);
    }
    
    // Formater le numéro
    const formatted = formatPhoneNumber(digits);
    
    setFormData(prev => ({ 
      ...prev, 
      tel: `+229 ${formatted}`.trim() 
    }));
    
    // Effacer l'erreur si l'utilisateur corrige
    if (errors.tel && digits.length === 10) {
      setErrors(prev => ({ ...prev, tel: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Veuillez remplir ce champ';
    
    // Extraire les chiffres du téléphone
    const phoneDigits = formData.tel.replace(/\D/g, '').slice(3); // Enlever +229
    
    if (!formData.tel || phoneDigits.length !== 10 || !/^\d+$/.test(phoneDigits)) {
      newErrors.tel = 'Veuillez entrer un numéro valide (10 chiffres après +229)';
    }
    
    if (!formData.identityHash || formData.identityHash.length < 10) {
      newErrors.identityHash = 'Veuillez entrer un numéro ANIP valide';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    setApiError('');
    
    // Envoyer le numéro sans espaces
    const cleanPhone = `+229${phoneDigits}`;
    
    const result = await api.completeProfile(
      formData.name,
      cleanPhone,
      formData.identityHash
    );
    
    setIsLoading(false);
    
    if (result.success) {
      updateUser(result.user);
      router.visit('/');
    } else {
      setApiError(result.message);
    }
  };

  const handleSkip = () => {
    router.visit('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex flex-col">
      {/* Bouton Passer en haut à droite */}
      <div className="flex justify-end px-8 pt-6">
        <button 
          onClick={handleSkip}
          className="text-gray-500 dark:text-gray-400 text-sm font-medium hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
        >
          Passer
        </button>
      </div>

      {/* Conteneur principal centré */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        {/* Carte modale */}
        <div className="w-full max-w-md">
          {/* Logo / Brand */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/30">
              <img src={logo} alt="DigiLib Logo" className="w-14 h-14 object-contain" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">DigiLib</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Bibliothèque numérique</p>
          </div>

          {/* Carte de complétion de profil */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Complétez votre profil</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                Finalisez votre inscription
              </p>
            </div>

            {apiError && (
              <div className="mb-6 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Nom complet */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nom complet
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Jean Dupont"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-0 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-gray-400 dark:placeholder-gray-500 transition-all ${
                      errors.name ? 'ring-2 ring-red-500' : ''
                    }`}
                  />
                </div>
                {errors.name && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Téléphone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro de téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="tel"
                    value={formData.tel}
                    onChange={handlePhoneChange}
                    placeholder="+229 90 12 34 56 78"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-0 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 font-mono tracking-wide placeholder-gray-400 dark:placeholder-gray-500 transition-all ${
                      errors.tel ? 'ring-2 ring-red-500' : ''
                    }`}
                  />
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                  Format: +229 01 97 34 56 78 (10 chiffres après l'indicatif)
                </p>
                {errors.tel && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.tel}</p>}
              </div>

              {/* ANIP */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro ANIP
                </label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    value={formData.identityHash}
                    onChange={(e) => setFormData(prev => ({ ...prev, identityHash: e.target.value }))}
                    placeholder="Numéro sur votre carte ANIP"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-0 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-gray-400 dark:placeholder-gray-500 transition-all ${
                      errors.identityHash ? 'ring-2 ring-red-500' : ''
                    }`}
                  />
                </div>
                {errors.identityHash && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.identityHash}</p>}
              </div>

              {/* Information */}
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-blue-800 dark:text-blue-300">
                    <p className="font-semibold mb-1">Pourquoi ces informations ?</p>
                    <p>La vérification garantit la sécurité de tous les utilisateurs et permet une identification fiable pour les emprunts.</p>
                  </div>
                </div>
              </div>

              {/* Bouton Terminer */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-orange-500/30"
              >
                {isLoading ? 'Enregistrement...' : 'Terminer'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}