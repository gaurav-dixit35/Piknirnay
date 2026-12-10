export type Localized = { mr: string; hi: string; en: string };
export type FertilizerTopic = {
  id: string; category: string; title: Localized; summary: Localized; points: Localized[];
  safety: Localized; cropId?: string; source: { title: string; url: string };
  reviewed_by: string | null; reviewed_at: string | null; status: 'draft' | 'reviewed';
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
  {
    id: 'soil-test-follow-up', category: 'Soil health',
    title: { en: 'What a soil test can tell you', mr: 'मातीची तपासणी काय सांगते?', hi: 'मिट्टी की जाँच क्या बताती है?' },
    summary: { en: 'A soil report is a measured starting point for a crop-specific nutrient discussion.', mr: 'मातीचा अहवाल हा पिकानुसार पोषण चर्चेचा मोजलेला प्रारंभबिंदू असतो.', hi: 'मिट्टी की रिपोर्ट फसल के अनुसार पोषण पर चर्चा की मापी हुई शुरुआत है।' },
    points: [
      { en: 'Reports can include pH, electrical conductivity, organic carbon and nutrient measurements.', mr: 'अहवालात pH, विद्युत चालकता, सेंद्रिय कर्ब आणि पोषकद्रव्यांची मोजमापे असू शकतात.', hi: 'रिपोर्ट में pH, विद्युत चालकता, जैविक कार्बन और पोषक तत्वों के माप शामिल हो सकते हैं।' },
      { en: 'Interpret the result with the crop, field and the laboratory guidance in view.', mr: 'निकालाचा अर्थ पीक, शेत आणि प्रयोगशाळेच्या सूचनांसह समजून घ्या.', hi: 'नतीजे को फसल, खेत और प्रयोगशाला की सलाह के संदर्भ में समझें।' },
      { en: 'A visual symptom alone cannot confirm which nutrient is lacking.', mr: 'फक्त दिसणाऱ्या लक्षणावरून कोणते पोषकद्रव्य कमी आहे हे निश्चित होत नाही.', hi: 'केवल दिखने वाले लक्षण से यह तय नहीं होता कि कौन-सा पोषक तत्व कम है।' },
    ],
    safety: { en: 'This topic does not interpret a personal soil report or prescribe a product or quantity.', mr: 'हा विषय वैयक्तिक मातीचा अहवाल समजावून सांगत नाही किंवा उत्पादन अथवा मात्रा सुचवत नाही.', hi: 'यह विषय आपकी मिट्टी की रिपोर्ट का व्यक्तिगत अर्थ नहीं बताता और न ही उत्पाद या मात्रा सुझाता है।' },
    source: { title: 'Soil Testing and Soil Health Card Manual, Government of India', url: 'https://soilhealth.dac.gov.in/files/Manual/Updated_140723FinalDraftManualClasses6_8.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'vermicompost', category: 'Organic',
    title: { en: 'Vermicompost as an organic input', mr: 'सेंद्रिय निविष्ठा म्हणून गांडूळखत', hi: 'जैविक सामग्री के रूप में वर्मी-कम्पोस्ट' },
    summary: { en: 'Vermicompost is an organic material made through earthworm activity and is one of several organic inputs.', mr: 'गांडुळांच्या क्रियेमुळे तयार होणारे गांडूळखत हे अनेक सेंद्रिय निविष्ठांपैकी एक आहे.', hi: 'केंचुओं की क्रिया से बना वर्मी-कम्पोस्ट कई जैविक सामग्रियों में से एक है।' },
    points: [
      { en: 'Organic materials can contribute organic matter and nutrients as they decompose.', mr: 'सेंद्रिय पदार्थ कुजताना सेंद्रिय घटक आणि पोषकद्रव्ये देऊ शकतात.', hi: 'जैविक सामग्री सड़ने पर जैविक पदार्थ और पोषक तत्व दे सकती है।' },
      { en: 'Material quality and nutrient analysis matter when planning soil management.', mr: 'मातीचे नियोजन करताना पदार्थाची गुणवत्ता आणि पोषकद्रव्यांचे विश्लेषण महत्त्वाचे असते.', hi: 'मिट्टी प्रबंधन की योजना में सामग्री की गुणवत्ता और पोषक तत्वों का विश्लेषण मायने रखता है।' },
      { en: 'It is one input to consider, not a universal replacement for a crop nutrient plan.', mr: 'हा विचारात घेण्याजोगा एक घटक आहे; सर्व पिकांसाठी पोषण नियोजनाचा पर्याय नाही.', hi: 'यह विचार करने योग्य एक सामग्री है; हर फसल की पोषण योजना का सार्वभौमिक विकल्प नहीं।' },
    ],
    safety: { en: 'Ask a local soil or agriculture specialist how a material fits your field plan.', mr: 'एखादा पदार्थ तुमच्या शेताच्या नियोजनात कसा बसतो हे स्थानिक मृदा किंवा कृषी तज्ज्ञांना विचारा.', hi: 'किसी सामग्री को अपने खेत की योजना में कैसे शामिल करें, यह स्थानीय मृदा या कृषि विशेषज्ञ से पूछें।' },
    source: { title: 'ICAR, Green manuring and organic manures review', url: 'https://www.icar.gov.in/sites/default/files/2025-12/Indian%20Farming%20July%202025%20Special%20Issue.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'green-manure', category: 'Organic',
    title: { en: 'Green manuring', mr: 'हिरवळीचे खत', hi: 'हरी खाद' },
    summary: { en: 'Green manuring uses plant material grown or collected for incorporation into soil.', mr: 'हिरवळीच्या खतासाठी पिकवलेले किंवा गोळा केलेले हिरवे वनस्पती पदार्थ जमिनीत मिसळले जातात.', hi: 'हरी खाद में उगाई या इकट्ठी की गई हरी वनस्पति सामग्री को मिट्टी में मिलाया जाता है।' },
    points: [
      { en: 'Legume and other plant species are used as green manure in some farming systems.', mr: 'काही शेती पद्धतींमध्ये कडधान्ये आणि इतर वनस्पती हिरवळीच्या खतासाठी वापरल्या जातात.', hi: 'कुछ खेती प्रणालियों में दलहनी और अन्य वनस्पतियों का उपयोग हरी खाद के रूप में होता है।' },
      { en: 'The practice can add organic matter and support soil structure and nutrient cycling.', mr: 'या पद्धतीमुळे सेंद्रिय पदार्थ वाढू शकतो आणि मातीची रचना व पोषकद्रव्यांचे चक्र यांना मदत होऊ शकते.', hi: 'इससे जैविक पदार्थ बढ़ सकता है और मिट्टी की संरचना व पोषक तत्वों के चक्र को मदद मिल सकती है।' },
      { en: 'Choice and timing depend on the local crop sequence, water and field conditions.', mr: 'निवड आणि वेळ स्थानिक पीक पद्धती, पाणी आणि शेताच्या स्थितीवर अवलंबून असते.', hi: 'चयन और समय स्थानीय फसल क्रम, पानी और खेत की स्थिति पर निर्भर करता है।' },
    ],
    safety: { en: 'This overview does not prescribe a green-manure crop or a field schedule.', mr: 'या माहितीमध्ये हिरवळीच्या खताचे पीक किंवा शेताचे वेळापत्रक सुचवलेले नाही.', hi: 'यह जानकारी हरी खाद की फसल या खेत का समय तय नहीं करती।' },
    source: { title: 'ICAR Indian Farming, July 2025 special issue', url: 'https://www.icar.gov.in/sites/default/files/2025-12/Indian%20Farming%20July%202025%20Special%20Issue.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'micronutrient-fertilizers', category: 'Micronutrients',
    title: { en: 'Micronutrients and soil tests', mr: 'सूक्ष्म पोषकद्रव्ये आणि मातीची तपासणी', hi: 'सूक्ष्म पोषक तत्व और मिट्टी की जाँच' },
    summary: { en: 'Plants need small amounts of micronutrients, but a field-specific need should be diagnosed.', mr: 'वनस्पतींना सूक्ष्म पोषकद्रव्ये कमी प्रमाणात लागतात; मात्र शेताची गरज तपासून ठरवावी.', hi: 'पौधों को सूक्ष्म पोषक तत्व कम मात्रा में चाहिए, पर खेत की जरूरत जाँच के बाद तय होनी चाहिए।' },
    points: [
      { en: 'Soil and plant tests can help identify nutrient deficiencies or excesses.', mr: 'माती आणि वनस्पतींच्या तपासणीतून पोषकद्रव्यांची कमतरता किंवा अतिरेक ओळखण्यास मदत होऊ शकते.', hi: 'मिट्टी और पौधे की जाँच से पोषक तत्वों की कमी या अधिकता पहचानने में मदद मिल सकती है।' },
      { en: 'Symptoms can overlap with other nutrient, water, disease or soil problems.', mr: 'लक्षणे इतर पोषकद्रव्ये, पाणी, रोग किंवा मातीच्या समस्यांशी मिळतीजुळती असू शकतात.', hi: 'लक्षण मिलते-जुलते पोषक तत्व, पानी, रोग या मिट्टी की समस्याओं जैसे दिख सकते हैं।' },
      { en: 'Use micronutrient products only when a qualified recommendation identifies a need.', mr: 'सूक्ष्म पोषकद्रव्यांचे उत्पादन गरज असल्याचे पात्र तज्ज्ञांनी सांगितल्यावरच वापरा.', hi: 'सूक्ष्म पोषक उत्पाद तभी लें जब योग्य विशेषज्ञ इसकी जरूरत बताए।' },
    ],
    safety: { en: 'This page does not diagnose deficiencies or give crop-specific micronutrient amounts.', mr: 'हे पान कमतरतेचे निदान करत नाही किंवा पिकासाठी सूक्ष्म पोषकद्रव्यांची मात्रा देत नाही.', hi: 'यह पृष्ठ कमी का निदान या फसल के लिए सूक्ष्म पोषक तत्वों की मात्रा नहीं बताता।' },
    source: { title: 'ICAR–CCARI, Soil test-based balanced nutrient management', url: 'https://icar.gov.in/index.php/en/farmers-sensitized-soil-test-based-balanced-nutrient-management-icar-ccari-goa' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'integrated-nutrient-sources', category: 'Nutrient management',
    title: { en: 'Different nutrient sources', mr: 'पोषकद्रव्यांचे वेगवेगळे स्रोत', hi: 'पोषक तत्वों के अलग-अलग स्रोत' },
    summary: { en: 'Mineral fertilizers, organic manures and biofertilizers are different input groups.', mr: 'खनिज खते, सेंद्रिय खते आणि जैवखते हे निविष्ठांचे वेगवेगळे गट आहेत.', hi: 'खनिज उर्वरक, जैविक खाद और जैव उर्वरक अलग-अलग प्रकार की सामग्री हैं।' },
    points: [
      { en: 'They differ in composition, nutrient availability and the way they are used.', mr: 'त्यांची रचना, पोषकद्रव्यांची उपलब्धता आणि वापरण्याची पद्धत वेगळी असते.', hi: 'इनकी संरचना, पोषक तत्वों की उपलब्धता और इस्तेमाल का तरीका अलग होता है।' },
      { en: 'Integrated nutrient management considers soil-test results, the crop and local conditions.', mr: 'एकात्मिक पोषण व्यवस्थापनात माती तपासणीचा निकाल, पीक आणि स्थानिक परिस्थिती विचारात घेतली जाते.', hi: 'एकीकृत पोषण प्रबंधन में मिट्टी की जाँच, फसल और स्थानीय परिस्थितियों को देखा जाता है।' },
      { en: 'Combining inputs does not mean every field needs every input.', mr: 'निविष्ठा एकत्र वापरणे म्हणजे प्रत्येक शेताला प्रत्येक निविष्ठा आवश्यक आहे असे नाही.', hi: 'सामग्री को मिलाकर उपयोग करने का अर्थ यह नहीं कि हर खेत को हर सामग्री चाहिए।' },
    ],
    safety: { en: 'Follow a crop- and soil-specific recommendation; this topic gives no mixture or amount.', mr: 'पीक आणि मातीसाठी दिलेल्या विशिष्ट शिफारशीचे पालन करा; येथे मिश्रण किंवा मात्रा दिलेली नाही.', hi: 'फसल और मिट्टी के अनुसार दी गई सलाह मानें; यहाँ मिश्रण या मात्रा नहीं दी गई है।' },
    source: { title: 'ICAR–CRIDA, Soil health and balanced fertilizer use', url: 'https://www.icar.gov.in/en/icar-crida-hyderabad-organises-awareness-programme-soil-health-management-and-balanced-fertilizer-0' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
  {
    id: 'fertilizer-product-labels', category: 'Product quality',
    title: { en: 'Product labels and quality', mr: 'उत्पादनाचे लेबल आणि गुणवत्ता', hi: 'उत्पाद का लेबल और गुणवत्ता' },
    summary: { en: 'Fertilizer rules set requirements for product standards and package labelling.', mr: 'खतविषयक नियम उत्पादनाचे मानक आणि पॅकेजवरील लेबल यांसाठी अटी ठरवतात.', hi: 'उर्वरक नियम उत्पाद मानकों और पैकेट के लेबल की शर्तें तय करते हैं।' },
    points: [
      { en: 'Check that the package has a readable label identifying the product.', mr: 'पॅकेटवरील लेबल वाचता येते आणि उत्पादनाची ओळख स्पष्ट आहे याची खात्री करा.', hi: 'जाँचें कि पैकेट पर पढ़ने योग्य लेबल है और उत्पाद की पहचान स्पष्ट है।' },
      { en: 'Avoid relying on unverified claims about guaranteed results or suitability.', mr: 'हमीच्या परिणामांबद्दल किंवा योग्यतेबद्दल पडताळणी नसलेल्या दाव्यांवर अवलंबून राहू नका.', hi: 'गारंटीकृत नतीजों या उपयुक्तता के अप्रमाणित दावों पर भरोसा न करें।' },
      { en: 'Ask an agriculture officer or authorized seller when the label or product identity is unclear.', mr: 'लेबल किंवा उत्पादनाची ओळख स्पष्ट नसल्यास कृषी अधिकारी किंवा अधिकृत विक्रेत्यांना विचारा.', hi: 'लेबल या उत्पाद की पहचान स्पष्ट न हो तो कृषि अधिकारी या अधिकृत विक्रेता से पूछें।' },
    ],
    safety: { en: 'This is a general label-awareness note, not a product endorsement or legal determination.', mr: 'ही लेबलविषयक सामान्य माहिती आहे; उत्पादनाची शिफारस किंवा कायदेशीर निर्णय नाही.', hi: 'यह लेबल संबंधी सामान्य जानकारी है, उत्पाद की सिफारिश या कानूनी निर्णय नहीं।' },
    source: { title: 'Department of Fertilizers, Government of India: Fertiliser Control Order', url: 'https://www.fert.nic.in/sites/default/files/2020-082022-01/Annexure-I_merged.pdf' }, reviewed_by: null, reviewed_at: null, status: 'draft',
  },
];
