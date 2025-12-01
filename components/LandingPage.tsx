import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Mail, Lock } from 'lucide-react';
import { TeaserGenerator } from './TeaserGenerator';
import { LaunchState, Language, Subscriber } from '../types';

interface LandingPageProps {
  onNavigateToAdmin: () => void;
}

const translations = {
  en: {
    comingSoon: "Coming Soon",
    heroTitle1: "Redefining",
    heroTitle2: "The Future",
    heroDesc: "We're building something that will change the way you experience the digital world. Be the first to know.",
    emailPlaceholder: "Enter your email address",
    joinBtn: "Join Waitlist",
    joining: "Joining...",
    success: "You're on the list. We'll be in touch.",
    spamNote: "No spam. Unsubscribe anytime. Join 2,000+ early adopters.",
    founder: "Founder & Lead",
    building: "Building in public",
    copyright: "All rights reserved.",
    interceptSignal: "Intercept Signal",
    decoding: "Decoding transmission...",
    refresh: "Refresh Signal",
    error: "Signal interrupted."
  },
  ar: {
    comingSoon: "قريباً",
    heroTitle1: "إعادة تعريف",
    heroTitle2: "المستقبل",
    heroDesc: "نحن نبني شيئًا سيغير طريقتك في تجربة العالم الرقمي. كن أول من يعلم.",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    joinBtn: "انضم للقائمة",
    joining: "جاري الانضمام...",
    success: "تم تسجيلك في القائمة. سنكون على اتصال.",
    spamNote: "لا رسائل مزعجة. يمكنك إلغاء الاشتراك في أي وقت. انضم لأكثر من 2000 مشترك.",
    founder: "المؤسس والقائد",
    building: "نبني علنًا",
    copyright: "جميع الحقوق محفوظة.",
    interceptSignal: "اعتراض الإشارة",
    decoding: "جاري فك التشفير...",
    refresh: "تحديث الإشارة",
    error: "انقطع الاتصال."
  },
  fr: {
    comingSoon: "Bientôt Disponible",
    heroTitle1: "Redéfinir",
    heroTitle2: "Le Futur",
    heroDesc: "Nous construisons quelque chose qui changera votre expérience du monde numérique. Soyez le premier informé.",
    emailPlaceholder: "Entrez votre adresse email",
    joinBtn: "Rejoindre la liste",
    joining: "Inscription...",
    success: "Vous êtes sur la liste. Nous vous contacterons.",
    spamNote: "Pas de spam. Désinscription à tout moment. Rejoignez +2 000 pionniers.",
    founder: "Fondateur & Lead",
    building: "Construction en public",
    copyright: "Tous droits réservés.",
    interceptSignal: "Intercepter le signal",
    decoding: "Décodage de la transmission...",
    refresh: "Rafraîchir le signal",
    error: "Signal interrompu."
  }
};

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToAdmin }) => {
  const [lang, setLang] = useState<Language>('en');
  const [formState, setFormState] = useState<LaunchState>({
    email: '',
    isSubmitting: false,
    isSuccess: false,
  });

  const t = translations[lang];
  const isRTL = lang === 'ar';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email) return;

    setFormState(prev => ({ ...prev, isSubmitting: true }));
    
    // Save to localStorage to simulate backend
    try {
      const existing: Subscriber[] = JSON.parse(localStorage.getItem('waitlist') || '[]');
      const newSubscriber: Subscriber = {
        email: formState.email,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
      };
      existing.push(newSubscriber);
      localStorage.setItem('waitlist', JSON.stringify(existing));
    } catch (error) {
      console.error("Failed to save subscriber", error);
    }
    
    // Simulate API call delay
    setTimeout(() => {
      setFormState({ email: '', isSubmitting: false, isSuccess: true });
    }, 1500);
  };

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`relative min-h-screen flex flex-col font-sans text-stone-900 selection:bg-purple-200 selection:text-purple-900 ${isRTL ? 'font-sans' : ''}`}>
      
      {/* Language Switcher */}
      <div className={`absolute top-6 ${isRTL ? 'left-6' : 'right-6'} z-50 flex items-center gap-2`}>
        <div className="flex bg-white/50 backdrop-blur-md rounded-full p-1 border border-stone-200 shadow-sm">
          {(['en', 'fr', 'ar'] as Language[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === l 
                  ? 'bg-stone-900 text-white shadow-sm' 
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <main className="flex-grow flex flex-col items-center justify-center p-6 relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Main Card Container */}
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center text-center space-y-12">
          
          {/* Logo Section */}
          <div className="relative group perspective-1000">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-200 to-blue-200 rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition duration-1000 animate-pulse"></div>
            <div className="relative animate-float">
               <img 
                 src="https://ik.imagekit.io/qpiiumjkc/1.png?updatedAt=1764523946686" 
                 alt="Logo" 
                 className="h-32 w-auto md:h-40 object-contain drop-shadow-xl"
               />
            </div>
          </div>

          {/* Typography Section */}
          <div className="space-y-6">
            <div className="inline-block px-3 py-1 rounded-full border border-purple-200 bg-purple-50 text-purple-800 text-xs font-semibold tracking-wider uppercase mb-4 backdrop-blur-sm shadow-sm">
              {t.comingSoon}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-stone-900 drop-shadow-sm">
              <span className="bg-clip-text text-transparent bg-gradient-to-b from-stone-900 to-stone-600">
                {t.heroTitle1}
              </span><br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600">
                {t.heroTitle2}
              </span>
            </h1>
            
            <p className="text-stone-600 text-lg md:text-xl max-w-lg mx-auto leading-relaxed font-medium">
              {t.heroDesc}
            </p>
          </div>

          {/* Email Capture */}
          <div className="w-full max-w-md mx-auto">
             {!formState.isSuccess ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <div className={`absolute inset-y-0 ${isRTL ? 'right-0 pr-3' : 'left-0 pl-3'} flex items-center pointer-events-none text-stone-400`}>
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder={t.emailPlaceholder}
                    className={`w-full py-3 bg-white/70 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/50 text-stone-900 placeholder-stone-400 transition-all backdrop-blur-sm shadow-sm ${
                      isRTL ? 'pr-10 pl-4' : 'pl-10 pr-4'
                    }`}
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  disabled={formState.isSubmitting}
                  className="px-6 py-3 bg-stone-900 text-stone-50 font-bold rounded-xl hover:bg-stone-800 focus:outline-none focus:ring-2 focus:ring-stone-500/50 focus:ring-offset-2 focus:ring-offset-[#FDFBF7] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed group shadow-lg shadow-stone-900/10"
                >
                  {formState.isSubmitting ? (
                    t.joining
                  ) : (
                    <>
                      {t.joinBtn}
                      {isRTL ? (
                         <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                      ) : (
                         <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      )}
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-center gap-3 text-green-700 animate-fade-in shadow-sm">
                <div className="bg-green-100 p-2 rounded-full">
                  <Check size={20} />
                </div>
                <span className="font-medium">{t.success}</span>
              </div>
            )}
            <p className="mt-3 text-xs text-stone-500">
              {t.spamNote}
            </p>
          </div>

          {/* AI Feature */}
          <TeaserGenerator lang={lang} translations={t} />

          {/* Founder Section - Moved here with Animation */}
          <div className="mt-16 flex flex-col items-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative group cursor-default">
               <div className="absolute -inset-1 bg-gradient-to-tr from-purple-400 to-indigo-400 rounded-full opacity-60 blur-md group-hover:opacity-100 transition duration-500"></div>
               <img 
                 src="https://ik.imagekit.io/qpiiumjkc/pprofile.jpg?updatedAt=1764523700828" 
                 alt="Founder" 
                 className="relative w-20 h-20 rounded-full border-4 border-[#FDFBF7] object-cover shadow-xl transform group-hover:scale-105 transition duration-500"
               />
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-sm font-bold text-stone-900 tracking-wide uppercase">{t.founder}</h3>
              <p className="text-xs text-stone-500 mt-1">{t.building}</p>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full p-6 border-t border-stone-200 backdrop-blur-md bg-white/30">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-2">
             <span className="text-xs text-stone-500">
                © {new Date().getFullYear()} Inc. {t.copyright}
             </span>
             <button 
               onClick={onNavigateToAdmin} 
               className="text-stone-300 hover:text-stone-500 transition-colors p-1"
               aria-label="Admin Access"
             >
               <Lock className="w-3 h-3" />
             </button>
          </div>
        </div>
      </footer>
    </div>
  );
};