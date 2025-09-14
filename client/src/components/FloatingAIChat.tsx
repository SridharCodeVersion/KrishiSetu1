
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageCircle, 
  X, 
  Send, 
  Mic, 
  MicOff, 
  Bot, 
  User,
  Volume2,
  Globe,
  Sparkles,
  StopCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: Date;
  language?: string;
  suggestions?: string[];
}

interface FloatingAIChatProps {
  currentLanguage: string;
}

const suggestedPrompts = {
  EN: [
    "Check my soil health",
    "What crop should I plant now?",
    "Show weather forecast",
    "Market prices for wheat",
    "Diagnose my crop image",
    "Government schemes available"
  ],
  HI: [
    "मेरी मिट्टी का स्वास्थ्य जांचें",
    "अब कौन सी फसल लगानी चाहिए?",
    "मौसम पूर्वानुमान दिखाएं",
    "गेहूं की बाजार कीमतें",
    "मेरी फसल रोग का निदान करें",
    "उपलब्ध सरकारी योजनाएं"
  ],
  MR: [
    "माझ्या मातीचे आरोग्य तपासा",
    "आता कोणते पीक लावावे?",
    "हवामान अंदाज दाखवा",
    "गहूच्या बाजार भावा",
    "माझ्या पिकाच्या आजाराचे निदान करा",
    "उपलब्ध सरकारी योजना"
  ],
  GU: [
    "મારી માટીની તંદુરસ્તી તપાસો",
    "હવે કયો પાક લગાવવો જોઈએ?",
    "હવામાનની આગાહી બતાવો",
    "ઘઉંના બજાર ભાવ",
    "મારા પાકના રોગનું નિદાન કરો",
    "ઉપલબ્ધ સરકારી યોજનાઓ"
  ],
  TA: [
    "என் மண்ணின் ஆரோக்கியத்தை சோதிக்கவும்",
    "இப்போது எந்த பயிர் நடவு செய்ய வேண்டும்?",
    "வானிலை முன்னறிவிப்பு காட்டவும்",
    "கோதுமையின் சந்தை விலைகள்",
    "என் பயிர் நோயைக் கண்டறியவும்",
    "கிடைக்கும் அரசு திட்டங்கள்"
  ]
};

const quickActions = [
  { icon: "🌱", text: "Soil Analysis", action: "soil-health" },
  { icon: "🌾", text: "Crop Advice", action: "crop-recommendations" },
  { icon: "🌤️", text: "Weather", action: "weather-alerts" },
  { icon: "📈", text: "Prices", action: "market-prices" }
];

const translations = {
  EN: {
    "Ask anything about farming...": "Ask anything about farming...",
    "KRISHI-AI": "KRISHI-AI",
    "Online": "Online",
    "Hello! I'm your AI farming assistant. How can I help you today?": "Hello! I'm your AI farming assistant. How can I help you today?"
  },
  HI: {
    "Ask anything about farming...": "कृषि के बारे में कुछ भी पूछें...",
    "KRISHI-AI": "कृषि-AI",
    "Online": "ऑनलाइन",
    "Hello! I'm your AI farming assistant. How can I help you today?": "नमस्ते! मैं आपका AI कृषि सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?"
  },
  MR: {
    "Ask anything about farming...": "शेतीबद्दल काहीही विचारा...",
    "KRISHI-AI": "कृषी-AI",
    "Online": "ऑनलाइन",
    "Hello! I'm your AI farming assistant. How can I help you today?": "नमस्कार! मी तुमचा AI कृषी सहाय्यक आहे। आज मी तुमची कशी मदत करू शकतो?"
  },
  GU: {
    "Ask anything about farming...": "ખેતી વિશે કંઈપણ પૂછો...",
    "KRISHI-AI": "કૃષિ-AI",
    "Online": "ઓનલાઇન",
    "Hello! I'm your AI farming assistant. How can I help you today?": "નમસ્તે! હું તમારો AI કૃષિ સહાયક છું। આજે હું તમારી કેવી રીતે મદદ કરી શકું?"
  },
  TA: {
    "Ask anything about farming...": "விவசாயம் பற்றி எதுவும் கேளுங்கள்...",
    "KRISHI-AI": "கிருஷி-AI",
    "Online": "ஆன்லைன்",
    "Hello! I'm your AI farming assistant. How can I help you today?": "வணக்கம்! நான் உங்கள் AI விவசாய உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?"
  }
};

