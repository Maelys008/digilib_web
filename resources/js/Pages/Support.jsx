import WebLayout from '@/Layouts/WebLayout';
import { useState, useEffect } from 'react';
import { 
  ChevronDown, ChevronUp, Award, Trophy, Users, BookOpen, 
  Calendar, Clock, AlertCircle, CheckCircle, Info, 
  HelpCircle, Star, Zap, Shield, Gift, Sparkles, ArrowLeft,
  TrendingUp, Medal, Gem
} from 'lucide-react';
import { router } from '@inertiajs/react';
import { useAuth } from '@/contexts/AuthContext';
import api from '../services/api';

export default function Support() {
  const { user } = useAuth();
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('badges');
  const [userScore, setUserScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    setIsLoading(true);
    try {
      const profile = await api.getProfile();
      if (profile && profile.user) {
        setUserScore(profile.user.score || 0);
      }
    } catch (error) {
      console.error('Erreur chargement profil:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };
  
  const handleGoBack = () => {
    window.history.back();
  };

  // ==================== DONNÉES DES BADGES ====================
  const badges = [
    { 
      name: 'Bronze', 
      icon: <Medal className="w-6 h-6 text-orange-600" />,
      color: 'from-orange-500 to-orange-700',
      bgLight: 'bg-orange-50',
      textColor: 'text-orange-900',
      pointsNeeded: 0,
      maxBooks: 2,
      description: 'Votre premier pas dans l\'aventure DigiLib',
      perks: ['Emprunter jusqu\'à 2 livres']
    },
    { 
      name: 'Argent', 
      icon: <Medal className="w-6 h-6 text-gray-500" />,
      color: 'from-gray-400 to-gray-600',
      bgLight: 'bg-gray-50',
      textColor: 'text-gray-700',
      pointsNeeded: 50,
      maxBooks: 4,
      description: 'Vous commencez à devenir un lecteur assidu',
      perks: ['Emprunter jusqu\'à 4 livres']
    },
    { 
      name: 'Or', 
      icon: <Medal className="w-6 h-6 text-yellow-500" />,
      color: 'from-yellow-400 to-yellow-600',
      bgLight: 'bg-yellow-50',
      textColor: 'text-yellow-800',
      pointsNeeded: 150,
      maxBooks: 6,
      description: 'Lecteur confirmé, vous êtes un pilier de la communauté',
      perks: ['Emprunter jusqu\'à 6 livres']
    },
    { 
      name: 'Platine', 
      icon: <Gem className="w-6 h-6 text-sky-500" />,
      color: 'from-sky-400 to-sky-600',
      bgLight: 'bg-sky-50',
      textColor: 'text-sky-800',
      pointsNeeded: 350,
      maxBooks: 10,
      description: 'Expert en lecture, vous inspirez les autres',
      perks: ['Emprunter jusqu\'à 10 livres', 'Aucune pénalité de retard', 'Création de clubs', 'Badge exclusif']
    },
    { 
      name: 'Diamant', 
      icon: <Gem className="w-6 h-6 text-blue-500" />,
      color: 'from-blue-400 to-blue-600',
      bgLight: 'bg-blue-50',
      textColor: 'text-blue-800',
      pointsNeeded: 700,
      maxBooks: 15,
      description: 'Maître des livres, vous êtes une légende',
      perks: ['Emprunter jusqu\'à 15 livres', 'Accès anticipé aux nouveautés', 'Cadeaux exclusifs', 'Mentor pour nouveaux lecteurs']
    },
    { 
      name: 'Légendaire', 
      icon: <Trophy className="w-6 h-6 text-purple-500" />,
      color: 'from-purple-500 to-pink-500',
      bgLight: 'bg-purple-50',
      textColor: 'text-purple-800',
      pointsNeeded: 1200,
      maxBooks: 25,
      description: 'Légende vivante de DigiLib',
      perks: ['Emprunter jusqu\'à 25 livres', 'Statut de légende', 'Livres dédicacés', 'Rencontres avec auteurs']
    }
  ];

  // Trouver le badge actuel et le prochain
  const currentBadge = badges.reduce((prev, curr) => {
    if (userScore >= curr.pointsNeeded) return curr;
    return prev;
  }, badges[0]);

  const nextBadge = badges.find(b => b.pointsNeeded > userScore);
  
  let progressPercentage = 0;
  let pointsToNext = 0;
  
  if (nextBadge) {
    const currentBadgePoints = currentBadge.pointsNeeded;
    const nextBadgePoints = nextBadge.pointsNeeded;
    pointsToNext = nextBadgePoints - userScore;
    progressPercentage = ((userScore - currentBadgePoints) / (nextBadgePoints - currentBadgePoints)) * 100;
  } else {
    progressPercentage = 100;
    pointsToNext = 0;
  }

  // ==================== FAQ ====================
  const faqs = [
    {
      question: "Comment emprunter un livre ?",
      answer: "1. Trouvez le livre qui vous intéresse\n2. Vérifiez qu'il est disponible\n3. Cliquez sur 'Emprunter'\n4. Récupérez votre livre à la bibliothèque dans les 48h\n5. Profitez de votre lecture !"
    },
    {
      question: "Combien de temps puis-je garder un livre ?",
      answer: "La durée d'emprunt dépend de votre bibliothèque (généralement 14 jours). Vous pouvez prolonger si aucun autre lecteur n'a réservé le livre."
    },
    {
      question: "Comment gagner des points ?",
      answer: "Vous gagnez des points en :\n• Retournant les livres à l'heure (+10 points)\n• Retournant en avance (+10 à +20 points)\n"
    },
    {
      question: "Que se passe-t-il en cas de retard ?",
      answer: "En cas de retard, vous perdez des points ( max 30 points) et une pénalité financière s'applique selon la bibliothèque."
    },
    {
      question: "Comment fonctionnent les clubs de lecture ?",
      answer: "Les clubs de lecture sont des groupes de lecteurs partageant les mêmes intérêts. Vous pouvez :\n• Rejoindre un club existant\n• Créer votre propre club \n• Participer aux discussions\n• Proposer des lectures communes\n• Organiser des rencontres virtuelles"
    },
    {
      question: "Comment être averti des retards ?",
      answer: "Vous recevez des notifications par email et dans l'application :\n• 3 jours avant la date de retour\n• Le jour du retour\n• En cas de dépassement"
    }
  ];

  // ==================== RÈGLES DES CLUBS ====================
  const clubRules = [
    { icon: Users, title: "Création de club", desc: "Disponible à partir du premier badge" },
    { icon: BookOpen, title: "Nombre de membres", desc: "Minimum 5 membres, maximum 50 par club" },
    { icon: Calendar, title: "Lectures mensuelles", desc: "1 livre minimum à lire et discuter par mois" },
    { icon: Clock, title: "Inactivité", desc: "Un club inactif pendant 3 mois est automatiquement fermé" },
    { icon: AlertCircle, title: "Comportement", desc: "Respectez les autres membres (tolérance zéro pour le harcèlement)" },
    { icon: CheckCircle, title: "Avantages", desc: "Accès aux lectures exclusives, rencontres avec auteurs" }
  ];

  // ==================== COMMENT GAGNER DES POINTS ====================
  const waysToEarnPoints = [
    { action: "Retour à l'heure", points: "+10", icon: CheckCircle, color: "text-green-600" },
    { action: "Retour en avance", points: "+10 à +20", icon: Zap, color: "text-blue-600" },
    { action: "Participation club", points: "+5", icon: Users, color: "text-purple-600" },
    { action: "Recommandation", points: "+20", icon: Gift, color: "text-pink-600" },
    { action: "Avis de livre", points: "+3", icon: Star, color: "text-yellow-600" }
  ];

  const waysToLosePoints = [
    { action: "Retard (par jour)", points: "-2", icon: Clock, color: "text-red-600" },
    { action: "Non-retour", points: "-30", icon: AlertCircle, color: "text-red-600" }
  ];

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
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        {/* En-tête avec flèche de retour - Version web améliorée */}
        <div className="relative bg-gradient-to-r from-purple-500 to-blue-300 text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-7xl mx-auto px-8 pt-8 pb-12">
            <button 
              onClick={handleGoBack}
              className="mb-6 p-2 -ml-2 hover:bg-white/20 rounded-full transition-colors inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Retour</span>
            </button>

            <h1 className="text-3xl font-bold mb-2">Aide & Support</h1>
            <p className="text-orange-100 text-base max-w-2xl">
              Tout ce que vous devez savoir pour profiter pleinement de DigiLib
            </p>
          </div>
        </div>

        {/* Tabs - Version web */}
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-2 bg-white dark:bg-gray-800 rounded-2xl p-1 shadow-sm -mt-4 relative z-10">
            <button
              onClick={() => setActiveTab('badges')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
                activeTab === 'badges'
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Award className="w-4 h-4" />
              Badges & Récompenses
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
                activeTab === 'faq'
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              Foire aux questions
            </button>
            <button
              onClick={() => setActiveTab('clubs')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all ${
                activeTab === 'clubs'
                  ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <Users className="w-4 h-4" />
              Clubs de lecture
            </button>
          </div>

          <div className="py-8 space-y-6">
            {/* ==================== SECTION BADGES ==================== */}
            {activeTab === 'badges' && (
              <>
                {/* Carte de progression */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-8 text-white">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div>
                        <p className="text-amber-100 text-sm">Votre score actuel</p>
                        <p className="text-4xl font-bold mt-1">{userScore} points</p>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2 text-center">
                        <p className="text-xs text-amber-100">Badge actuel</p>
                        <p className="text-xl font-bold">{currentBadge?.name || 'Débutant'}</p>
                      </div>
                    </div>
                    
                    {nextBadge ? (
                      <div className="mt-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span>{currentBadge.name}</span>
                          <span>{nextBadge.name}</span>
                        </div>
                        <div className="w-full bg-white/30 rounded-full h-3">
                          <div 
                            className="bg-white rounded-full h-3 transition-all duration-500" 
                            style={{ width: `${Math.min(100, progressPercentage)}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-amber-100 mt-3">
                          Plus que <strong className="font-bold">{pointsToNext} points</strong> pour atteindre le badge <strong>{nextBadge.name}</strong>
                        </p>
                      </div>
                    ) : (
                      <div className="mt-4 p-3 bg-green-500/30 rounded-xl text-center">
                        <p className="text-white font-medium">🎉 Félicitations ! Vous avez atteint le niveau maximum !</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Liste des badges */}
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-8 mb-4">Tous les badges</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {badges.map((badge, index) => {
                    const isUnlocked = userScore >= badge.pointsNeeded;
                    const isCurrent = currentBadge?.name === badge.name;
                    
                    return (
                      <div 
                        key={index} 
                        className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md border transition-all ${
                          isCurrent ? 'border-orange-400 ring-2 ring-orange-400/50' : 'border-gray-100 dark:border-gray-700'
                        } ${!isUnlocked ? 'opacity-75' : ''}`}
                      >
                        <div className={`bg-gradient-to-r ${badge.color} px-5 py-4 text-white`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {badge.icon}
                              <span className="font-bold text-xl">{badge.name}</span>
                            </div>
                            {isUnlocked ? (
                              <span className="text-xs bg-green-500 px-3 py-1 rounded-full"> Débloqué</span>
                            ) : (
                              <span className="text-xs bg-black/30 px-3 py-1 rounded-full">{badge.pointsNeeded} pts</span>
                            )}
                          </div>
                        </div>
                        <div className="p-5">
                          <p className={`text-sm ${badge.textColor} mb-4`}>{badge.description}</p>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm">
                              <BookOpen className="w-4 h-4 text-gray-400" />
                              <span className="text-gray-600 dark:text-gray-400">Jusqu'à <strong>{badge.maxBooks}</strong> livres</span>
                            </div>
                            {badge.perks.slice(0, 2).map((perk, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-green-500" />
                                <span className="text-gray-600 dark:text-gray-400">{perk}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Points */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                      Gagner des points
                    </h3>
                    <div className="space-y-3">
                      {waysToEarnPoints.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                          <div className="flex items-center gap-3">
                            <item.icon className={`w-5 h-5 ${item.color}`} />
                            <span className="text-gray-700 dark:text-gray-300">{item.action}</span>
                          </div>
                          <span className={`font-semibold ${item.color}`}>{item.points}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
                    <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-red-600 rotate-180" />
                      Perdre des points
                    </h3>
                    <div className="space-y-3">
                      {waysToLosePoints.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                          <div className="flex items-center gap-3">
                            <item.icon className={`w-5 h-5 ${item.color}`} />
                            <span className="text-gray-700 dark:text-gray-300">{item.action}</span>
                          </div>
                          <span className={`font-semibold ${item.color}`}>{item.points}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ==================== SECTION FAQ ==================== */}
            {activeTab === 'faq' && (
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-md border border-gray-100 dark:border-gray-700">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-4 flex items-center justify-between text-left font-medium text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <span className="text-base">{faq.question}</span>
                      {openFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-5 pt-0 text-gray-600 dark:text-gray-400 text-sm whitespace-pre-line border-t border-gray-100 dark:border-gray-700">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ==================== SECTION CLUBS ==================== */}
            {activeTab === 'clubs' && (
              <div className="space-y-6">
                {/* Introduction */}
                <div className="bg-gradient-to-r from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20 rounded-2xl p-8 border border-pink-100 dark:border-pink-800">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                      <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Clubs de lecture</h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Rejoignez une communauté de passionnés
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Partagez vos lectures, découvrez de nouveaux livres et participez à des événements exclusifs.
                  </p>
                </div>

                {/* Règles */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-orange-600" />
                    Règles et fonctionnement
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {clubRules.map((rule, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                          <rule.icon className="w-4 h-4 text-orange-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{rule.title}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{rule.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Comment rejoindre */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 text-lg">📖 Comment rejoindre un club ?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm flex items-center justify-center mx-auto mb-2">1</div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">Onglet <strong>"Clubs"</strong></p>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm flex items-center justify-center mx-auto mb-2">2</div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">Parcourez les clubs</p>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm flex items-center justify-center mx-auto mb-2">3</div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">Cliquez sur <strong>"Rejoindre"</strong></p>
                    </div>
                    <div className="text-center">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white text-sm flex items-center justify-center mx-auto mb-2">4</div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">Participez aux discussions</p>
                    </div>
                  </div>
                </div>

                {/* Avantages */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500" />
                    Avantages
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Rencontres avec des auteurs</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-gray-700 dark:text-gray-300">Lectures exclusives</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </WebLayout>
  );
}