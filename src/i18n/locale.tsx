'use client';

import { createContext, useContext, type ReactNode } from 'react';
import en from '../../messages/en.json';
import mr from '../../messages/mr.json';
import hi from '../../messages/hi.json';

export type AppLocale = 'mr' | 'hi' | 'en';
const LocaleContext = createContext<AppLocale>('mr');

const staticDrafts: Record<string, { mr: string; hi: string }> = {
  'A CLEARER SEASON DECISION': { mr: 'हंगामाचा निर्णय अधिक स्पष्ट', hi: 'मौसम का निर्णय और स्पष्ट' },
  'A DIFFERENT KIND OF CROP ADVICE': { mr: 'वेगळ्या प्रकारचा पीक सल्ला', hi: 'एक अलग तरह की फ़सल सलाह' },
  'A GOOD PLACE TO START': { mr: 'सुरुवात करण्यासाठी चांगली जागा', hi: 'शुरुआत करने की अच्छी जगह' },
  'A REAL PERSON CAN HELP': { mr: 'तज्ज्ञ व्यक्ती मदत करू शकते', hi: 'विशेषज्ञ मदद कर सकते हैं' },
  'A better season starts here': { mr: 'चांगल्या हंगामाची सुरुवात इथून', hi: 'बेहतर मौसम की शुरुआत यहाँ से' },
  'A human when you need one': { mr: 'गरज असेल तेव्हा मानवी मदत', hi: 'ज़रूरत पर किसी व्यक्ति की मदद' },
  'A little more clarity': { mr: 'थोडी अधिक स्पष्टता', hi: 'थोड़ी और स्पष्टता' },
  'A thoughtful start': { mr: 'विचारपूर्वक सुरुवात', hi: 'सोच-समझकर शुरुआत' },
  'About the project': { mr: 'प्रकल्पाबद्दल', hi: 'परियोजना के बारे में' },
  'About your farm': { mr: 'तुमच्या शेताबद्दल', hi: 'आपके खेत के बारे में' },
  'Accessibility': { mr: 'सुलभता', hi: 'सुगम्यता' },
  'Active demo': { mr: 'सक्रिय प्रात्यक्षिक', hi: 'सक्रिय डेमो' },
  'Adjust the app for easier reading.': { mr: 'वाचणे सोपे होण्यासाठी अ‍ॅप बदला.', hi: 'आसानी से पढ़ने के लिए ऐप बदलें।' },
  'Advice you can question': { mr: 'प्रश्न विचारता येईल असा सल्ला', hi: 'ऐसी सलाह जिस पर आप सवाल कर सकें' },
  'All cases': { mr: 'सर्व प्रकरणे', hi: 'सभी मामले' }, 'All seasons': { mr: 'सर्व हंगाम', hi: 'सभी मौसम' },
  'Always check local rainfall and soil moisture before sowing.': { mr: 'पेरणीपूर्वी स्थानिक पाऊस आणि मातीतील ओलावा तपासा.', hi: 'बुवाई से पहले स्थानीय बारिश और मिट्टी की नमी जाँचें।' },
  'Any figures you see are illustrative demo data.': { mr: 'दिसणारे सर्व आकडे प्रात्यक्षिकासाठी आहेत.', hi: 'दिखाए गए सभी आँकड़े डेमो के लिए हैं।' },
  'Ask a person': { mr: 'तज्ज्ञांना विचारा', hi: 'विशेषज्ञ से पूछें' }, 'Ask a question': { mr: 'प्रश्न विचारा', hi: 'सवाल पूछें' },
  'Back to advice': { mr: 'सल्ल्याकडे परत', hi: 'सलाह पर लौटें' }, 'Back to shortlist': { mr: 'पीक यादीकडे परत', hi: 'फ़सल सूची पर लौटें' },
  'Built around the decisions': { mr: 'तुमच्या निर्णयांभोवती तयार', hi: 'आपके फैसलों को ध्यान में रखकर' },
  'Change choices': { mr: 'निवड बदला', hi: 'चुनाव बदलें' },
  'Change this anytime in your settings.': { mr: 'हे सेटिंग्जमध्ये कधीही बदला.', hi: 'इसे सेटिंग्स में कभी भी बदलें।' },
  'Choose the language used across the app.': { mr: 'अ‍ॅपमध्ये वापरली जाणारी भाषा निवडा.', hi: 'ऐप में इस्तेमाल होने वाली भाषा चुनें।' },
  'Choose your language': { mr: 'तुमची भाषा निवडा', hi: 'अपनी भाषा चुनें' },
  'Choosing a crop is choosing how your family invests its season. PikNirnay brings soil, water, timing and money into one simple view.': { mr: 'पीक निवडणे म्हणजे कुटुंबाचा हंगाम कसा घालवायचा हे ठरवणे. पीकनिर्णय माती, पाणी, वेळ आणि खर्च एकत्र दाखवतो.', hi: 'फ़सल चुनना आपके परिवार के मौसम का निवेश तय करना है। पीकनिर्णय मिट्टी, पानी, समय और लागत को एक जगह दिखाता है।' },
  'Clear reasons behind every crop': { mr: 'प्रत्येक पिकामागील स्पष्ट कारणे', hi: 'हर फ़सल के पीछे स्पष्ट कारण' },
  'Compare estimated costs, returns and possible losses.': { mr: 'अंदाजित खर्च, परतावा आणि संभाव्य नुकसान यांची तुलना करा.', hi: 'अनुमानित लागत, रिटर्न और संभावित नुकसान की तुलना करें।' },
  'Connections planned for the future pilot': { mr: 'भावी प्रायोगिक टप्प्यासाठी नियोजित जोडण्या', hi: 'भविष्य के पायलट के लिए नियोजित कनेक्शन' },
  'Continue as a guest': { mr: 'पाहुणे म्हणून पुढे जा', hi: 'अतिथि के रूप में आगे बढ़ें' },
  'Crop rules': { mr: 'पीक नियम', hi: 'फ़सल नियम' },
  'Data sources': { mr: 'माहितीचे स्रोत', hi: 'जानकारी के स्रोत' }, 'Data status': { mr: 'माहितीची स्थिती', hi: 'जानकारी की स्थिति' },
  'Demo history': { mr: 'प्रात्यक्षिक इतिहास', hi: 'डेमो इतिहास' }, 'Demo response only': { mr: 'फक्त प्रात्यक्षिक उत्तर', hi: 'केवल डेमो जवाब' },
  'Desk open': { mr: 'मदत कक्ष सुरू', hi: 'सहायता डेस्क खुला' },
  'Dry spells can raise risk; this prototype cannot estimate the change.': { mr: 'कोरड्या काळात जोखीम वाढू शकते; हा नमुना बदलाचा अंदाज देत नाही.', hi: 'सूखे समय में जोखिम बढ़ सकता है; यह प्रोटोटाइप बदलाव का अनुमान नहीं देता।' },
  'Earliest': { mr: 'सर्वात लवकर', hi: 'सबसे पहले' }, 'Edit': { mr: 'बदला', hi: 'बदलें' },
  'Expert notes': { mr: 'तज्ज्ञांच्या नोंदी', hi: 'विशेषज्ञ की टिप्पणी' },
  'Explore a different situation': { mr: 'वेगळी परिस्थिती पाहा', hi: 'दूसरी स्थिति देखें' },
  'FARMER INTEREST': { mr: 'शेतकऱ्यांची पसंती', hi: 'किसानों की रुचि' }, 'Farm profile ready': { mr: 'शेताची माहिती तयार', hi: 'खेत की जानकारी तैयार' },
  'Farmer cases': { mr: 'शेतकऱ्यांची प्रकरणे', hi: 'किसानों के मामले' }, 'Farmer questions': { mr: 'शेतकऱ्यांचे प्रश्न', hi: 'किसानों के सवाल' },
  'Find what fits': { mr: 'योग्य पर्याय शोधा', hi: 'उपयुक्त विकल्प खोजें' },
  'Follow the questions you have sent.': { mr: 'तुम्ही पाठवलेल्या प्रश्नांचा मागोवा घ्या.', hi: 'अपने भेजे सवालों की स्थिति देखें।' },
  'Get an expert involved when the answer is uncertain.': { mr: 'उत्तर निश्चित नसेल तर तज्ज्ञांची मदत घ्या.', hi: 'जवाब स्पष्ट न हो तो विशेषज्ञ की मदद लें।' },
  'Get help from the expert desk.': { mr: 'तज्ज्ञ कक्षातून मदत घ्या.', hi: 'विशेषज्ञ डेस्क से मदद लें।' },
  'Good window': { mr: 'योग्य कालावधी', hi: 'उपयुक्त समय' },
  'Have a question?': { mr: 'काही प्रश्न आहे?', hi: 'कोई सवाल है?' },
  'How do you feel about risk?': { mr: 'जोखमीबद्दल तुम्हाला काय वाटते?', hi: 'जोखिम को लेकर आपकी पसंद क्या है?' },
  'How to read the confidence': { mr: 'विश्वास पातळी कशी समजावी', hi: 'विश्वास स्तर कैसे समझें' },
  'If irrigation is available': { mr: 'सिंचन उपलब्ध असल्यास', hi: 'सिंचाई उपलब्ध होने पर' },
  'If rainfall is below normal': { mr: 'पाऊस सरासरीपेक्षा कमी असल्यास', hi: 'बारिश सामान्य से कम होने पर' },
  'Include a little context to help us understand.': { mr: 'समजून घेण्यासाठी थोडी पार्श्वभूमी लिहा.', hi: 'समझने में मदद के लिए थोड़ा संदर्भ दें।' },
  'Keep an eye on the soil': { mr: 'मातीवर लक्ष ठेवा', hi: 'मिट्टी पर नज़र रखें' },
  'Let’s make this season’s crop choice with a little more clarity.': { mr: 'या हंगामातील पीक निवड अधिक स्पष्ट करूया.', hi: 'इस मौसम की फ़सल का चुनाव थोड़ा और स्पष्ट करें।' },
  'Make this season’s': { mr: 'या हंगामातील मोठा', hi: 'इस मौसम का बड़ा' },
  'Made for Maharashtra': { mr: 'महाराष्ट्रासाठी बनवले', hi: 'महाराष्ट्र के लिए बनाया' },
  'More than “what can grow.”': { mr: '“काय उगवू शकते” यापेक्षा अधिक.', hi: '“क्या उग सकता है” उससे आगे।' },
  'My farm': { mr: 'माझे शेत', hi: 'मेरा खेत' },
  'Need a hand?': { mr: 'मदत हवी आहे?', hi: 'मदद चाहिए?' },
  'No cases in this view.': { mr: 'या दृश्यात कोणतीही प्रकरणे नाहीत.', hi: 'इस दृश्य में कोई मामला नहीं है।' },
  'No matching records.': { mr: 'जुळणाऱ्या नोंदी नाहीत.', hi: 'मिलते-जुलते रिकॉर्ड नहीं मिले।' },
  'No sign-up needed. We\'ll ask a few simple questions about your farm and show a sample crop shortlist.': { mr: 'नोंदणीची गरज नाही. शेताबद्दल काही सोपे प्रश्न विचारून पिकांची नमुना यादी दाखवू.', hi: 'साइन-अप की ज़रूरत नहीं। खेत के बारे में कुछ आसान सवाल पूछकर फ़सलों की नमूना सूची दिखाएँगे।' },
  'On track': { mr: 'योग्य दिशेने', hi: 'ठीक चल रहा है' }, 'Open shortlist': { mr: 'पीक यादी उघडा', hi: 'फ़सल सूची खोलें' },
  'Our promise': { mr: 'आमचे वचन', hi: 'हमारा वादा' },
  'Partly cloudy': { mr: 'अंशतः ढगाळ', hi: 'आंशिक बादल' }, 'Plan around the weather': { mr: 'हवामानानुसार नियोजन करा', hi: 'मौसम के अनुसार योजना बनाएँ' },
  'Plan crops to match your water': { mr: 'पाण्याच्या उपलब्धतेनुसार पीक निवडा', hi: 'पानी की उपलब्धता के अनुसार फ़सल चुनें' },
  'Plan your sowing week': { mr: 'पेरणीचा आठवडा ठरवा', hi: 'बुवाई का सप्ताह तय करें' },
  'Prices vary by market, quality and date. Check the official APMC or Agmarknet listing before making a sale decision.': { mr: 'बाजार, गुणवत्ता आणि तारखेनुसार भाव बदलतात. विक्रीचा निर्णय घेण्यापूर्वी अधिकृत APMC किंवा Agmarknet तपासा.', hi: 'बाज़ार, गुणवत्ता और तारीख के अनुसार भाव बदलते हैं। बिक्री का फैसला करने से पहले आधिकारिक APMC या Agmarknet देखें।' },
  'Recent activity': { mr: 'अलीकडील कृती', hi: 'हाल की गतिविधि' }, 'Requests over time': { mr: 'कालावधीनुसार विनंत्या', hi: 'समय के अनुसार अनुरोध' },
  'Response to farmer': { mr: 'शेतकऱ्याला उत्तर', hi: 'किसान को जवाब' }, 'Review': { mr: 'पुनरावलोकन', hi: 'समीक्षा' },
  'Right crop. Right time. Right risk.': { mr: 'योग्य पीक. योग्य वेळ. योग्य जोखीम.', hi: 'सही फ़सल। सही समय। सही जोखिम।' },
  'Sample alert': { mr: 'नमुना सूचना', hi: 'नमूना सूचना' }, 'Sample forecast': { mr: 'नमुना अंदाज', hi: 'नमूना पूर्वानुमान' },
  'Sample options': { mr: 'नमुना पर्याय', hi: 'नमूना विकल्प' }, 'Sample values': { mr: 'नमुना मूल्ये', hi: 'नमूना आँकड़े' },
  'Save response': { mr: 'उत्तर जतन करा', hi: 'जवाब सहेजें' }, 'Saved only in this browser.': { mr: 'फक्त या ब्राउझरमध्ये जतन केले.', hi: 'केवल इसी ब्राउज़र में सहेजा गया।' },
  'Season snapshot': { mr: 'हंगामाचा आढावा', hi: 'मौसम का सार' }, 'See the trade-offs': { mr: 'फरक समजून घ्या', hi: 'फायदों-जोखिमों की तुलना देखें' },
  'Select one more crop to compare.': { mr: 'तुलनेसाठी आणखी एक पीक निवडा.', hi: 'तुलना के लिए एक और फ़सल चुनें।' },
  'Select two crops above, then compare their costs and risk.': { mr: 'वरची दोन पिके निवडून त्यांचा खर्च आणि जोखीम तपासा.', hi: 'ऊपर की दो फ़सलें चुनकर उनकी लागत और जोखिम की तुलना करें।' },
  'Send your question': { mr: 'तुमचा प्रश्न पाठवा', hi: 'अपना सवाल भेजें' },
  'Share what you\'re unsure about. In a real service, a local expert would follow up.': { mr: 'तुमची शंका सांगा. प्रत्यक्ष सेवेत स्थानिक तज्ज्ञ उत्तर देतील.', hi: 'अपनी शंका बताएँ। असली सेवा में स्थानीय विशेषज्ञ जवाब देंगे।' },
  'Soil should have enough moisture through the top layer. Sample dates do not account for local rainfall variation.': { mr: 'मातीच्या वरच्या थरात पुरेसा ओलावा असावा. नमुना तारखा स्थानिक पावसातील फरक लक्षात घेत नाहीत.', hi: 'ऊपरी मिट्टी में पर्याप्त नमी होनी चाहिए। नमूना तारीखें स्थानीय बारिश के बदलाव को नहीं दर्शातीं।' },
  'Start with the soil and water your farm really has.': { mr: 'तुमच्या शेतातील माती आणि पाण्यापासून सुरुवात करा.', hi: 'अपने खेत की मिट्टी और पानी की स्थिति से शुरुआत करें।' },
  'Take a few minutes to explore your options. No account needed.': { mr: 'तुमचे पर्याय पाहण्यासाठी काही मिनिटे द्या. खाते उघडण्याची गरज नाही.', hi: 'विकल्प देखने के लिए कुछ मिनट दें। खाता बनाने की ज़रूरत नहीं।' },
  'Talk to a local agriculture expert.': { mr: 'स्थानिक कृषी तज्ज्ञांशी बोला.', hi: 'स्थानीय कृषि विशेषज्ञ से बात करें।' },
  'These are hypothetical scenarios, not forecasts.': { mr: 'ही काल्पनिक उदाहरणे आहेत, अंदाज नाहीत.', hi: 'ये काल्पनिक स्थितियाँ हैं, पूर्वानुमान नहीं।' },
  'These details stay on this device.': { mr: 'ही माहिती याच उपकरणात राहते.', hi: 'यह जानकारी इसी डिवाइस पर रहती है।' },
  'This is an illustration, not a farm-specific recommendation.': { mr: 'हे उदाहरण आहे; तुमच्या शेतासाठीचा विशिष्ट सल्ला नाही.', hi: 'यह उदाहरण है, आपके खेत के लिए खास सलाह नहीं।' },
  'This is not a verified field recommendation. Please confirm timing and crop choice with your local agriculture officer.': { mr: 'हा पडताळलेला शेतसल्ला नाही. वेळ आणि पीक निवड स्थानिक कृषी अधिकाऱ्यांकडून तपासा.', hi: 'यह सत्यापित कृषि सलाह नहीं है। समय और फ़सल का चुनाव स्थानीय कृषि अधिकारी से जाँचें।' },
  'This is sample information. Do not use it as a live weather alert or delay urgent farm decisions because of this page.': { mr: 'ही नमुना माहिती आहे. तिला थेट हवामान सूचना समजू नका किंवा तातडीचे निर्णय पुढे ढकलू नका.', hi: 'यह नमूना जानकारी है। इसे लाइव मौसम चेतावनी न मानें और ज़रूरी फैसले न टालें।' },
  'This record is illustrative and has not been validated for field use. No live source is connected.': { mr: 'ही नोंद केवळ उदाहरण आहे; शेतातील वापरासाठी पडताळलेली नाही. थेट स्रोत जोडलेला नाही.', hi: 'यह रिकॉर्ड केवल उदाहरण है, खेत में उपयोग के लिए सत्यापित नहीं। कोई लाइव स्रोत जुड़ा नहीं है।' },
  'This website is a demonstration prototype. Its sample figures are not a validated agricultural recommendation.': { mr: 'ही वेबसाइट प्रात्यक्षिक नमुना आहे. तिचे आकडे प्रमाणित कृषी सल्ला नाहीत.', hi: 'यह वेबसाइट डेमो प्रोटोटाइप है। इसके नमूना आँकड़े सत्यापित कृषि सलाह नहीं हैं।' },
  'Three illustrative options to explore.': { mr: 'पाहण्यासाठी तीन नमुना पर्याय.', hi: 'देखने के लिए तीन उदाहरण विकल्प।' },
  'Three things went into this': { mr: 'यामागे तीन घटक आहेत', hi: 'इसमें तीन बातें शामिल हैं' },
  'Try the demo': { mr: 'प्रात्यक्षिक पाहा', hi: 'डेमो देखें' }, 'Understand this recommendation': { mr: 'या नमुना सल्ल्याची कारणे पाहा', hi: 'इस नमूना सलाह के कारण देखें' },
  'View all': { mr: 'सर्व पहा', hi: 'सभी देखें' }, 'View log': { mr: 'नोंद पहा', hi: 'लॉग देखें' }, 'View weather outlook': { mr: 'हवामानाचा अंदाज पहा', hi: 'मौसम का हाल देखें' },
  'Want to see the trade-offs?': { mr: 'पर्यायांमधील फरक पाहायचा आहे?', hi: 'विकल्पों के फायदे-जोखिम देखना है?' },
  'We\'ll show crops for this season in Maharashtra.': { mr: 'महाराष्ट्रातील या हंगामाची पिके दाखवू.', hi: 'महाराष्ट्र में इस मौसम की फ़सलें दिखाएँगे।' },
  'What is your question about?': { mr: 'तुमचा प्रश्न कशाबद्दल आहे?', hi: 'आपका सवाल किस बारे में है?' },
  'Which season are you planning for?': { mr: 'तुम्ही कोणत्या हंगामाचे नियोजन करत आहात?', hi: 'आप किस मौसम की योजना बना रहे हैं?' },
  'Winter · October – March': { mr: 'हिवाळा · ऑक्टोबर – मार्च', hi: 'सर्दी · अक्टूबर – मार्च' },
  'You\'re not alone in this decision.': { mr: 'या निर्णयात तुम्ही एकटे नाही.', hi: 'इस फैसले में आप अकेले नहीं हैं।' },
  'Your farm details': { mr: 'तुमच्या शेताची माहिती', hi: 'आपके खेत की जानकारी' }, 'Your question': { mr: 'तुमचा प्रश्न', hi: 'आपका सवाल' },
  '% fit': { mr: '% जुळते', hi: '% अनुकूल' }, '% fit · Saved in this browser': { mr: '% जुळते · या ब्राउझरमध्ये जतन केले', hi: '% अनुकूल · इस ब्राउज़र में सहेजा गया' },
  '% loss risk': { mr: '% नुकसानाचा धोका', hi: '% नुकसान का जोखिम' }, '% suitability ·': { mr: '% अनुकूलता ·', hi: '% उपयुक्तता ·' }, '% suitable': { mr: '% अनुकूल', hi: '% उपयुक्त' },
  '. Reviewer: none. Status: draft.': { mr: '. पुनरावलोकनकर्ता: नाही. स्थिती: मसुदा.', hi: '. समीक्षक: कोई नहीं। स्थिति: मसौदा।' },
  '/500 characters · Stored on this device': { mr: '/५०० अक्षरे · या उपकरणात साठवले', hi: '/५०० अक्षर · इस डिवाइस पर सहेजा गया' }, '2 acres · Medium black soil · Rainfed': { mr: '२ एकर · मध्यम काळी माती · पावसावर अवलंबून', hi: '२ एकड़ · मध्यम काली मिट्टी · वर्षा आधारित' },
  '4.2% over sample prior month': { mr: 'मागील नमुना महिन्यापेक्षा ४.२% अधिक', hi: 'पिछले नमूना महीने से ४.२% अधिक' }, '40 guntha = 1 acre': { mr: '४० गुंठे = १ एकर', hi: '४० गुंठा = १ एकड़' },
  'AD': { mr: 'प्रशा', hi: 'प्रशा' }, 'ADMINISTRATION /': { mr: 'प्रशासन /', hi: 'प्रशासन /' }, 'ADVISORY ACTIVITY': { mr: 'सल्ला उपक्रम', hi: 'सलाह गतिविधि' },
  'Answered': { mr: 'उत्तर दिले', hi: 'जवाब दिया' }, 'Baramati, Pune · sample location': { mr: 'बारामती, पुणे · नमुना ठिकाण', hi: 'बारामती, पुणे · नमूना स्थान' },
  'CASE': { mr: 'प्रकरण', hi: 'मामला' }, 'CATEGORY': { mr: 'वर्ग', hi: 'श्रेणी' }, 'Category': { mr: 'वर्ग', hi: 'श्रेणी' }, 'Control room': { mr: 'नियंत्रण कक्ष', hi: 'नियंत्रण कक्ष' },
  'Cotton': { mr: 'कापूस', hi: 'कपास' }, 'DEMO DATA ·': { mr: 'डेमो माहिती ·', hi: 'डेमो जानकारी ·' }, 'DEMO ENVIRONMENT': { mr: 'डेमो वातावरण', hi: 'डेमो वातावरण' }, 'DEMO MODE': { mr: 'डेमो मोड', hi: 'डेमो मोड' }, 'DEMO WORKSPACE': { mr: 'डेमो कार्यक्षेत्र', hi: 'डेमो कार्यक्षेत्र' }, 'DEMONSTRATION DETAIL': { mr: 'प्रात्यक्षिक तपशील', hi: 'डेमो का विवरण' },
  'Demo Farmer': { mr: 'नमुना शेतकरी', hi: 'डेमो किसान' }, 'Demo workspace': { mr: 'डेमो कार्यक्षेत्र', hi: 'डेमो कार्यक्षेत्र' }, 'Demonstration only. This does not send a real message.': { mr: 'फक्त प्रात्यक्षिक. यामुळे खरा संदेश पाठवला जात नाही.', hi: 'केवल डेमो। इससे असली संदेश नहीं भेजा जाता।' },
  'ESTIMATED NET RETURN': { mr: 'अंदाजित निव्वळ परतावा', hi: 'अनुमानित शुद्ध लाभ' }, 'English': { mr: 'इंग्रजी', hi: 'अंग्रेज़ी' }, 'Expert support is part of the plan': { mr: 'तज्ज्ञांची मदत नियोजनाचा भाग आहे', hi: 'विशेषज्ञ सहायता योजना का हिस्सा है' },
  'Explore crop advice': { mr: 'पीक सल्ला पाहा', hi: 'फ़सल सलाह देखें' }, 'Explore crop library': { mr: 'पीक संग्रह पाहा', hi: 'फ़सल संग्रह देखें' }, 'FARMER': { mr: 'शेतकरी', hi: 'किसान' }, 'Feels like 32°': { mr: 'जाणवणारे तापमान ३२°', hi: 'महसूस तापमान ३२°' },
  'FOR EVERY': { mr: 'प्रत्येक', hi: 'हर' }, 'GROWING SEASON': { mr: 'हंगामासाठी', hi: 'बढ़ते मौसम के लिए' }, 'HISTORICAL TREND · ₹ / QUINTAL': { mr: 'मागील कल · ₹ / क्विंटल', hi: 'ऐतिहासिक रुझान · ₹ / क्विंटल' },
  'Honest estimates with risk shown': { mr: 'जोखमीसह स्पष्ट अंदाज', hi: 'जोखिम सहित ईमानदार अनुमान' }, 'How it works': { mr: 'हे कसे कार्य करते', hi: 'यह कैसे काम करता है' }, 'How this works': { mr: 'हे कसे कार्य करते', hi: 'यह कैसे काम करता है' }, 'Humidity': { mr: 'आर्द्रता', hi: 'नमी' },
  'Illustrative': { mr: 'नमुना', hi: 'उदाहरण' }, 'Illustrative advisory ·': { mr: 'नमुना सल्ला ·', hi: 'उदाहरण सलाह ·' }, 'Illustrative prototype · not validated for farming decisions': { mr: 'प्रात्यक्षिक नमुना · शेतीच्या निर्णयांसाठी पडताळलेला नाही', hi: 'डेमो प्रोटोटाइप · खेती के फैसलों के लिए मान्य नहीं' }, 'Illustrative range': { mr: 'नमुना श्रेणी', hi: 'उदाहरण सीमा' }, 'Illustrative seasonal outlook': { mr: 'नमुना हंगामी अंदाज', hi: 'उदाहरण मौसमी अनुमान' }, 'Illustrative timing': { mr: 'नमुना वेळ', hi: 'उदाहरण समय' },
  'In review': { mr: 'पुनरावलोकन सुरू', hi: 'समीक्षा जारी' }, 'Irrigation can change crop suitability; no validated score is available here.': { mr: 'सिंचनामुळे पिकाची अनुकूलता बदलू शकते; येथे पडताळलेला गुण उपलब्ध नाही.', hi: 'सिंचाई से फ़सल की उपयुक्तता बदल सकती है; यहाँ सत्यापित अंक उपलब्ध नहीं हैं।' }, 'Kharif': { mr: 'खरीप', hi: 'खरीफ़' },
  'Know what could grow well, what it might cost, and where the risks lie — in a language that feels like yours.': { mr: 'काय चांगले वाढू शकते, किती खर्च येऊ शकतो आणि जोखीम कुठे आहे हे आपल्या भाषेत समजून घ्या.', hi: 'क्या अच्छी तरह उग सकता है, कितना खर्च होगा और जोखिम कहाँ हैं—यह अपनी भाषा में जानें।' }, 'Language': { mr: 'भाषा', hi: 'भाषा' }, 'Languages': { mr: 'भाषा', hi: 'भाषाएँ' },
  'Last 30 days': { mr: 'मागील ३० दिवस', hi: 'पिछले ३० दिन' }, 'Last 7 days': { mr: 'मागील ७ दिवस', hi: 'पिछले ७ दिन' }, 'Latest suggested': { mr: 'नुकतेच सुचवलेले', hi: 'हाल में सुझाए गए' }, 'Let’s make the decision a little clearer.': { mr: 'हा निर्णय थोडा अधिक स्पष्ट करूया.', hi: 'इस फैसले को थोड़ा और स्पष्ट करें।' }, 'MADE TO FEEL FAMILIAR': { mr: 'आपलेपणाची भाषा', hi: 'अपनी सी लगने वाली भाषा' }, 'Made for your language': { mr: 'तुमच्या भाषेसाठी तयार', hi: 'आपकी भाषा के लिए बना' }, 'Maharashtra': { mr: 'महाराष्ट्र', hi: 'महाराष्ट्र' }, 'Marathi · Hindi · English': { mr: 'मराठी · हिंदी · इंग्रजी', hi: 'मराठी · हिंदी · अंग्रेज़ी' },
  'Minimum – maximum': { mr: 'किमान – कमाल', hi: 'न्यूनतम – अधिकतम' }, 'Modal price · today': { mr: 'प्रचलित भाव · आज', hi: 'मॉडल भाव · आज' }, 'Monitor the PikNirnay demonstration workspace.': { mr: 'पीकनिर्णय डेमो कार्यक्षेत्राचे निरीक्षण करा.', hi: 'पीकनिर्णय डेमो कार्यक्षेत्र पर नज़र रखें।' }, 'Monsoon timing can vary': { mr: 'पावसाळ्याची वेळ बदलू शकते', hi: 'मानसून का समय बदल सकता है' }, 'Monsoon · June – October': { mr: 'पावसाळा · जून – ऑक्टोबर', hi: 'मानसून · जून – अक्टूबर' }, 'NEXT 7 DAYS': { mr: 'पुढील ७ दिवस', hi: 'अगले ७ दिन' }, 'Not an official mandi quote': { mr: 'अधिकृत मंडी भाव नाही', hi: 'आधिकारिक मंडी भाव नहीं' }, 'OPTIONAL': { mr: 'ऐच्छिक', hi: 'वैकल्पिक' },
  'Open a case to add notes or update its status.': { mr: 'नोंदी जोडण्यासाठी किंवा स्थिती बदलण्यासाठी प्रकरण उघडा.', hi: 'टिप्पणी जोड़ने या स्थिति बदलने के लिए मामला खोलें।' }, 'PROFILE MATCH': { mr: 'प्रोफाइलशी जुळणारे', hi: 'प्रोफ़ाइल से मेल' }, 'Pending': { mr: 'प्रलंबित', hi: 'लंबित' }, 'PikNirnay demo': { mr: 'पीकनिर्णय डेमो', hi: 'पीकनिर्णय डेमो' }, 'Planned': { mr: 'नियोजित', hi: 'नियोजित' }, 'Planning season': { mr: 'नियोजनाचा हंगाम', hi: 'योजना का मौसम' }, 'Possible': { mr: 'शक्य', hi: 'संभव' }, 'Preferred': { mr: 'प्राधान्य', hi: 'पसंदीदा' }, 'Previous crop': { mr: 'मागील पीक', hi: 'पिछली फ़सल' }, 'Prices shown for demonstration only': { mr: 'दाखवलेले भाव फक्त प्रात्यक्षिकासाठी आहेत', hi: 'दिखाए गए भाव केवल डेमो के लिए हैं' }, 'QUESTION': { mr: 'प्रश्न', hi: 'सवाल' }, 'RECEIVED': { mr: 'प्राप्त', hi: 'प्राप्त' }, 'Rabi': { mr: 'रब्बी', hi: 'रबी' }, 'Rainfall outlook': { mr: 'पावसाचा अंदाज', hi: 'बारिश का अनुमान' }, 'Ranges, never promises': { mr: 'हमी नव्हे, अंदाजित श्रेणी', hi: 'वादे नहीं, संभावित सीमा' }, 'Resolved': { mr: 'निकाली', hi: 'हल किया' }, 'Risk may rise': { mr: 'जोखीम वाढू शकते', hi: 'जोखिम बढ़ सकता है' }, 'SAMPLE CASES': { mr: 'नमुना प्रकरणे', hi: 'नमूना मामले' }, 'SAMPLE SOWING WINDOW': { mr: 'नमुना पेरणी कालावधी', hi: 'नमूना बुवाई अवधि' }, 'STATUS': { mr: 'स्थिती', hi: 'स्थिति' }, 'Sample': { mr: 'नमुना', hi: 'नमूना' }, 'Sample crops for this season. Farm-specific matching is not implemented.': { mr: 'या हंगामासाठी नमुना पिके. शेतानुसार जुळवणी अद्याप उपलब्ध नाही.', hi: 'इस मौसम की नमूना फ़सलें। खेत के अनुसार मिलान अभी उपलब्ध नहीं है।' }, 'Sample data only': { mr: 'फक्त नमुना माहिती', hi: 'केवल नमूना जानकारी' }, 'Sample events in this workspace': { mr: 'या कार्यक्षेत्रातील नमुना घटना', hi: 'इस कार्यक्षेत्र की नमूना गतिविधियाँ' }, 'Sample expert reply': { mr: 'तज्ज्ञांचे नमुना उत्तर', hi: 'विशेषज्ञ का नमूना जवाब' }, 'Sample modal price': { mr: 'नमुना प्रचलित भाव', hi: 'नमूना मॉडल भाव' }, 'See how it works': { mr: 'हे कसे कार्य करते ते पाहा', hi: 'यह कैसे काम करता है देखें' }, 'See the recommended window for': { mr: 'सुचवलेला कालावधी पाहा:', hi: 'सुझाई गई अवधि देखें:' }, 'Showing': { mr: 'दाखवत आहे', hi: 'दिखा रहे हैं' }, 'Soil pH': { mr: 'मातीचा पीएच', hi: 'मिट्टी का पीएच' }, 'Source:': { mr: 'स्रोत:', hi: 'स्रोत:' }, 'Sow': { mr: 'पेरणी', hi: 'बुवाई' }, 'Soybean': { mr: 'सोयाबीन', hi: 'सोयाबीन' }, 'Soybean ·': { mr: 'सोयाबीन ·', hi: 'सोयाबीन ·' }, 'Start the free demo': { mr: 'विनामूल्य डेमो सुरू करा', hi: 'मुफ़्त डेमो शुरू करें' }, 'State': { mr: 'राज्य', hi: 'राज्य' }, 'Suggested for': { mr: 'यासाठी सुचवलेले', hi: 'इसके लिए सुझाया गया' }, 'This season': { mr: 'हा हंगाम', hi: 'यह मौसम' }, 'Top crops': { mr: 'प्रमुख पिके', hi: 'मुख्य फ़सलें' }, 'Tuesday, 18 June · Baramati': { mr: 'मंगळवार, १८ जून · बारामती', hi: 'मंगलवार, १८ जून · बारामती' }, 'Tur': { mr: 'तूर', hi: 'तूर' }, 'Village': { mr: 'गाव', hi: 'गाँव' }, 'WEEK': { mr: 'आठवडा', hi: 'सप्ताह' }, 'WELCOME TO PIKNIRNAY': { mr: 'पीकनिर्णयमध्ये स्वागत', hi: 'पीकनिर्णय में आपका स्वागत' }, 'WHAT IF?': { mr: 'असे झाल्यास?', hi: 'अगर ऐसा हो तो?' }, 'WHY IT MAY FIT': { mr: 'हे का योग्य ठरू शकते', hi: 'यह उपयुक्त क्यों हो सकता है' }, 'Wait for a steady monsoon onset, not just the first shower.': { mr: 'पहिल्या सरीऐवजी पावसाळा स्थिर सुरू होण्याची वाट पाहा.', hi: 'पहली बारिश के बजाय मानसून के स्थिर होने की प्रतीक्षा करें।' }, 'What we considered': { mr: 'आम्ही काय विचारात घेतले', hi: 'हमने किन बातों पर विचार किया' }, 'Wind': { mr: 'वारा', hi: 'हवा' }, 'Workspace': { mr: 'कार्यक्षेत्र', hi: 'कार्यक्षेत्र' }, 'YOUR FARM AT A GLANCE': { mr: 'तुमच्या शेताची झलक', hi: 'आपके खेत की एक झलक' }, 'YOUR NEXT SEASON STARTS HERE': { mr: 'तुमचा पुढील हंगाम इथून सुरू होतो', hi: 'आपका अगला मौसम यहाँ से शुरू होता है' }, 'YOUR TOP MATCH': { mr: 'तुमच्यासाठी सर्वोत्तम जुळवणी', hi: 'आपके लिए सबसे उपयुक्त' }, 'Your saved advice will appear here after you explore crop recommendations.': { mr: 'पीक सल्ला पाहिल्यानंतर जतन केलेला सल्ला येथे दिसेल.', hi: 'फ़सल सलाह देखने के बाद सहेजी गई सलाह यहाँ दिखेगी।' }, 'Your submitted questions will appear here.': { mr: 'तुम्ही पाठवलेले प्रश्न येथे दिसतील.', hi: 'आपके भेजे सवाल यहाँ दिखेंगे।' }, 'and other crop options': { mr: 'आणि इतर पीक पर्याय', hi: 'और अन्य फ़सल विकल्प' }, 'big decision': { mr: 'मोठा निर्णय', hi: 'बड़ा फैसला' }, 'confidence': { mr: 'आत्मविश्वास', hi: 'भरोसा' }, 'farmers make every season': { mr: 'शेतकरी प्रत्येक हंगामात घेतात', hi: 'किसान हर मौसम में लेते हैं' }, 'for now': { mr: 'सध्या', hi: 'अभी' }, 'for the road ahead': { mr: 'पुढील वाटचालीसाठी', hi: 'आगे की राह के लिए' }, 'records': { mr: 'नोंदी', hi: 'रिकॉर्ड' }, 'sample': { mr: 'नमुना', hi: 'नमूना' }, 'season': { mr: 'हंगाम', hi: 'मौसम' }, 'to a better season.': { mr: 'अधिक चांगल्या हंगामाकडे.', hi: 'बेहतर मौसम की ओर।' }, 'total': { mr: 'एकूण', hi: 'कुल' }, 'with confidence.': { mr: 'आत्मविश्वासाने.', hi: 'भरोसे के साथ।' }, '© 2026 PikNirnay': { mr: '© २०२६ पीकनिर्णय', hi: '© २०२६ पीकनिर्णय' }, '· Snapshot': { mr: '· झलक', hi: '· सार' }, '— choose up to two': { mr: '— जास्तीत जास्त दोन निवडा', hi: '— अधिकतम दो चुनें' }, '🔒 Your farm details are stored only in your browser.': { mr: '🔒 तुमच्या शेताची माहिती फक्त या ब्राउझरमध्ये साठवली जाते.', hi: '🔒 आपके खेत की जानकारी केवल इसी ब्राउज़र में सहेजी जाती है।' },
};