export default function FloatingAIChat({ currentLanguage }: FloatingAIChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [recognition, setRecognition] = useState<SpeechRecognition | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = (key: string) => {
    return translations[currentLanguage as keyof typeof translations]?.[key] || key;
  };

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = getLanguageCode(currentLanguage);
      
      recognitionInstance.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsRecording(false);
      };
      
      recognitionInstance.onerror = () => {
        setIsRecording(false);
      };
      
      recognitionInstance.onend = () => {
        setIsRecording(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, [currentLanguage]);

  // Initialize welcome message based on language
  useEffect(() => {
    setMessages([{
      id: "1",
      content: t("Hello! I'm your AI farming assistant. How can I help you today?"),
      sender: "ai",
      timestamp: new Date(),
      suggestions: suggestedPrompts[currentLanguage as keyof typeof suggestedPrompts]?.slice(0, 3) || ["Check soil health", "Weather forecast", "Crop recommendations"]
    }]);
  }, [currentLanguage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getLanguageCode = (lang: string) => {
    const langMap: { [key: string]: string } = {
      'EN': 'en-US',
      'HI': 'hi-IN',
      'MR': 'mr-IN',
      'GU': 'gu-IN',
      'TA': 'ta-IN'
    };
    return langMap[lang] || 'en-US';
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
      language: currentLanguage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Generate AI response
    setTimeout(() => {
      const aiResponse = generateAdvancedAIResponse(content, currentLanguage);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse.content,
        sender: "ai",
        timestamp: new Date(),
        suggestions: aiResponse.suggestions
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAdvancedAIResponse = (userInput: string, language: string): { content: string; suggestions: string[] } => {
    const input = userInput.toLowerCase();
    
    // Comprehensive response system based on keywords
    if (input.includes("soil") || input.includes("health") || input.includes("मिट्टी") || input.includes("माती") || input.includes("માટી") || input.includes("மண்")) {
      const responses = {
        EN: {
          content: "🌱 **Soil Health Analysis:**\n\n✅ **Current Status:** Good overall health\n📊 **pH Level:** 6.8 (Optimal: 6.0-7.0)\n🧪 **Nutrients:**\n- Nitrogen: 85% adequate\n- Phosphorus: 60% (needs improvement)\n- Potassium: 75% good\n- Organic Matter: 3.2%\n\n💡 **Recommendations:**\n- Add compost to improve phosphorus\n- Consider green manure for organic matter\n- Test again in 3 months",
          suggestions: ["View detailed soil report", "Fertilizer recommendations", "Organic farming tips", "Soil improvement guide"]
        },
        HI: {
          content: "🌱 **मिट्टी स्वास्थ्य विश्लेषण:**\n\n✅ **वर्तमान स्थिति:** समग्र रूप से अच्छा स्वास्थ्य\n📊 **pH स्तर:** 6.8 (उत्तम: 6.0-7.0)\n🧪 **पोषक तत्व:**\n- नाइट्रोजन: 85% पर्याप्त\n- फास्फोरस: 60% (सुधार की आवश्यकता)\n- पोटैशियम: 75% अच्छा\n- जैविक पदार्थ: 3.2%\n\n💡 **सुझाव:**\n- फास्फोरस बढ़ाने के लिए कंपोस्ट डालें\n- जैविक पदार्थ के लिए हरी खाद का विचार करें\n- 3 महीने में फिर से जांच करें",
          suggestions: ["विस्तृत मिट्टी रिपोर्ट देखें", "उर्वरक सुझाव", "जैविक खेती टिप्स", "मिट्टी सुधार गाइड"]
        }
      };
      return responses[language as keyof typeof responses] || responses.EN;
    }
    
    if (input.includes("crop") || input.includes("plant") || input.includes("फसल") || input.includes("पीक") || input.includes("પાક") || input.includes("பயிர்")) {
      const responses = {
        EN: {
          content: "🌾 **Crop Recommendation System:**\n\n🎯 **Best Crops for Your Region:**\n\n1. **Wheat (HD-2967)** - 92% match\n   - Expected yield: 45-50 quintals/hectare\n   - Profit potential: ₹35,000-40,000/acre\n   - Sowing time: Nov 15 - Dec 15\n\n2. **Mustard (Pusa Bold)** - 88% match\n   - Expected yield: 18-22 quintals/hectare\n   - Profit potential: ₹45,000-55,000/acre\n   - Sowing time: Oct 15 - Nov 15\n\n3. **Gram (Chickpea)** - 85% match\n   - Expected yield: 20-25 quintals/hectare\n   - Profit potential: ₹40,000-50,000/acre\n\n💰 **Market Analysis:** Wheat prices trending up 8% this month",
          suggestions: ["Detailed crop comparison", "Planting schedule", "Profit calculator", "Seed varieties"]
        },
        HI: {
          content: "🌾 **फसल सुझाव प्रणाली:**\n\n🎯 **आपके क्षेत्र के लिए सर्वोत्तम फसलें:**\n\n1. **गेहूं (HD-2967)** - 92% मैच\n   - अपेक्षित उत्पादन: 45-50 क्विंटल/हेक्टेयर\n   - लाभ संभावना: ₹35,000-40,000/एकड़\n   - बुआई समय: 15 नवंबर - 15 दिसंबर\n\n2. **सरसों (पूसा बोल्ड)** - 88% मैच\n   - अपेक्षित उत्पादन: 18-22 क्विंटल/हेक्टेयर\n   - लाभ संभावना: ₹45,000-55,000/एकड़\n   - बुआई समय: 15 अक्टूबर - 15 नवंबर\n\n3. **चना** - 85% मैच\n   - अपेक्षित उत्पादन: 20-25 क्विंटल/हेक्टेयर\n   - लाभ संभावना: ₹40,000-50,000/एकड़\n\n💰 **बाजार विश्लेषण:** गेहूं की कीमतें इस महीने 8% ऊपर की प्रवृत्ति",
          suggestions: ["विस्तृत फसल तुलना", "रोपण अनुसूची", "लाभ कैलकुलेटर", "बीज किस्में"]
        }
      };
      return responses[language as keyof typeof responses] || responses.EN;
    }
    
    if (input.includes("weather") || input.includes("rain") || input.includes("मौसम") || input.includes("हवामान") || input.includes("હવામાન") || input.includes("வானிலை")) {
      const responses = {
        EN: {
          content: "🌤️ **Weather Forecast & Agricultural Advisory:**\n\n📅 **Next 7 Days:**\n- **Today:** 28°C, Partly cloudy, 20% rain chance\n- **Tomorrow:** 26°C, Light rain expected (8mm), 80% chance\n- **Day 3:** 24°C, Heavy rain (25mm), 95% chance\n- **Day 4-7:** Clear skies, 29-31°C\n\n⚠️ **Agricultural Alerts:**\n- 🌧️ Postpone spraying for next 3 days\n- 🚜 Good time for land preparation after rain\n- 🌱 Ideal conditions for seed germination\n- 🦗 Monitor for pest activity post-rain\n\n💡 **Irrigation Schedule:** Reduce watering for next 4 days",
          suggestions: ["Detailed weather map", "Pest alert system", "Irrigation planner", "Farm activity calendar"]
        },
        HI: {
          content: "🌤️ **मौसम पूर्वानुमान और कृषि सलाह:**\n\n📅 **अगले 7 दिन:**\n- **आज:** 28°C, आंशिक बादल, 20% बारिश की संभावना\n- **कल:** 26°C, हल्की बारिश अपेक्षित (8mm), 80% संभावना\n- **दिन 3:** 24°C, भारी बारिश (25mm), 95% संभावना\n- **दिन 4-7:** साफ आसमान, 29-31°C\n\n⚠️ **कृषि चेतावनी:**\n- 🌧️ अगले 3 दिनों के लिए छिड़काव स्थगित करें\n- 🚜 बारिश के बाद भूमि तैयारी का अच्छा समय\n- 🌱 बीज अंकुरण के लिए आदर्श स्थितियां\n- 🦗 बारिश के बाद कीट गतिविधि की निगरानी करें\n\n💡 **सिंचाई अनुसूची:** अगले 4 दिनों के लिए पानी कम करें",
          suggestions: ["विस्तृत मौसम मानचित्र", "कीट चेतावनी प्रणाली", "सिंचाई योजनाकार", "खेत गतिविधि कैलेंडर"]
        }
      };
      return responses[language as keyof typeof responses] || responses.EN;
    }
    
    if (input.includes("price") || input.includes("market") || input.includes("कीमत") || input.includes("बाजार") || input.includes("भाव") || input.includes("કિંમત") || input.includes("விலை")) {
      const responses = {
        EN: {
          content: "💰 **Live Market Prices & Trends:**\n\n📈 **Today's Rates (per quintal):**\n- **Wheat:** ₹2,850 (↑5% from last week)\n- **Rice:** ₹3,200 (↓2% from last week)\n- **Mustard:** ₹6,200 (↑8% from last week)\n- **Gram:** ₹5,800 (↑3% from last week)\n- **Cotton:** ₹7,500 (↑12% from last week)\n\n🎯 **Market Intelligence:**\n- Wheat demand increasing due to export orders\n- Best selling time: Next 15-20 days\n- Storage recommended for cotton (price rise expected)\n\n📊 **Profit Analysis:**\n- Mustard showing highest profit margins\n- Cotton futures looking bullish for next quarter",
          suggestions: ["Price trend analysis", "Best selling strategy", "Storage guidance", "Export opportunities"]
        },
        HI: {
          content: "💰 **लाइव बाजार मूल्य और रुझान:**\n\n📈 **आज की दरें (प्रति क्विंटल):**\n- **गेहूं:** ₹2,850 (पिछले सप्ताह से ↑5%)\n- **चावल:** ₹3,200 (पिछले सप्ताह से ↓2%)\n- **सरसों:** ₹6,200 (पिछले सप्ताह से ↑8%)\n- **चना:** ₹5,800 (पिछले सप्ताह से ↑3%)\n- **कपास:** ₹7,500 (पिछले सप्ताह से ↑12%)\n\n🎯 **बाजार बुद्धि:**\n- निर्यात आदेशों के कारण गेहूं की मांग बढ़ रही है\n- सबसे अच्छा बिक्री समय: अगले 15-20 दिन\n- कपास के लिए भंडारण की सिफारिश (कीमत वृद्धि अपेक्षित)\n\n📊 **लाभ विश्लेषण:**\n- सरसों उच्चतम लाभ मार्जिन दिखा रहा है\n- अगली तिमाही के लिए कपास का भविष्य तेजी से दिख रहा है",
          suggestions: ["मूल्य रुझान विश्लेषण", "सर्वोत्तम बिक्री रणनीति", "भंडारण मार्गदर्शन", "निर्यात अवसर"]
        }
      };
      return responses[language as keyof typeof responses] || responses.EN;
    }

    if (input.includes("disease") || input.includes("pest") || input.includes("रोग") || input.includes("कीट") || input.includes("आजार") || input.includes("રોગ") || input.includes("நோய்")) {
      const responses = {
        EN: {
          content: "🔬 **Disease & Pest Management:**\n\n📸 **Upload crop image for AI diagnosis**\n\n⚠️ **Common Issues This Season:**\n\n1. **Leaf Rust in Wheat**\n   - Symptoms: Orange pustules on leaves\n   - Treatment: Propiconazole spray\n   - Prevention: Resistant varieties\n\n2. **Aphids in Mustard**\n   - Symptoms: Curled leaves, sticky honeydew\n   - Treatment: Neem oil or Imidacloprid\n   - Prevention: Regular monitoring\n\n3. **Bacterial Blight in Rice**\n   - Symptoms: Water-soaked lesions\n   - Treatment: Copper-based fungicide\n   - Prevention: Crop rotation\n\n🌿 **Organic Solutions Available**",
          suggestions: ["Upload crop image", "Organic treatments", "Prevention guide", "Expert consultation"]
        },
        HI: {
          content: "🔬 **रोग और कीट प्रबंधन:**\n\n📸 **AI निदान के लिए फसल छवि अपलोड करें**\n\n⚠️ **इस मौसम की सामान्य समस्याएं:**\n\n1. **गेहूं में पत्ती का जंग**\n   - लक्षण: पत्तियों पर नारंगी पस्ट्यूल\n   - उपचार: प्रोपिकोनाज़ोल स्प्रे\n   - रोकथाम: प्रतिरोधी किस्में\n\n2. **सरसों में माहू**\n   - लक्षण: मुड़ी हुई पत्तियां, चिपचिपा शहद\n   - उपचार: नीम का तेल या इमिडाक्लोप्रिड\n   - रोकथाम: नियमित निगरानी\n\n3. **चावल में बैक्टीरियल ब्लाइट**\n   - लक्षण: पानी से भीगे घाव\n   - उपचार: कॉपर-आधारित कवकनाशी\n   - रोकथाम: फसल चक्र\n\n🌿 **जैविक समाधान उपलब्ध**",
          suggestions: ["फसल छवि अपलोड करें", "जैविक उपचार", "रोकथाम गाइड", "विशेषज्ञ परामर्श"]
        }
      };
      return responses[language as keyof typeof responses] || responses.EN;
    }

    if (input.includes("scheme") || input.includes("loan") || input.includes("subsidy") || input.includes("योजना") || input.includes("ऋण") || input.includes("सब्सिडी") || input.includes("योजना") || input.includes("લોન") || input.includes("திட்டம்")) {
      const responses = {
        EN: {
          content: "🏛️ **Government Schemes & Financial Support:**\n\n💰 **Available Schemes:**\n\n1. **PM-KISAN (Income Support)**\n   - ₹6,000/year direct cash transfer\n   - Status: ✅ Eligible\n   - Next installment: March 2024\n\n2. **Kisan Credit Card**\n   - Crop loans up to ₹3 lakh\n   - Interest rate: 7% (4% with subsidy)\n   - Status: ✅ Pre-approved\n\n3. **Solar Pump Subsidy**\n   - 90% subsidy on solar irrigation\n   - Max benefit: ₹4.8 lakh\n   - Application: Open\n\n4. **Crop Insurance (PMFBY)**\n   - Premium: 2% for Kharif crops\n   - Coverage: Up to ₹2 lakh\n   - Enrollment: Before sowing\n\n📋 **Documents Needed:** Aadhaar, Land records, Bank account",
          suggestions: ["Apply for schemes", "Loan calculator", "Document checklist", "Application status"]
        },
        HI: {
          content: "🏛️ **सरकारी योजनाएं और वित्तीय सहायता:**\n\n💰 **उपलब्ध योजनाएं:**\n\n1. **PM-KISAN (आय सहायता)**\n   - ₹6,000/वर्ष प्रत्यक्ष नकद हस्तांतरण\n   - स्थिति: ✅ पात्र\n   - अगली किस्त: मार्च 2024\n\n2. **किसान क्रेडिट कार्ड**\n   - ₹3 लाख तक फसल ऋण\n   - ब्याज दर: 7% (सब्सिडी के साथ 4%)\n   - स्थिति: ✅ पूर्व-अनुमोदित\n\n3. **सोलर पंप सब्सिडी**\n   - सोलर सिंचाई पर 90% सब्सिडी\n   - अधिकतम लाभ: ₹4.8 लाख\n   - आवेदन: खुला\n\n4. **फसल बीमा (PMFBY)**\n   - प्रीमियम: खरीफ फसलों के लिए 2%\n   - कवरेज: ₹2 लाख तक\n   - नामांकन: बुआई से पहले\n\n📋 **आवश्यक दस्तावेज:** आधार, भूमि रिकॉर्ड, बैंक खाता",
          suggestions: ["योजनाओं के लिए आवेदन करें", "ऋण कैलकुलेटर", "दस्तावेज चेकलिस्ट", "आवेदन स्थिति"]
        }
      };
      return responses[language as keyof typeof responses] || responses.EN;
    }
    
    // Default response for unrecognized queries
    const defaultResponses = {
      EN: {
        content: "🤖 **I'm here to help with your farming needs!**\n\nI can assist you with:\n- 🌱 Soil health analysis\n- 🌾 Crop recommendations\n- 🌤️ Weather forecasts\n- 💰 Market prices\n- 🔬 Disease diagnosis\n- 🏛️ Government schemes\n- 📊 Farming analytics\n\nPlease ask me something specific about farming, and I'll provide detailed information!",
        suggestions: ["Check soil health", "Weather forecast", "Market prices", "Crop advice"]
      },
      HI: {
        content: "🤖 **मैं आपकी कृषि आवश्यकताओं में मदद के लिए यहां हूं!**\n\nमैं आपकी सहायता कर सकता हूं:\n- 🌱 मिट्टी स्वास्थ्य विश्लेषण\n- 🌾 फसल सुझाव\n- 🌤️ मौसम पूर्वानुमान\n- 💰 बाजार कीमतें\n- 🔬 रोग निदान\n- 🏛️ सरकारी योजनाएं\n- 📊 कृषि विश्लेषण\n\nकृपया मुझसे कृषि के बारे में कुछ विशिष्ट पूछें, और मैं विस्तृत जानकारी प्रदान करूंगा!",
        suggestions: ["मिट्टी स्वास्थ्य जांचें", "मौसम पूर्वानुमान", "बाजार कीमतें", "फसल सलाह"]
      }
    };
    
    return defaultResponses[language as keyof typeof defaultResponses] || defaultResponses.EN;
  };

  const handleVoiceRecord = () => {
    if (!recognition) {
      alert("Speech recognition not supported in this browser");
      return;
    }

    if (isRecording) {
      recognition.stop();
      setIsRecording(false);
    } else {
      recognition.start();
      setIsRecording(true);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const handleQuickAction = (action: string) => {
    const actionMessages = {
      "soil-health": suggestedPrompts[currentLanguage as keyof typeof suggestedPrompts]?.[0] || "Show me my soil health analysis",
      "crop-recommendations": suggestedPrompts[currentLanguage as keyof typeof suggestedPrompts]?.[1] || "What crops should I plant now?",
      "weather-alerts": suggestedPrompts[currentLanguage as keyof typeof suggestedPrompts]?.[2] || "Check weather forecast and alerts",
      "market-prices": suggestedPrompts[currentLanguage as keyof typeof suggestedPrompts]?.[3] || "Show current market prices"
    };
    
    handleSendMessage(actionMessages[action as keyof typeof actionMessages] || "Help me with farming");
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
      >
        <Button
          size="icon"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-green-600 hover:from-primary/90 hover:to-green-600/90 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-6 h-6" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageCircle className="w-6 h-6" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] z-40"
          >
            <Card className="h-full shadow-2xl border-primary/20">
              {/* Header */}
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-green-600 rounded-full flex items-center justify-center">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{t("KRISHI-AI")}</CardTitle>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-xs text-muted-foreground">{t("Online")}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI v2.0
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex flex-col h-full p-0">
                <ScrollArea className="flex-1 px-4">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`max-w-[85%] ${
                          message.sender === "user" 
                            ? "bg-primary text-primary-foreground" 
                            : "bg-muted"
                        } rounded-lg p-3`}>
                          <div className="text-sm whitespace-pre-line">{message.content}</div>
                          <div className="text-xs opacity-70 mt-1">
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </motion.div>
                    ))}

                    {/* Typing Indicator */}
                    {isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                      >
                        <div className="bg-muted rounded-lg p-3">
                          <motion.div
                            className="flex space-x-1"
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ repeat: Infinity, duration: 1.5 }}
                          >
                            <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                          </motion.div>
                        </div>
                      </motion.div>
                    )}

                    {/* Suggestions */}
                    {messages.length > 0 && messages[messages.length - 1].suggestions && !isTyping && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap gap-2 px-1"
                      >
                        {messages[messages.length - 1].suggestions?.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs"
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </motion.div>
                    )}
                  </div>
                  <div ref={messagesEndRef} />
                </ScrollArea>

                {/* Quick Actions */}
                <div className="p-4 border-t border-border">
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {quickActions.map((action, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        onClick={() => handleQuickAction(action.action)}
                        className="flex flex-col h-12 p-1"
                      >
                        <span className="text-lg mb-1">{action.icon}</span>
                        <span className="text-xs">{action.text}</span>
                      </Button>
                    ))}
                  </div>

                  {/* Input Area */}
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <Input
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={t("Ask anything about farming...")}
                        onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                        className="pr-10"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                        onClick={handleVoiceRecord}
                      >
                        {isRecording ? (
                          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.5 }}>
                            <StopCircle className="w-4 h-4 text-red-500" />
                          </motion.div>
                        ) : (
                          <Mic className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <Button 
                      onClick={() => handleSendMessage(inputValue)}
                      className="px-3"
                      disabled={!inputValue.trim()}
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
