import { useState, useEffect } from 'react';
import { Phone, CreditCard, AlertCircle, ArrowLeft, User, BookOpen } from 'lucide-react';
import { router } from '@inertiajs/react';
import logo from '../../../images/logo .png';

export default function VerifyIdentity() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+229');
  const [anipId, setAnipId] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const tempUser = JSON.parse(localStorage.getItem('tempUser') || '{}');
    setEmail(tempUser.email || '');
  }, []);

  const handlePhoneChange = (value) => {
    if (!value.startsWith('+229')) {
      setPhone('+229');
      return;
    }
    if (value.length <= 14) {
      setPhone(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    if (!name.trim()) {
      newErrors.name = 'Veuillez remplir ce champ';
    }
    
    const phoneDigits = phone.replace('+229', '');
    if (!phone || phoneDigits.length !== 10 || !/^\d+$/.test(phoneDigits)) {
      newErrors.phone = 'Veuillez entrer un numéro valide (10 chiffres après +229)';
    }
    
    if (!anipId || anipId.length < 10) {
      newErrors.anipId = 'Veuillez entrer un numéro ANIP valide';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    
    const tempUser = JSON.parse(localStorage.getItem('tempUser') || '{}');
    const completeUser = {
      ...tempUser,
      name: name,
      phone: phone,
      anipId: anipId
    };
    localStorage.setItem('tempUser', JSON.stringify(completeUser));
    
    setTimeout(() => {
      setIsLoading(false);
      router.visit('/verify/otp');
    }, 1000);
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
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Vérifiez votre identité</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                Pour finaliser votre inscription, veuillez fournir vos informations
              </p>
            </div>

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
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jean Dupont"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-0 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                      errors.name ? 'ring-2 ring-red-500' : ''
                    }`}
                  />
                </div>
                {errors.name && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.name}</p>}
              </div>

              {/* Numéro de téléphone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro de téléphone
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="+229 90 12 34 56 78"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-0 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                      errors.phone ? 'ring-2 ring-red-500' : ''
                    }`}
                  />
                </div>
                {errors.phone && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.phone}</p>}
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Un code sera envoyé à ce numéro</p>
              </div>

              {/* Numéro ANIP */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Numéro ANIP
                </label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    value={anipId}
                    onChange={(e) => setAnipId(e.target.value)}
                    placeholder="Numéro sur votre carte ANIP"
                    className={`w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-0 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all ${
                      errors.anipId ? 'ring-2 ring-red-500' : ''
                    }`}
                  />
                </div>
                {errors.anipId && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{errors.anipId}</p>}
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

              {/* Bouton Envoyer */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-orange-500/30"
              >
                {isLoading ? 'Envoi en cours...' : 'Envoyer le code'}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
              Vos données sont sécurisées et ne seront jamais partagées
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}