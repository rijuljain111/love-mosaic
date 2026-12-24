// 205+ authentic "I love you" translations across world languages and scripts
const LOVE_TRANSLATIONS = [
  "I love you",               // English
  "मैं तुमसे प्यार करता हूँ", // Hindi
  "હું તને પ્રેમ કરું છું",   // Gujarati
  "मी तुझ्यावर प्रेम करतो",    // Marathi
  "আমি তোমায় ভালোবাসি",       // Bengali
  "நான் உன்னை காதலிக்கிறேன்",  // Tamil
  "నేను నిన్ను ప్రేమిస్తున్నాను", // Telugu
  "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ",  // Punjabi
  "Te quiero",                // Spanish
  "Je t'aime",                // French
  "Ich liebe dich",           // German
  "Ti amo",                   // Italian
  "愛してる",                  // Japanese
  "사랑해",                    // Korean
  "我爱你",                    // Mandarin Chinese
  "أحبك",                     // Arabic
  "Я тебя люблю",             // Russian
  "Seni seviyorum",           // Turkish
  "Σ' αγαπώ",                 // Greek
  "Nakupenda",                // Swahili
  "Eu te amo",                // Portuguese
  "Ik hou van jou",           // Dutch
  "Jag älskar dig",           // Swedish
  "Jeg elsker deg",           // Norwegian
  "Jeg elsker dig",           // Danish
  "Minä rakastan sinua",      // Finnish
  "Kocham cię",               // Polish
  "Miluji tě",                // Czech
  "Ľúbim ťa",                 // Slovak
  "Szeretlek",                // Hungarian
  "Te iubesc",                // Romanian
  "Обичам те",                // Bulgarian
  "Volim te",                 // Croatian / Serbian / Bosnian
  "Ljubim te",                // Slovenian
  "Я тебе кохаю",             // Ukrainian
  "Я цябе кахаю",             // Belarusian
  "Ma armastan sind",         // Estonian
  "Es tevi mīlu",             // Latvian
  "Aš tave myliu",            // Lithuanian
  "Ég elska þig",             // Icelandic
  "Tá grá agam duit",         // Irish
  "Tha gaol agam ort",        // Scottish Gaelic
  "Rwy'n dy garu di",         // Welsh
  "Maite zaitut",             // Basque
  "T'estimo",                 // Catalan
  "Quérote",                  // Galician
  "Inħobbok",                 // Maltese
  "Të dua",                   // Albanian
  "Те сакам",                 // Macedonian
  "Es mīlu tevi",             // Latvian (alt)
  "მიყვარხარ",                // Georgian
  "Ես քեզ սիրում եմ",         // Armenian
  "Səni sevirəm",             // Azerbaijani
  "Мен сені жақсы көремін",   // Kazakh
  "Мен сени сүйөм",           // Kyrgyz
  "Men seni sevaman",         // Uzbek
  "Men seni söýýärin",        // Turkmen
  "Ман туро дӯст медорам",    // Tajik
  "Би чамд хайртай",          // Mongolian
  "دوستت دارم",               // Persian (Farsi)
  "زه تا سره مینه لرم",       // Pashto
  "میں تم سے پیار کرتا ہوں",  // Urdu
  "म तिमीलाई माया गर्छु",     // Nepali
  "මම ඔයාට ආදරෙයි",          // Sinhala
  "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", // Kannada
  "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", // Malayalam
  "ମୁଁ ତୁମକୁ ଭଲ ପାଏ",        // Odia
  "মই তোমাক ভাল পাওঁ",        // Assamese
  "अहं त्वां स्निह्यामि",      // Sanskrit
  "मै त्वां मया या",          // Newari
  "خۆشم دەوێیت",              // Kurdish (Sorani)
  "Ez ji te hez dikim",       // Kurdish (Kurmanji)
  "אני אוהב אותך",            // Hebrew
  "איך האב דיך ליב",          // Yiddish
  "أنا أحبك",                 // Arabic (Formal)
  "بحبك",                     // Egyptian Arabic
  "كنبغيك",                   // Moroccan Arabic
  "أبغيك",                    // Gulf Arabic
  "Ngiyakuthanda",            // Zulu
  "Ndiyakuthanda",            // Xhosa
  "Ek het jou lief",          // Afrikaans
  "Ke a go rata",             // Setswana
  "Ke a u rata",              // Sesotho
  "Ndinokuda",                // Shona
  "Ndimakukonda",             // Chichewa
  "Ndagukunda",               // Kinyarwanda / Kirundi
  "Nkwagala",                 // Luganda
  "Ina son ki",               // Hausa
  "Mo nifẹ rẹ",               // Yoruba
  "A hụrụ m gị n'anya",       // Igbo
  "እወድሃለሁ",                  // Amharic
  "ኣፍቅረካ ኣለኹ",              // Tigrinya
  "Waan ku jeclahay",         // Somali
  "Tiako ianao",              // Malagasy
  "Mwen renmen ou",           // Haitian Creole
  "Mi stima bo",              // Papiamento
  "Ami ta stimabo",           // Papiamentu
  "Mahal kita",               // Filipino / Tagalog
  "Gihigugma ko ikaw",        // Cebuano
  "Ay-ayaten ka",             // Ilocano
  "Kaluguran daka",           // Kapampangan
  "Palangga ta ikaw",         // Hiligaynon
  "Aku cinta kamu",           // Indonesian
  "Saya cinta padamu",        // Malay
  "Aku tresna sampeyan",      // Javanese
  "Abdi bogoh ka anjeun",     // Sundanese
  "Tiang tresna sareng ragane", // Balinese
  "Anh yêu em",               // Vietnamese
  "ฉันรักคุณ",                 // Thai
  "ຂ້ອຍຮັກເຈົ້າ",             // Lao
  "ខ្ញុំស្រឡាញ់អ្នក",          // Khmer
  "မင်းကိုချစ်တယ်",           // Burmese
  "我愛你",                    // Traditional Chinese
  "我愛妳",                    // Taiwanese Mandarin
  "我鍾意你",                  // Cantonese
  "Góa ài lí",                // Hokkien
  "Ngai oi ngi",              // Hakka
  "Aloha wau iā ʻoe",         // Hawaiian
  "Aroha ahau ki a koe",      // Māori
  "Ou te alofa ia te oe",     // Samoan
  "Ofa atu",                  // Tongan
  "Au lomani iko",            // Fijian
  "Ua ou alofa ia te oe",     // Tahitian
  "Hu guaiya hao",            // Chamorro
  "Të dua shumë",             // Albanian (Gheg)
  "Mi amas vin",              // Esperanto
  "Te amo",                   // Latin
  "Me t'am",                  // Cornish
  "M'athair",                 // Manx (alt: Graih aym ort)
  "Graih aym ort",            // Manx
  "Me az kar",                // Breton
  "T'aimi",                   // Occitan
  "Ti tengu caru",            // Corsican
  "T'amo",                    // Sardinian
  "Te vojo ben",              // Venetian
  "Te vogliu beni",           // Sicilian
  "Ti voglio bene",           // Italian (affectionate)
  "Ich hab dich lieb",        // German (warm)
  "I ha di gärn",             // Swiss German
  "I mog di",                 // Bavarian
  "Ech hunn dech gär",        // Luxembourgish
  "Ik hâld fan dy",           // West Frisian
  "Ik zie u graag",           // Flemish
  "Jeg elskar deg",           // Nynorsk
  "Mä rakastan sua",          // Finnish (spoken)
  "Mun ráhkistan du",         // Northern Sami
  "Eg elski teg",             // Faroese
  "Aš myliu tave",            // Lithuanian (alt)
  "Es mīlu tevi",             // Latvian (formal)
  "S'agapo",                  // Greek (Romanized)
  "Я люблю тебя",             // Russian (alt)
  "Мин сине яратам",          // Tatar
  "Мин һине яратам",          // Bashkir
  "Эпĕ сана юрататăп",        // Chuvash
  "Мэн эйигин таптыыбын",     // Yakut (Sakha)
  "Би чамайг хайрладаг",      // Buryat
  "Аз да уора",               // Chechen (alt: Со хьо веза)
  "Со хьо веза",              // Chechen
  "Сара бзиа узбоит",         // Abkhaz
  "Æз дæ уарзын",             // Ossetian
  "Си уарзын",                // Ossetian (short)
  "Ныхъуажэ",                 // Circassian (alt: Сэ о шIу усэлъэгъу)
  "Сэ о шIу усэлъэгъу",       // Adyghe
  "Seni çok seviyorum",       // Turkish (emphatic)
  "Ez ji te hezdikim",        // Zazaki / Kurmanji
  "Mən səni sevirəm",         // Azerbaijani (alt)
  "تۆم خۆش دەوێ",             // Central Kurdish
  "من تۆم خۆش دەوێت",         // Sorani
  "تو را دوست دارم",          // Dari
  "ماته توسان پيار آهي",      // Sindhi
  "توهان سان پيار آهي",       // Sindhi (formal)
  "من توهان سان پيار ڪريان ٿو", // Sindhi (full)
  "مان توسان پيار ڪريان ٿو",  // Sindhi (alt)
  "मैं थारै सूं प्यार करूँ हूँ", // Marwari / Rajasthani
  "हमरा तोहरा से प्यार बा",  // Bhojpuri
  "हम अहाँ सँ प्रेम करैत छी", // Maithili
  "हमार तोहरा से प्यार बा",  // Magahi
  "आं नोंखौ मोजां मोनो",      // Bodo
  "ऐखोयना नंगबु नुंगशी",     // Manipuri (Meitei)
  "Ka ieid ia pha",           // Khasi
  "Ka hmangaih che",          // Mizo
  "Nangmah ka duh che",       // Chin
  "Anh thương em",            // Southern Vietnamese
  "Kulo tresno panjenengan",  // Javanese (Krama)
  "Kuring nyaah ka anjeun",   // Sundanese (polite)
  "Saya sayang awak",         // Malay (colloquial)
  "Ambo cinto ka ang",        // Minangkabau
  "Gua sayang lu",            // Betawi
  "Ngiyakutsandza",           // Swazi
  "Ndikukonda",               // Tumbuka
  "Ndagukunda cyane",         // Kinyarwanda (emphatic)
  "Nakupenda sana",           // Swahili (emphatic)
  "Unakuhitaji moyoni",       // Swahili (poetic)
  "Ina son ka",               // Hausa (to male)
  "Mwen renmen'w",            // Haitian Creole (short)
  "Mi lob you",               // Jamaican Patois
  "Mi lobi yu",               // Sranan Tongo
  "Ndi a u funa",             // Venda
  "Ndza ku rhandza",          // Tsonga
  "Ndiyakufuna",              // Ndebele
  "Ke a go rata thata",       // Tswana (emphatic)
  "Tora dost daram",          // Tajik / Persian (Romanized)
  "Mahal kita sobra",         // Tagalog (emphatic)
  "Nahigugma ko nimo",        // Bisaya
  "Pinaura ta ikaw",          // Waray
  "Namumuot ako saimo",       // Bikol
  "Aroha nui",                // Māori (much love)
  "Aloha nui loa",            // Hawaiian (all my love)
  "Malo e lelei, ofa atu",    // Tongan
  "Te amo mucho",             // Spanish (emphatic)
  "Je t'aime fort",           // French (emphatic)
  "Ich liebe dich sehr",      // German (emphatic)
  "Eu te amo muito",          // Portuguese (emphatic)
  "Ti amo tanto",             // Italian (emphatic)
  "Я люблю тебе",             // Ukrainian (alt)
  "S'agapo poli",             // Greek (much)
  "Kimi wo aishiteru",        // Japanese (Romanized)
  "Saranghaeyo",              // Korean (polite Romanized)
  "Wo ai ni"                  // Mandarin (Pinyin)
];
