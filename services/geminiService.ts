import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is missing. Using fallback response.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

type Language = 'en' | 'ar' | 'fr';

export const generateCrypticTeaser = async (lang: Language = 'en'): Promise<string> => {
  const ai = getClient();
  
  const languageNames = {
    en: "English",
    ar: "Arabic",
    fr: "French"
  };

  const currentLangName = languageNames[lang];

  if (!ai) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const fallbacks = {
      en: [
        "The future is built by those who dare to dream.",
        "Silence precedes the loudest revolutions.",
        "What comes next will change everything.",
      ],
      ar: [
        "المستقبل يبنيه من يجرؤ على الحلم.",
        "الصمت يسبق أعظم الثورات.",
        "ما هو قادم سيغير كل شيء.",
      ],
      fr: [
        "Le futur appartient à ceux qui osent rêver.",
        "Le silence précède les plus grandes révolutions.",
        "Ce qui arrive changera tout.",
      ]
    };
    
    const langFallbacks = fallbacks[lang] || fallbacks.en;
    return langFallbacks[Math.floor(Math.random() * langFallbacks.length)];
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are the AI conscience of a mysterious, high-tech stealth startup. Write a very short, cryptic, captivating one-sentence teaser about the upcoming launch in ${currentLangName}. Maximum 12 words. Do not describe specific features, just the feeling of innovation.`,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    if (lang === 'ar') return "شيء استثنائي يلوح في الأفق.";
    if (lang === 'fr') return "Quelque chose d'extraordinaire est à l'horizon.";
    return "Something extraordinary is on the horizon.";
  }
};