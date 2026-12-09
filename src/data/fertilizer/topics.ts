export type Localized = { mr: string; hi: string; en: string };
export type FertilizerTopic = {
  id: string; category: string; title: Localized; summary: Localized; points: Localized[];
  safety: Localized; cropId?: string; source: { title: string; url: string };
  reviewed_by: null; reviewed_at: null; status: 'draft';
};

// Educational text only. Machine-drafted Marathi/Hindi; expert/native review required.
export const fertilizerTopics: FertilizerTopic[] = [
  {
    id: 'nutrients-npk', category: 'Basics',
    title: { en: 'What N, P and K mean', mr: 'N, P आणि K म्हणजे काय?', hi: 'N, P और K का अर्थ' },
    summary: { en: 'These letters name three major plant nutrients.', mr: 'ही अक्षरे वनस्पतींच्या तीन प्रमुख पोषकद्रव्यांची नावे आहेत.', hi: 'ये अक्षर पौधों के तीन मुख्य पोषक तत्व बताते हैं।' },
    points: [
      { en: 'Nitrogen supports leafy growth.', mr: 'नत्र पानांच्या वाढीस मदत करते.', hi: 'नाइट्रोजन पत्तियों की बढ़त में मदद करता है।' },
      { en: 'Phosphorus supports roots and plant energy processes.', mr: 'स्फुरद मुळांना आणि वनस्पतीच्या ऊर्जा प्रक्रियांना मदत करते.', hi: 'फॉस्फोरस जड़ों और पौधे की ऊर्जा प्रक्रियाओं में मदद करता है।' },
      { en: 'Potassium supports water balance and plant functions.', mr: 'पालाश पाण्याचा समतोल आणि वनस्पतींच्या कार्यांना मदत करते.', hi: 'पोटैशियम पानी के संतुलन और पौधों के काम में मदद करता है।' },
    ],
    safety: { en: 'This page does not give quantities. Ask an agriculture officer for field advice.', mr: 'या पानावर मात्रा दिलेल्या नाहीत. शेतासाठी कृषी अधिकाऱ्यांचा सल्ला घ्या.', hi: 'यह पृष्ठ मात्रा नहीं बताता। खेत की सलाह कृषि अधिकारी से लें।' },
    source: { title: 'Soil Health Card FAQ, Government of India', url: 'https://soilhealth.dac.gov.in/files/Homepage/FAQ_Final_English.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'soil-health-card', category: 'Soil health',
    title: { en: 'Why soil testing matters', mr: 'मातीची तपासणी का महत्त्वाची?', hi: 'मिट्टी की जाँच क्यों जरूरी है?' },
    summary: { en: 'A soil test describes measured soil properties for your holding.', mr: 'मातीची तपासणी तुमच्या शेतातील मोजलेले गुणधर्म दाखवते.', hi: 'मिट्टी की जाँच आपके खेत के मापे गए गुण बताती है।' },
    points: [
      { en: 'A Soil Health Card reports nutrient and soil measurements.', mr: 'मृदा आरोग्य पत्रिका पोषकद्रव्ये आणि मातीची मोजमापे दाखवते.', hi: 'मृदा स्वास्थ्य कार्ड पोषक तत्व और मिट्टी के माप बताता है।' },
      { en: 'It can help an expert discuss crop-specific needs with you.', mr: 'तज्ज्ञांना पिकाच्या गरजांबद्दल तुमच्याशी चर्चा करता येते.', hi: 'विशेषज्ञ इससे फसल की जरूरतों पर चर्चा कर सकते हैं।' },
      { en: 'Use the card with local expert advice; this demo does not calculate doses.', mr: 'पत्रिकेसोबत स्थानिक तज्ज्ञांचा सल्ला घ्या; हे डेमो मात्रा मोजत नाही.', hi: 'कार्ड के साथ स्थानीय विशेषज्ञ की सलाह लें; यह डेमो मात्रा नहीं बताता।' },
    ],
    safety: { en: 'Do not infer a fertilizer quantity from this demonstration.', mr: 'या प्रात्यक्षिकावरून खताची मात्रा ठरवू नका.', hi: 'इस प्रदर्शन से खाद की मात्रा तय न करें।' },
    source: { title: 'Soil Health Card FAQ, Government of India', url: 'https://soilhealth.dac.gov.in/files/Homepage/FAQ_Final_English.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'organic-matter', category: 'Organic',
    title: { en: 'Organic materials and soil', mr: 'सेंद्रिय पदार्थ आणि माती', hi: 'जैविक पदार्थ और मिट्टी' },
    summary: { en: 'Organic materials are discussed as part of soil care.', mr: 'मातीच्या काळजीत सेंद्रिय पदार्थांचाही विचार होतो.', hi: 'मिट्टी की देखभाल में जैविक पदार्थों पर भी विचार होता है।' },
    points: [
      { en: 'Compost and crop residues are examples of organic materials.', mr: 'कंपोस्ट आणि पिकांचे अवशेष ही सेंद्रिय पदार्थांची उदाहरणे आहेत.', hi: 'खाद और फसल अवशेष जैविक पदार्थों के उदाहरण हैं।' },
      { en: 'Their use depends on material quality and field conditions.', mr: 'त्यांचा वापर पदार्थाच्या गुणवत्तेवर आणि शेताच्या स्थितीवर अवलंबून असतो.', hi: 'इनका उपयोग सामग्री की गुणवत्ता और खेत की स्थिति पर निर्भर है।' },
      { en: 'Ask a local expert how they fit your soil plan.', mr: 'ते तुमच्या मातीच्या नियोजनात कसे बसतात, हे तज्ज्ञांना विचारा.', hi: 'अपने मिट्टी प्रबंधन में इनका उपयोग विशेषज्ञ से पूछें।' },
    ],
    safety: { en: 'This general note is not a crop-specific application plan.', mr: 'ही सामान्य माहिती पिकासाठी वापर योजना नाही.', hi: 'यह सामान्य जानकारी फसल उपयोग योजना नहीं है।' },
    source: { title: 'ICAR, National Campaign on Soil Health Management', url: 'https://icar.gov.in/en/national-campaign-soil-health-management-nutrient-use-efficiency-and-soc-management' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'biofertilizer-legumes', category: 'Bio-fertilizers', cropId: 'chana',
    title: { en: 'Biofertilizers: general idea', mr: 'जैवखते: सामान्य माहिती', hi: 'जैव उर्वरक: सामान्य जानकारी' },
    summary: { en: 'Some microorganisms interact with particular plants and soils.', mr: 'काही सूक्ष्मजीव विशिष्ट वनस्पती आणि मातीशी परस्परक्रिया करतात.', hi: 'कुछ सूक्ष्मजीव खास पौधों और मिट्टी के साथ काम करते हैं।' },
    points: [
      { en: 'Rhizobium is studied in relation to legume crops.', mr: 'रायझोबियमचा अभ्यास कडधान्य पिकांच्या संदर्भात केला जातो.', hi: 'राइजोबियम का अध्ययन दलहनी फसलों के संदर्भ में होता है।' },
      { en: 'Performance depends on the crop, strain, storage and field conditions.', mr: 'परिणाम पीक, प्रकार, साठवण आणि शेताच्या स्थितीवर अवलंबून असतात.', hi: 'परिणाम फसल, जीवाणु प्रकार, भंडारण और खेत की स्थिति पर निर्भर हैं।' },
      { en: 'The example does not replace a soil test or expert advice.', mr: 'हे उदाहरण मातीची तपासणी किंवा तज्ज्ञांचा सल्ला बदलत नाही.', hi: 'यह उदाहरण मिट्टी जाँच या विशेषज्ञ सलाह का विकल्प नहीं है।' },
    ],
    safety: { en: 'Use only advice verified for your crop and location.', mr: 'तुमच्या पिकासाठी आणि भागासाठी पडताळलेला सल्लाच वापरा.', hi: 'अपनी फसल और क्षेत्र के लिए सत्यापित सलाह ही लें।' },
    source: { title: 'ICAR Technologies: Biofertilizers', url: 'https://icar.org.in/sites/default/files/2022-06/ICAR-technologies-Biofertilizers.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
];