const additionalDrafts: Record<string, { mr: string; hi: string }> = {
  ', Demo Farmer': { mr: ', नमुना शेतकरी', hi: ', डेमो किसान' }, '/ acre': { mr: '/ एकर', hi: '/ एकड़' }, '/ quintal': { mr: '/ क्विंटल', hi: '/ क्विंटल' }, '12 km/h': { mr: '१२ किमी/तास', hi: '१२ किमी/घंटा' }, '8 mm': { mr: '८ मिमी', hi: '८ मिमी' }, 'acres': { mr: 'एकर', hi: 'एकड़' }, 'guntha': { mr: 'गुंठे', hi: 'गुंठा' }, 'mm': { mr: 'मिमी', hi: 'मिमी' },
  'PikNirnay brings your farm’s soil, water, season and risk comfort into one easy-to-understand crop shortlist.': { mr: 'पीकनिर्णय तुमच्या शेताची माती, पाणी, हंगाम आणि जोखीम पसंती लक्षात घेऊन समजण्यास सोपी पीक यादी देतो.', hi: 'पीकनिर्णय आपके खेत की मिट्टी, पानी, मौसम और जोखिम की पसंद को ध्यान में रखकर आसान फ़सल सूची देता है।' }, 'THE SEASON DECISION COMPANION': { mr: 'हंगामाच्या निर्णयासाठी तुमचा साथी', hi: 'मौसम के फैसले में आपका साथी' }, 'TODAY · SAMPLE CONDITIONS': { mr: 'आज · नमुना परिस्थिती', hi: 'आज · नमूना स्थितियाँ' }, 'TOP MATCH': { mr: 'सर्वोत्तम जुळवणी', hi: 'सबसे उपयुक्त' }, 'Taluka': { mr: 'तालुका', hi: 'तालुका' },
  'There is no right answer — choose what works for your family.': { mr: 'एकच योग्य उत्तर नाही — तुमच्या कुटुंबासाठी योग्य पर्याय निवडा.', hi: 'एक ही सही जवाब नहीं — अपने परिवार के लिए सही विकल्प चुनें।' }, 'This is a demonstration. Questions are not sent to an actual expert in this prototype.': { mr: 'हे प्रात्यक्षिक आहे. या नमुन्यात प्रश्न प्रत्यक्ष तज्ज्ञांपर्यंत पाठवले जात नाहीत.', hi: 'यह डेमो है। इस प्रोटोटाइप में सवाल किसी असली विशेषज्ञ को नहीं भेजे जाते।' },
  'means the demonstration has only partial sample inputs for this profile. Local yields, prices and field conditions can change the outcome.': { mr: 'म्हणजे या प्रोफाइलसाठी प्रात्यक्षिकात काही नमुना माहितीच आहे. स्थानिक उत्पादन, भाव आणि शेतातील परिस्थितीमुळे निष्कर्ष बदलू शकतो.', hi: 'का अर्थ है कि इस प्रोफ़ाइल के लिए डेमो में कुछ ही नमूना जानकारी है। स्थानीय पैदावार, भाव और खेत की स्थितियाँ नतीजा बदल सकती हैं।' },
  'Let’s plan your season': { mr: 'तुमच्या हंगामाचे नियोजन करूया', hi: 'अपने मौसम की योजना बनाएँ' }, 'A few farm details help us make the sample advice more relevant.': { mr: 'शेताची थोडी माहिती नमुना सल्ला अधिक उपयुक्त बनवते.', hi: 'खेत की कुछ जानकारी नमूना सलाह को अधिक उपयोगी बनाती है।' }, 'Choose a season and tell us how much risk feels comfortable.': { mr: 'हंगाम निवडा आणि किती जोखीम स्वीकार्य आहे ते सांगा.', hi: 'मौसम चुनें और बताएँ कि कितना जोखिम आपको ठीक लगता है।' }, 'Your crop shortlist': { mr: 'तुमची पीक यादी', hi: 'आपकी फ़सल सूची' }, 'Explore clearly labelled examples for this season.': { mr: 'या हंगामासाठी स्पष्टपणे दर्शवलेली उदाहरणे पाहा.', hi: 'इस मौसम के लिए साफ़ तौर पर चिह्नित उदाहरण देखें।' }, 'Look at the trade-offs before you decide.': { mr: 'निर्णय घेण्यापूर्वी फायदे आणि जोखीम पाहा.', hi: 'फैसला करने से पहले फायदे और जोखिम देखें।' }, 'Timing is one of the most important decisions you can make.': { mr: 'वेळेची निवड हा तुमच्या महत्त्वाच्या निर्णयांपैकी एक आहे.', hi: 'समय का चुनाव आपके सबसे अहम फैसलों में से एक है।' }, 'Demonstration market prices help you explore the view. They are not today’s live rates.': { mr: 'नमुना बाजारभावांमुळे माहिती पाहता येते. हे आजचे थेट भाव नाहीत.', hi: 'नमूना बाज़ार भाव देखने में मदद करते हैं। ये आज के लाइव भाव नहीं हैं।' }, 'A planning view for Baramati, Pune district.': { mr: 'बारामती, पुणे जिल्ह्यासाठी नियोजनाची माहिती.', hi: 'बारामती, पुणे ज़िले के लिए योजना संबंधी जानकारी।' }, 'Ask a question and our sample expert desk will help you think it through.': { mr: 'प्रश्न विचारा; नमुना तज्ज्ञ कक्ष विचार करण्यात मदत करेल.', hi: 'सवाल पूछें; नमूना विशेषज्ञ डेस्क सोचने में मदद करेगा।' }, 'Return to a previous demonstration crop shortlist.': { mr: 'मागील नमुना पीक यादी पुन्हा पाहा.', hi: 'पिछली नमूना फ़सल सूची फिर से देखें।' }, 'Make PikNirnay feel right for you.': { mr: 'पीकनिर्णय तुमच्यासाठी सोयीचा बनवा.', hi: 'पीकनिर्णय को अपने लिए सहज बनाएँ।' }, 'A demonstration queue for farmer questions.': { mr: 'शेतकऱ्यांच्या प्रश्नांची नमुना यादी.', hi: 'किसानों के सवालों की नमूना सूची।' }, 'Expert desk': { mr: 'तज्ज्ञ कक्ष', hi: 'विशेषज्ञ डेस्क' }, 'Your recommendations': { mr: 'तुमच्यासाठी पीक पर्याय', hi: 'आपके लिए फ़सल सुझाव' }, 'Recommendation details': { mr: 'पीक पर्यायाचा तपशील', hi: 'फ़सल सुझाव का विवरण' }, 'Cautious': { mr: 'सावध', hi: 'सावधानीपूर्ण' }, 'Balanced': { mr: 'संतुलित', hi: 'संतुलित' }, 'Ambitious': { mr: 'महत्त्वाकांक्षी', hi: 'महत्वाकांक्षी' }, 'Lower costs and steadier options': { mr: 'कमी खर्च आणि स्थिर पर्याय', hi: 'कम लागत और स्थिर विकल्प' }, 'A mix of return and resilience': { mr: 'परतावा आणि टिकाव यांचा समतोल', hi: 'लाभ और मजबूती का संतुलन' }, 'Higher potential, more uncertainty': { mr: 'अधिक परताव्याची शक्यता, अधिक अनिश्चितता', hi: 'अधिक लाभ की संभावना, अधिक अनिश्चितता' },
};

