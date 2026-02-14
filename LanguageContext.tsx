import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'mr';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.creators': 'Creators',
    'nav.brands': 'Brands',
    'nav.services': 'Services',
    'nav.whyUs': 'Why Us',
    'nav.bookCall': 'Book Free Call',
    
    // Hero
    'hero.headline': 'Grow on Social Media. Build Real Income.',
    'hero.subheadline': 'We help creators grow and help businesses get customers through influencer marketing.',
    'hero.cta1': 'Book Free Call',
    'hero.cta2': 'Learn More',
    
    // What We Do
    'whatWeDo.title': 'What We Do',
    'whatWeDo.subtitle': 'Helping creators and businesses succeed together',
    'whatWeDo.influencer.title': 'Influencer Marketing',
    'whatWeDo.influencer.point1': 'Right creators for your brand',
    'whatWeDo.influencer.point2': 'Honest promotions',
    'whatWeDo.influencer.point3': 'Full campaign support',
    'whatWeDo.creator.title': 'Creator Growth Support',
    'whatWeDo.creator.point1': 'Content guidance',
    'whatWeDo.creator.point2': 'Profile improvement',
    'whatWeDo.creator.point3': 'Brand deal preparation',
    'whatWeDo.business.title': 'Business Growth from Social Media',
    'whatWeDo.business.point1': 'Get customers from Instagram',
    'whatWeDo.business.point2': 'Build trust and visibility',
    'whatWeDo.business.point3': 'Affordable marketing support',
    'whatWeDo.course.title': 'Course & Digital Product Setup',
    'whatWeDo.course.point1': 'Help you create your course',
    'whatWeDo.course.point2': 'Selling system setup',
    'whatWeDo.course.point3': 'Simple launch guidance',
    
    // For Creators
    'forCreators.title': 'For Creators',
    'forCreators.subtitle': 'Turn your passion into a sustainable income',
    'forCreators.earnings.title': 'We Help With',
    'forCreators.earnings.collab': 'Brand collaborations',
    'forCreators.earnings.paid': 'Paid promotions',
    'forCreators.earnings.affiliate': 'Affiliate income',
    'forCreators.earnings.course': 'Course and workshop sales',
    'forCreators.earnings.brand': 'Personal brand growth',
    'forCreators.earnings.support': 'Long-term income support',
    'forCreators.support.title': 'Creator Support',
    'forCreators.support.guidance': 'Step-by-step guidance',
    'forCreators.support.zero': 'Zero to growth support',
    'forCreators.support.collaboration': 'Brand collaboration help',
    'forCreators.support.mentorship': 'Long-term mentorship',
    'forCreators.cta1': 'Apply as Creator',
    'forCreators.cta2': 'Book Instant Call',
    
    // For Brands
    'forBrands.title': 'For Brands & Businesses',
    'forBrands.subtitle': 'Reach your ideal customers through trusted creators',
    'forBrands.benefits.title': 'We Help',
    'forBrands.benefits.customers': 'More customers',
    'forBrands.benefits.reach': 'Reach real people',
    'forBrands.benefits.trust': 'Build local trust',
    'forBrands.benefits.roi': 'Better ROI than ads',
    'forBrands.benefits.suitable': 'Suitable for local and online businesses',
    'forBrands.cta1': 'Work With Us',
    'forBrands.cta2': 'Inquiry / Call Booking',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Complete influencer marketing solutions',
    'services.planning': 'Influencer campaign planning',
    'services.onboarding': 'Creator onboarding and verification',
    'services.promotions': 'Instagram reel and story promotions',
    'services.discovery': 'Local influencer discovery',
    'services.matchmaking': 'Creator-brand matchmaking',
    'services.execution': 'Campaign execution and reporting',
    'services.funnel': 'Course funnel and selling system setup',
    'services.leads': 'Lead generation support',
    'services.consulting': 'Personal brand consulting',
    
    // Why Us
    'whyUs.title': 'Why Choose Us',
    'whyUs.subtitle': 'What makes us different',
    'whyUs.point1': 'We understand Marathi creators',
    'whyUs.point2': 'Simple communication, no confusion',
    'whyUs.point3': 'Transparent working style',
    'whyUs.point4': 'Focus on real results',
    'whyUs.point5': 'Long-term partnership mindset',
    
    // How It Works
    'howItWorks.title': 'How It Works',
    'howItWorks.subtitle': 'Simple process, real results',
    'howItWorks.step1.title': 'Free Call',
    'howItWorks.step1.desc': 'Book a free consultation call with us',
    'howItWorks.step2.title': 'Understand Your Goal',
    'howItWorks.step2.desc': 'We listen and understand your needs',
    'howItWorks.step3.title': 'Plan & Execute',
    'howItWorks.step3.desc': 'Create and run your campaign',
    'howItWorks.step4.title': 'Grow Together',
    'howItWorks.step4.desc': 'Track results and scale success',
    
    // Testimonials
    'testimonials.title': 'Trusted by 70+ Creators & Businesses',
    'testimonials.subtitle': 'We have worked with over 70 creators, founders, and growing businesses across different niches.',
    'testimonials.1.text': 'redroze.media helped me get my first brand deal and understand content clearly.',
    'testimonials.1.name': 'Priya Deshmukh',
    'testimonials.1.role': 'Marathi Content Creator',
    'testimonials.2.text': 'Our business saw real customer inquiries through influencer marketing.',
    'testimonials.2.name': 'Rajesh Patil',
    'testimonials.2.role': 'Local Business Owner',
    'testimonials.3.text': 'Very simple process, honest guidance, and good results.',
    'testimonials.3.name': 'Sneha Kulkarni',
    'testimonials.3.role': 'Startup Founder',
    'testimonials.4.text': 'Best support for Marathi creators who want to grow seriously.',
    'testimonials.4.name': 'Amit Joshi',
    'testimonials.4.role': 'Content Creator',
    'testimonials.5.text': 'They really understand the local market and helped us connect with our audience.',
    'testimonials.5.name': 'Neha Shah',
    'testimonials.5.role': 'D2C Brand Owner',
    'testimonials.6.text': 'Finally found an agency that speaks our language and delivers results.',
    'testimonials.6.name': 'Vikram Shinde',
    'testimonials.6.role': 'Creator & Entrepreneur',
    
    // Footer
    'footer.tagline': 'We Help You Grow Using Social Media',
    'footer.followUs': 'Follow Us',
    
    // Chatbot
    'chatbot.title': 'How can we help you?',
    'chatbot.option1': 'I am a Creator',
    'chatbot.option2': 'I am a Business',
    'chatbot.option3': 'How can I earn from Instagram?',
    'chatbot.option4': 'Book a Free Call',
    'chatbot.close': 'Close',
  },
  mr: {
    // Navigation
    'nav.creators': 'Creators',
    'nav.brands': 'Brands',
    'nav.services': 'Services',
    'nav.whyUs': 'आम्हाला का निवडा',
    'nav.bookCall': 'फ्री कॉल बुक करा',
    
    // Hero
    'hero.headline': 'सोशल मीडियावर वाढा. खरी कमाई तयार करा.',
    'hero.subheadline': 'आम्ही creators ना वाढायला मदत करतो आणि businesses ला influencer marketing द्वारे ग्राहक मिळवून देतो.',
    'hero.cta1': 'फ्री कॉल बुक करा',
    'hero.cta2': 'अधिक जाणून घ्या',
    
    // What We Do
    'whatWeDo.title': 'आम्ही काय करतो',
    'whatWeDo.subtitle': 'Creators आणि businesses ला यशस्वी होण्यासाठी मदत',
    'whatWeDo.influencer.title': 'Influencer Marketing',
    'whatWeDo.influencer.point1': 'तुमच्या brand साठी योग्य creators',
    'whatWeDo.influencer.point2': 'प्रामाणिक promotions',
    'whatWeDo.influencer.point3': 'संपूर्ण campaign मदत',
    'whatWeDo.creator.title': 'Creator Growth Support',
    'whatWeDo.creator.point1': 'Content मार्गदर्शन',
    'whatWeDo.creator.point2': 'Profile सुधारणा',
    'whatWeDo.creator.point3': 'Brand deal तयारी',
    'whatWeDo.business.title': 'Social Media वरून Business वाढ',
    'whatWeDo.business.point1': 'Instagram वरून ग्राहक मिळवा',
    'whatWeDo.business.point2': 'विश्वास आणि visibility वाढवा',
    'whatWeDo.business.point3': 'परवडणारी marketing मदत',
    'whatWeDo.course.title': 'Course आणि Digital Product सेटअप',
    'whatWeDo.course.point1': 'तुमचा course तयार करण्यात मदत',
    'whatWeDo.course.point2': 'विक्री system सेटअप',
    'whatWeDo.course.point3': 'सोपा launch मार्गदर्शन',
    
    // For Creators
    'forCreators.title': 'Creators साठी',
    'forCreators.subtitle': 'तुमच्या passion ला स्थिर उत्पन्नात बदला',
    'forCreators.earnings.title': 'आम्ही मदत करतो',
    'forCreators.earnings.collab': 'Brand collaborations',
    'forCreators.earnings.paid': 'Paid promotions',
    'forCreators.earnings.affiliate': 'Affiliate उत्पन्न',
    'forCreators.earnings.course': 'Course आणि workshop विक्री',
    'forCreators.earnings.brand': 'Personal brand वाढ',
    'forCreators.earnings.support': 'दीर्घकालीन उत्पन्न मदत',
    'forCreators.support.title': 'Creator सपोर्ट',
    'forCreators.support.guidance': 'पायरी-पायरी मार्गदर्शन',
    'forCreators.support.zero': 'Zero ते वाढ मदत',
    'forCreators.support.collaboration': 'Brand collaboration मदत',
    'forCreators.support.mentorship': 'दीर्घकालीन mentorship',
    'forCreators.cta1': 'Creator म्हणून अर्ज करा',
    'forCreators.cta2': 'लगेच कॉल बुक करा',
    
    // For Brands
    'forBrands.title': 'Brands आणि Businesses साठी',
    'forBrands.subtitle': 'विश्वासू creators द्वारे तुमच्या आदर्श ग्राहकांपर्यंत पोहोचा',
    'forBrands.benefits.title': 'आम्ही मदत करतो',
    'forBrands.benefits.customers': 'अधिक ग्राहक',
    'forBrands.benefits.reach': 'खऱ्या लोकांपर्यंत पोहोचा',
    'forBrands.benefits.trust': 'स्थानिक विश्वास निर्माण करा',
    'forBrands.benefits.roi': 'Ads पेक्षा चांगला ROI',
    'forBrands.benefits.suitable': 'स्थानिक आणि ऑनलाइन businesses साठी योग्य',
    'forBrands.cta1': 'आमच्याबरोबर काम करा',
    'forBrands.cta2': 'चौकशी / कॉल बुकिंग',
    
    // Services
    'services.title': 'आमच्या सेवा',
    'services.subtitle': 'संपूर्ण influencer marketing समाधान',
    'services.planning': 'Influencer campaign योजना',
    'services.onboarding': 'Creator onboarding आणि सत्यापन',
    'services.promotions': 'Instagram reel आणि story promotions',
    'services.discovery': 'स्थानिक influencer शोध',
    'services.matchmaking': 'Creator-brand जुळवणी',
    'services.execution': 'Campaign अंमलबजावणी आणि अहवाल',
    'services.funnel': 'Course funnel आणि विक्री system सेटअप',
    'services.leads': 'Lead generation सपोर्ट',
    'services.consulting': 'Personal brand सल्लामसलत',
    
    // Why Us
    'whyUs.title': 'आम्हाला का निवडा',
    'whyUs.subtitle': 'आम्ही वेगळे काय आहोत',
    'whyUs.point1': 'आम्ही मराठी creators समजतो',
    'whyUs.point2': 'सोपा संवाद, गोंधळ नाही',
    'whyUs.point3': 'पारदर्शक कामकाज पद्धत',
    'whyUs.point4': 'खऱ्या परिणामांवर लक्ष',
    'whyUs.point5': 'दीर्घकालीन भागीदारी मानसिकता',
    
    // How It Works
    'howItWorks.title': 'हे कसे काम करते',
    'howItWorks.subtitle': 'सोपी प्रक्रिया, खरे परिणाम',
    'howItWorks.step1.title': 'फ्री कॉल',
    'howItWorks.step1.desc': 'आमच्याबरोबर फ्री सल्लामसलत कॉल बुक करा',
    'howItWorks.step2.title': 'तुमचे ध्येय समजून घ्या',
    'howItWorks.step2.desc': 'आम्ही ऐकतो आणि तुमच्या गरजा समजतो',
    'howItWorks.step3.title': 'योजना आणि अंमलबजावणी',
    'howItWorks.step3.desc': 'तुमची campaign तयार आणि चालवा',
    'howItWorks.step4.title': 'एकत्र वाढा',
    'howItWorks.step4.desc': 'परिणाम ट्रॅक करा आणि यश वाढवा',
    
    // Testimonials
    'testimonials.title': '70+ Creators आणि Businesses द्वारे विश्वासार्ह',
    'testimonials.subtitle': 'आम्ही विविध niches मधील 70 पेक्षा जास्त creators, founders आणि वाढत्या businesses सोबत काम केले आहे.',
    'testimonials.1.text': 'redroze.media ने मला माझा पहिला brand deal मिळवून दिला आणि content स्पष्टपणे समजावून सांगितले.',
    'testimonials.1.name': 'प्रिया देशमुख',
    'testimonials.1.role': 'मराठी Content Creator',
    'testimonials.2.text': 'आमच्या व्यवसायाला influencer marketing द्वारे खऱ्या ग्राहकांच्या चौकशी मिळाल्या.',
    'testimonials.2.name': 'राजेश पाटील',
    'testimonials.2.role': 'स्थानिक व्यवसाय मालक',
    'testimonials.3.text': 'अतिशय सोपी प्रक्रिया, प्रामाणिक मार्गदर्शन आणि चांगले परिणाम.',
    'testimonials.3.name': 'स्नेहा कुलकर्णी',
    'testimonials.3.role': 'Startup संस्थापक',
    'testimonials.4.text': 'गंभीरपणे वाढू इच्छिणाऱ्या मराठी creators साठी उत्तम सपोर्ट.',
    'testimonials.4.name': 'अमित जोशी',
    'testimonials.4.role': 'Content Creator',
    'testimonials.5.text': 'ते खरोखरच स्थानिक बाजार समजतात आणि आम्हाला आमच्या प्रेक्षकांशी जोडण्यात मदत केली.',
    'testimonials.5.name': 'नेहा शाह',
    'testimonials.5.role': 'D2C Brand मालक',
    'testimonials.6.text': 'शेवटी एक agency सापडली जी आमची भाषा बोलते आणि परिणाम देते.',
    'testimonials.6.name': 'विक्रम शिंदे',
    'testimonials.6.role': 'Creator आणि उद्योजक',
    
    // Footer
    'footer.tagline': 'आम्ही तुम्हाला Social Media वापरून वाढण्यास मदत करतो',
    'footer.followUs': 'आम्हाला फॉलो करा',
    
    // Chatbot
    'chatbot.title': 'आम्ही तुम्हाला कशी मदत करू शकतो?',
    'chatbot.option1': 'मी एक Creator आहे',
    'chatbot.option2': 'मी एक Business आहे',
    'chatbot.option3': 'Instagram वरून मी कशी कमाई करू शकतो?',
    'chatbot.option4': 'फ्री कॉल बुक करा',
    'chatbot.close': 'बंद करा',
  },
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'mr' : 'en'));
  };

  // Update document language attribute
  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};