const dataDrafts: Record<string, { mr: string; hi: string }> = {
  'Crop choice': { mr: 'पीक निवड', hi: 'फ़सल का चुनाव' }, 'Soil & water': { mr: 'माती आणि पाणी', hi: 'मिट्टी और पानी' },
  'Filter cases': { mr: 'प्रकरणे गाळा', hi: 'मामले छाँटें' }, 'Chart period': { mr: 'आलेखाचा कालावधी', hi: 'चार्ट की अवधि' }, 'Weather': { mr: 'हवामान', hi: 'मौसम' }, 'Pest or disease': { mr: 'कीड किंवा रोग', hi: 'कीट या बीमारी' },
  'Chana': { mr: 'हरभरा', hi: 'चना' }, 'Other': { mr: 'इतर', hi: 'अन्य' }, 'IMD · Weather': { mr: 'IMD · हवामान', hi: 'IMD · मौसम' },
  'Agmarknet · Prices': { mr: 'Agmarknet · बाजारभाव', hi: 'Agmarknet · बाज़ार भाव' }, 'Crop rules': { mr: 'पीक नियम', hi: 'फ़सल नियम' },
  'Advisory request viewed': { mr: 'पीक सल्ला विनंती पाहिली', hi: 'फ़सल सलाह अनुरोध देखा' }, 'Crop list opened': { mr: 'पीक यादी उघडली', hi: 'फ़सल सूची खोली' }, 'Expert case updated': { mr: 'तज्ज्ञ प्रकरण अद्ययावत केले', hi: 'विशेषज्ञ मामला अपडेट किया' },
  'Records': { mr: 'नोंदी', hi: 'रिकॉर्ड' }, 'Crop season': { mr: 'पीक हंगाम', hi: 'फ़सल का मौसम' }, 'Search records...': { mr: 'नोंदी शोधा...', hi: 'रिकॉर्ड खोजें...' },
  'Add internal note for the case...': { mr: 'या प्रकरणासाठी अंतर्गत नोंद लिहा...', hi: 'इस मामले के लिए आंतरिक टिप्पणी लिखें...' }, 'Write a simple, practical response...': { mr: 'सोपे आणि उपयोगी उत्तर लिहा...', hi: 'सरल और व्यावहारिक जवाब लिखें...' },
  'For example: I have 2 acres of rainfed land. Which crops should I consider this Kharif?': { mr: 'उदाहरण: माझी २ एकर जिरायती जमीन आहे. या खरीप हंगामात कोणती पिके विचारात घ्यावीत?', hi: 'उदाहरण: मेरे पास २ एकड़ वर्षा आधारित ज़मीन है। इस खरीफ़ में कौन सी फ़सलें देखूँ?' },
};

const coreDrafts = Object.fromEntries(Object.keys(en.common).map(key => [en.common[key as keyof typeof en.common], {
  mr: mr.common[key as keyof typeof mr.common], hi: hi.common[key as keyof typeof hi.common],
}]));

export function translateStaticText(source: string, locale: AppLocale): string {
 if (locale === 'en') return source;
  const normalized = source.replace(/\s+/g, ' ').trim();
  const translated = dataDrafts[normalized]?.[locale] ?? additionalDrafts[normalized]?.[locale] ?? staticDrafts[normalized]?.[locale] ?? coreDrafts[normalized]?.[locale];
  if (!translated) return source;
  const leading = source.match(/^\s*/)?.[0] ?? '';
  const trailing = source.match(/\s*$/)?.[0] ?? '';
  return `${leading}${translated}${trailing}`;
}

export function LocaleProvider({ locale, children }: { locale: AppLocale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function LocalizedText({ source }: { source: string }) {
  const locale = useContext(LocaleContext);
  return <>{translateStaticText(source, locale)}</>;
}

export function useLocaleTranslator() {
  const locale = useContext(LocaleContext);
  return (source: string) => translateStaticText(source, locale);
}
