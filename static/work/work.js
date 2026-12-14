const galleryFiles={"about-cover-2026-05-12":"photos/about-cover-2026-05-12.webp","avatar":"photos/avatar.webp","bald-eagle-branch":"photos/bald-eagle-branch.webp","clifton-rd-lake-view":"photos/clifton-rd-lake-view.webp","countryside-orchard-field":"photos/countryside-orchard-field.webp","curbside-neon-night":"photos/curbside-neon-night.webp","dramatic-sky-parkinson-rec":"photos/dramatic-sky-parkinson-rec.webp","golden-hour-lakeside":"photos/golden-hour-lakeside.webp","hands":"photos/hands.webp","hillside-view-over-water":"photos/hillside-view-over-water.webp","hongkong-construction-site":"photos/hongkong-construction-site.webp","humanoid-robot-road":"photos/humanoid-robot-road.webp","lake-hill-crescent-moon":"photos/lake-hill-crescent-moon.webp","lions-gate-bridge":"photos/lions-gate-bridge.webp","macbook-repair-desk":"photos/macbook-repair-desk.webp","mountain-lake-figure":"photos/mountain-lake-figure.webp","okanagan-college-graduation":"photos/okanagan-college-graduation.webp","retro-desk-corner":"photos/retro-desk-corner.webp","vinyl-best-of-mozart":"photos/vinyl-best-of-mozart.webp","vinyl-demis-roussos":"photos/vinyl-demis-roussos.webp","waterfront-cruise-ship":"photos/waterfront-cruise-ship.webp"};
// Resolve gallery photos beside this script on both the homepage and /work/.
if(document.currentScript.src)for(const key of Object.keys(galleryFiles))galleryFiles[key]=new URL(galleryFiles[key],document.currentScript.src).href
const allowed=['en','fr','hi']
let lang=new URLSearchParams(location.search).get('lang')
if(!allowed.includes(lang)&&document.documentElement.lang!=='en')lang=document.documentElement.lang
if(!allowed.includes(lang)){
 try{lang=localStorage.getItem('ag_lang')}catch{}
 if(!allowed.includes(lang))lang=allowed.includes(navigator.language.slice(0,2))?navigator.language.slice(0,2):'en'
}
const L=(en,fr,hi)=>lang==='fr'?fr:lang==='hi'?hi:en
const filmLabels={
 'Where I’ve worked':['Mon parcours','जहाँ मैंने काम किया'],
 'KELOWNA, BC':['KELOWNA, C.-B.','केलोना, बीसी'],
 '02  /  KELOWNA, BC':['02  /  KELOWNA, C.-B.','02  /  केलोना, बीसी'],
 '03  /  RETAIL':['03  /  VENTE','03  /  बिक्री'],
 'Software and Hardware Engineer':['Ingénieur logiciel et matériel','सॉफ़्टवेयर और हार्डवेयर इंजीनियर'],
 'Owner   /   Computer repair and support':['Propriétaire   /   Réparation et assistance','मालिक   /   कंप्यूटर की मरम्मत और सहायता'],
 'Apple Specialist':['Spécialiste Apple','Apple विशेषज्ञ'],
 'hello.':['bonjour.','नमस्ते।'],
 'ROAD SURVEY':['RELEVÉ ROUTIER','सड़क सर्वेक्षण'],
 '01   FRONT CAM':['01   CAM. AVANT','01   सामने का कैमरा'],
 '02   SURFACE MAP':['02   RELIEF','02   सतह का नक्शा'],
 '03   SENSOR TRACKS':['03   CAPTEURS','03   सेंसर के आँकड़े'],
 '04   VEHICLE MOTION':['04   MOUVEMENT DU VÉHICULE','04   गाड़ी की गति'],
 'ROUGH ROAD':['DÉGRADÉE','खराब सड़क'],UNEVEN:['INÉGALE','ऊबड़-खाबड़'],SMOOTH:['LISSE','समतल'],
 Surface:['Surface','सतह'],Left:['Gauche','बायाँ'],Right:['Droite','दायाँ'],Pitch:['Tangage','झुकाव'],Roll:['Roulis','घुमाव'],
 PERSPECTIVE:['PERSPECTIVE','सामने से'],REAR:['ARRIÈRE','पीछे से'],
 'Storage almost full':['Stockage presque plein','स्टोरेज लगभग भर गया'],
 Downloads:['Téléchargements','डाउनलोड'],Trash:['Corbeille','ट्रैश'],
 'Space recovered':['Espace récupéré','जगह खाली हो गई'],
 'Review Downloads':['Voir les téléchargements','डाउनलोड देखें'],
 'Move to Trash':['Mettre à la corbeille','ट्रैश में डालें'],
 'Empty Trash':['Vider la corbeille','ट्रैश खाली करें'],
 '18 GB cleared':['18 Go libérés','18 जीबी हटाए'],
 'Old installer':['Ancien installeur','पुराना इंस्टॉलर'],
 'No longer needed':['Devenu inutile','अब इसकी ज़रूरत नहीं'],
 'Only item in Trash':['Seul fichier à la corbeille','ट्रैश में बस यही फ़ाइल है'],
 '18 GB':['18 Go','18 जीबी'],
 'Let’s check Downloads.':['Voyons les téléchargements.','डाउनलोड देखते हैं।']
}
function filmText(str){
 if(lang==='en'||typeof str!=='string')return str
 if(Object.hasOwn(filmLabels,str))return filmLabels[str][lang==='hi'?1:0]
 return str.replace(/ GB free$/,lang==='hi'?' जीबी खाली':' Go libres').replace(/ km\/h$/,lang==='hi'?' किमी/घं':' km/h')
}
function chapters(){
 return [L('Eyes','Regard','आँखें'),'BlackBerry','Ford 4×4','BackRoadIntel',L('Road scan','Relevé routier','सड़क की जाँच'),L('Field repair','Dépannage','मौके पर मरम्मत'),'Beaver Computing','Simply Computing',L('Return','Retour','वापसी')]
}
function menu(){return [L('Work','Parcours','काम'),L('Projects','Projets','प्रोजेक्ट'),L('Writing','Carnet','लेख'),L('About','À propos','मेरे बारे में')]}


function positions(){
 return [
 ['BackRoadIntel','blue','02-L',15.84,L('IntelliMass · Dec 2026 – Present','IntelliMass · Déc. 2026 – Aujourd’hui','IntelliMass · दिसंबर 2026 से अब तक'),filmText('Software and Hardware Engineer'),L('I build software for road surveys and review the hardware sensors we use for testing. I compare their readings with what I see on the road.','Je développe des logiciels de relevé routier et j’évalue les capteurs utilisés pour nos essais. Je compare leurs mesures à ce que je vois sur la route.','मैं सड़क सर्वेक्षण के लिए सॉफ़्टवेयर बनाता हूँ और परीक्षण में इस्तेमाल होने वाले सेंसर जाँचता हूँ। फिर उनके आँकड़ों की तुलना सड़क की असली हालत से करता हूँ।')],
 ['Beaver Computing','apricot','03-dmt',30.09,L('Kelowna, BC','Kelowna, C.-B.','केलोना, बीसी'),L('Owner · Computer repair and support','Propriétaire · Réparation et assistance','मालिक · कंप्यूटर की मरम्मत और सहायता'),L('I teach older adults how to use computers at their own pace. I also repair Macs and PCs here in Kelowna.','J’apprends aux aînés à utiliser leur ordinateur, à leur rythme. Je répare aussi des Mac et des PC ici à Kelowna.','मैं बुज़ुर्गों को उनकी अपनी रफ़्तार से कंप्यूटर चलाना सिखाता हूँ। केलोना में Mac और PC की मरम्मत भी करता हूँ।')],
 ['Simply Computing','lilac','meditation',37.66,L('Nov 2023 – Jun 2024','Nov. 2023 – Juin 2024','नवंबर 2023 – जून 2024'),filmText('Apple Specialist'),L('I helped customers set up Macs and iPhones, troubleshoot problems and decide when a device needed repair.','J’aidais les clients à configurer leur Mac et leur iPhone, à résoudre les problèmes et à décider quand faire réparer leur appareil.','मैं ग्राहकों को Mac और iPhone सेट अप करने, दिक्कतें सुलझाने और यह समझने में मदद करता था कि मरम्मत कब ज़रूरी है।')]
 ]
}
function builds(){
 return [
 ['Echo Show 8','voice','#93bfc8','Home Assistant',L('A familiar voice','Une voix familière','एक जानी-पहचानी आवाज़'),L('I turned my Echo Show into a home assistant that wakes up to “Hey Allen” and answers in my voice.','J’ai transformé mon Echo Show en assistant qui réagit à « Hey Allen » et répond avec ma voix.','मैंने अपने Echo Show को ऐसा सहायक बनाया जो “Hey Allen” सुनकर मेरी आवाज़ में जवाब देता है।'),'#echo'],
 ['Hermes','keys','#f6a480','BlackBerry · Java',L('Doraemon Terminal','Doraemon Terminal','Doraemon Terminal'),L('A chat client for the Bold 9900. I type with my thumbs, and my Mac mini runs the agent at home.','Un client de messagerie pour le Bold 9900. Je tape avec les pouces, mon agent tourne sur le Mac mini à la maison.','Bold 9900 के लिए चैट ऐप। मैं फ़ोन के कीबोर्ड पर टाइप करता हूँ और एजेंट घर के Mac mini पर चलता है।'),'#story'],
 ['Wheel','wheel','#c2b8e5','iPhone 8',L('A pocket music player','Un baladeur de poche','जेब में म्यूज़िक प्लेयर'),L('I gave an old iPhone a click wheel so I can browse my music one album at a time, offline.','J’ai donné une molette à un ancien iPhone pour parcourir ma musique hors ligne, album par album.','पुराने iPhone में क्लिक व्हील बनाया ताकि बिना इंटरनेट के भी एक-एक करके अपने एल्बम देख सकूँ।')],
 ['MacBridge','link','#dfbdcf','macOS · iOS',L('Now playing, on my Mac','À l’écoute sur mon Mac','Mac से संगीत का कंट्रोल'),L('My Mac menu bar shows what’s playing on my phone. I can change tracks without reaching for it.','La barre des menus de mon Mac affiche le morceau joué sur mon téléphone. Je peux changer de piste sans le prendre.','फ़ोन पर बज रहा गाना Mac के मेन्यू बार में दिखता है। वहीं से अगला गाना भी चला सकता हूँ।')],
 ['Apex','apple','#bfcf8e','Android',L('Meals and weigh-ins','Repas et pesées','खाना और वज़न'),L('A private log where I can jot down a meal or record my weight without going online.','Un journal privé pour noter un repas ou une pesée sans connexion.','निजी डायरी जिसमें मैं बिना इंटरनेट के अपना खाना और वज़न दर्ज कर सकता हूँ।')],
 ['KOReader','book','#e8c57b','Calibre · Kindle',L('Library Bridge','Passerelle de lecture','किताबों का पुल'),L('My working prototype checks for duplicates before I send books from my Mac to my Kindle.','Mon prototype repère les doublons avant le transfert de livres du Mac vers ma Kindle.','यह प्रोटोटाइप Mac से Kindle पर किताब भेजने से पहले जाँचता है कि वह पहले से तो नहीं है।'),'https://allendior.com/writing/kindle-koreader-bridge/'],
 [L('Sunday cart','Panier du dimanche','रविवार की ख़रीदारी'),'cart','#ec967e','Instacart · Telegram',L('The weekly grocery run','Les courses de la semaine','हफ़्ते का राशन'),L('Every Sunday my grocery list becomes a cart. I get a message with the prices and decide what to order.','Le dimanche, ma liste remplit un panier. Je reçois les prix par message et je décide quoi commander.','हर रविवार सूची से सामान कार्ट में जुड़ता है। दाम मुझे संदेश में मिलते हैं और ऑर्डर मैं ख़ुद तय करता हूँ।')],
 ['Map of Exploration','pin','#92c7b1','Android',L('Places I remember','Souvenirs de voyage','यादों का नक्शा'),L('I built an offline first version for saving places. I can export the whole collection and bring it to another phone.','J’ai créé une première version hors ligne pour enregistrer des lieux et transférer la collection sur un autre téléphone.','इस पहले संस्करण में जगहें ऑफ़लाइन सहेज सकता हूँ और पूरा संग्रह दूसरे फ़ोन पर ले जा सकता हूँ।')],
 [L('Dhanana','Dhanana','धनाना'),'sun','#9fbddd',L('Haryana · India','Haryana · Inde','हरियाणा · भारत'),L('A village in three languages','Un village en trois langues','एक गाँव, तीन भाषाएँ'),L('A home for village history and memories, written in English, Hindi and Haryanvi.','Un site consacré à l’histoire et aux souvenirs du village, en anglais, en hindi et en haryanvi.','गाँव के इतिहास और यादों के लिए एक वेबसाइट, अंग्रेज़ी, हिन्दी और हरियाणवी में।'),'https://dhanana.in/'],
 ['Ghost Barbers','barber','#b6acd9',L('Web','Web','वेब'),L('A barbershop on mobile','Un salon sur mobile','मोबाइल पर बार्बर शॉप'),L('I built a small, phone-friendly website for a local barbershop.','J’ai créé un site compact adapté aux téléphones pour un barbier du quartier.','स्थानीय बार्बर शॉप के लिए एक छोटी वेबसाइट बनाई जो फ़ोन पर आसानी से खुलती है।'),'https://ghostbarbers.github.io/'],
 ['Beaver Computing','gear','#eac689',L('Web · Kelowna','Web · Kelowna','वेब · केलोना'),L('Behind the repair bench','À l’atelier','मरम्मत की मेज़ पर'),L('I built my repair site and a way to keep track of parts and jobs while a machine is on my bench.','J’ai créé le site de mon atelier et un système de suivi des pièces et des réparations en cours.','अपनी मरम्मत की दुकान के लिए वेबसाइट बनाई। साथ ही पुर्ज़ों और बचे हुए काम का हिसाब रखने का तरीका भी बनाया।'),'#about'],
 ['Allen Dior','iris','#88b9c7','Hugo · Canvas',L('Through my eyes','À travers mes yeux','मेरी नज़र से'),L('This portfolio grew into a hand-coded, 52-second loop through the places I’ve worked.','Ce portfolio est devenu une boucle de 52 secondes que j’ai codée pour raconter mon parcours.','अपने काम की कहानी दिखाने के लिए मैंने इसी वेबसाइट पर 52 सेकंड का एनिमेशन कोड किया।'),'#work']
 ]
}
function projectPlate(name,art,stock,gif,base){
 return `<div class="print ${gif?stock:''}" ${gif?'':'style="--stock:'+stock+'"'}><h2>${name}</h2><button class="art" data-art="${art}" aria-label="${name} · ${gif?L('Change illustration','Changer le dessin','चित्र बदलें'):L('Pause or resume','Pause ou reprise','रोकें या चलाएँ')}" aria-pressed="false"><canvas width="760" height="500" aria-hidden="true"></canvas>${gif?'<img alt="" referrerpolicy="no-referrer" data-gif="'+gif+'">':''}</button>${base}</div>`
}
function grid(work){
 const cards=work?positions():builds()
 return '<div class="work-grid">'+cards.map(([name,key,src,meta,title,body,href],i)=>{
 const num=String(i+1).padStart(2,'0')
 let print
 if(work){
 print=projectPlate(name,['wave','mac','orbit'][i],key,src,`<button class="scene" data-start="${meta}" aria-label="${L('Play','Voir','देखें')} · ${name}"><b>${num}</b><span>${L('Play scene','Voir la scène','दृश्य देखें')}</span><time>${format(Math.round(meta))}</time></button>`)
 meta=title;title=body;body=href;href=''
 }else{
 print=projectPlate(name,key,src,'',`<div class="folio"><span>${num} / ${cards.length}</span><span>${meta}</span></div>`)
 }
 const label=['#story','#echo'].includes(href)||key==='book'?L('Read the notes','Lire le récit','लेख पढ़ें'):key==='gear'?menu()[3]:key==='iris'?menu()[0]:L('Visit site','Voir le site','साइट देखें')
 return `<article class="position">${print}${work?'<small>'+meta+'</small>':''}<h3>${title}</h3><p>${body}</p>${href?'<a href="'+href+'">'+label+' ↗</a>':''}</article>`
 }).join('')+'</div>'
}
function essays(){
 const essay=(id,issue,title,device,parts,link='')=>`<details id="${id}" ${location.hash==='#'+id||id==='echo'&&location.hash!=='#story'?'open':''}><summary><small>${issue}</small><strong>${title}</strong></summary><div class="prose"><aside>${device}</aside><div>${parts.map((x,i)=>i%2?'<p>'+x+'</p>':'<h3>'+x+'</h3>').join('')}${link}</div></div></details>`
 return '<div class="essays">'+essay('echo',L('01 / Voice','01 / Voix','01 / आवाज़'),L('How I reverse engineered the Alexa experience on my Echo Show','Comment j’ai décortiqué l’expérience Alexa de mon Echo Show','मैंने Echo Show पर Alexa के काम करने का तरीका कैसे समझा'),L('November 2026','Novembre 2026','नवंबर 2026')+'<br>Amazon Echo Show 8<br>LineageOS · Home Assistant',[
 L('The room asked for the lights to go out','La pièce a demandé d’éteindre la lumière','कमरे ने बत्ती बुझाने को कहा'),
 L('“Turn off the bedroom lights.” I found those words in a test transcript. Nobody had said them. I’d given Whisper a short list of words to help it recognise my devices. In a quiet room, that little hint was enough for it to hear a command in the background noise.','« Éteins la lumière de la chambre. » J’ai lu cette phrase dans la transcription d’un test. Personne ne l’avait prononcée. J’avais donné à Whisper quelques mots pour l’aider à reconnaître mes appareils. Dans une pièce calme, cet indice a suffi pour qu’il entende une commande dans le bruit de fond.','“बेडरूम की बत्ती बंद करो।” जाँच के दौरान यह वाक्य मुझे लिखे हुए नतीजे में मिला। किसी ने कुछ बोला ही नहीं था। मैंने Whisper को अपने उपकरण पहचानने में मदद के लिए कुछ शब्द दिए थे। उन्हीं के सहारे उसने कमरे के हल्के शोर में भी एक आदेश सुन लिया।'),
 L('What happens after “Alexa”?','Que se passe-t-il après « Alexa » ?','“Alexa” के बाद क्या होता है?'),
 L('My Echo Show 8 already ran LineageOS. I worked backwards from what I was used to seeing and hearing. How does the screen tell me it heard its name? When do I start talking? What tells me I’m done? I rebuilt that conversation with Kiosk Satellite on the display and Home Assistant behind it.','Mon Echo Show 8 tournait déjà sous LineageOS. Je suis parti de ce que je voyais et entendais. Comment l’écran me signale-t-il qu’il a reconnu son nom ? Quand parler ? Comment savoir que j’ai fini ? J’ai reconstruit cet échange avec Kiosk Satellite à l’écran et Home Assistant en arrière-plan.','मेरे Echo Show 8 पर पहले से LineageOS था। मैंने रोज़ के अनुभव से शुरुआत की। स्क्रीन कैसे बताती है कि उसने अपना नाम सुन लिया? मुझे कब बोलना है? उसे कैसे पता चलता है कि मेरी बात पूरी हो गई? मैंने स्क्रीन पर Kiosk Satellite और उसके पीछे Home Assistant की मदद से यह बातचीत फिर से बनाई।'),
 L('Two eyes and a line','Deux yeux et une ligne','दो आँखें और एक लकीर'),
 L('I trained openWakeWord to listen for “Hey Allen”. “Hey Ellen” and “Hey Helen” sometimes work too. I tried a human face on the screen and took it off. Two glowing eyes and a line that moves with speech tell me enough. My Mac mini transcribes what I say, and a clone of my own voice answers.','J’ai entraîné openWakeWord à reconnaître « Hey Allen ». « Hey Ellen » et « Hey Helen » marchent parfois aussi. J’ai essayé un visage humain, puis je l’ai retiré. Deux yeux lumineux et une ligne qui suit la voix me suffisent. Mon Mac mini transcrit mes paroles, et une copie de ma voix me répond.','मैंने openWakeWord को “Hey Allen” पहचानना सिखाया। कभी-कभी “Hey Ellen” और “Hey Helen” भी चल जाते हैं। स्क्रीन पर इंसानी चेहरा आज़माया, फिर हटा दिया। दो चमकती आँखें और आवाज़ के साथ हिलती लकीर काफ़ी थीं। Mac mini मेरी बात लिखता है और जवाब मेरी ही आवाज़ की एक प्रतिकृति में आता है।'),
 L('Giving silence another try','Un deuxième essai en silence','फिर से ख़ामोशी की जाँच'),
 L('I removed the vocabulary hints and filtered out uncertain transcripts. I moved the extra names for devices, including Hindi and French ones, into Home Assistant. One last detail made me smile. I had to take the display out of the lights group so I could turn off the lights and still see those eyes.','J’ai retiré les indices et écarté les transcriptions incertaines. J’ai mis les autres noms de mes appareils, y compris en hindi et en français, dans Home Assistant. Un dernier détail m’a fait sourire. J’ai dû retirer l’écran du groupe des lampes pour pouvoir éteindre la lumière et voir encore ces yeux.','मैंने वे शब्द हटा दिए और जिन नतीजों पर भरोसा कम था उन्हें रोक दिया। उपकरणों के हिन्दी और फ़्रेंच नाम Home Assistant में रखे। आख़िरी बदलाव मज़ेदार था। स्क्रीन को भी बत्तियों की सूची से निकालना पड़ा, ताकि बत्ती बुझाने पर वे आँखें दिखती रहें।')
 ])+essay('story',L('02 / Hardware','02 / Matériel','02 / हार्डवेयर'),L('How I got a reply on a BlackBerry','Comment mon BlackBerry a reçu sa première réponse','मेरे BlackBerry पर पहला जवाब कैसे आया'),'BlackBerry Bold 9900<br>BlackBerry OS 7.1 · Java<br>Mac mini',[
 L('Start with the keyboard','Tout commence au clavier','पहले कीबोर्ड'),
 L('I type with my thumbs and scroll back through replies with the trackpad. I kept the message history and input together on one screen.','Je tape avec les pouces et je remonte les réponses au pavé tactile. J’ai gardé l’historique et la saisie sur le même écran.','मैं अंगूठों से लिखता हूँ और ट्रैकपैड से पिछले जवाब पढ़ता हूँ। बातचीत और लिखने की जगह मैंने एक ही स्क्रीन पर रखी।'),
 L('When I hit send','Quand j’appuie sur Envoyer','मैसेज भेजते ही'),
 L('My Java app sends the message over my home network to the Mac mini. The agent sends a reply back as JSON. The Bold didn’t come with a JSON reader, so I wrote one to pull the message out and add it to the conversation.','Mon application Java envoie le message au Mac mini sur mon réseau local. L’agent répond en JSON. Le Bold n’avait pas de lecteur JSON, alors j’en ai écrit un pour extraire le texte et l’ajouter à la conversation.','मेरा Java ऐप घर के नेटवर्क पर मैसेज Mac mini को भेजता है। एजेंट JSON में जवाब देता है। Bold पर JSON पढ़ने की सुविधा नहीं थी, इसलिए मैंने जवाब निकालकर चैट में जोड़ने का कोड लिखा।'),
 L('What if I type in Haryanvi?','Et si j’écris en haryanvi ?','अगर मैं हरियाणवी में लिखूँ तो?'),
 L('Some Hindi and Haryanvi characters and emoji are missing from the font. I added a fallback so the rest of the message stays readable.','La police ne contient pas tous les caractères de l’hindi et du haryanvi, ni tous les émojis. J’ai prévu un remplacement pour que le reste du message reste lisible.','फ़ोन के फ़ॉन्ट में हिन्दी और हरियाणवी के कुछ अक्षर और इमोजी नहीं थे। उनके लिए एक वैकल्पिक चिन्ह रखा ताकि बाक़ी मैसेज पढ़ सकूँ।'),
 L('The phone said “unreachable”','Le téléphone disait « inaccessible »','फ़ोन कनेक्ट नहीं हुआ'),
 L('The app installed over USB, but I couldn’t get a reply. I tested the gateway directly on the Mac. Once that worked, I could check the phone connection separately. Then the first reply appeared on that little screen.','L’application était installée par USB, mais rien ne revenait. J’ai testé la passerelle sur le Mac, puis la connexion du téléphone séparément. Enfin, la première réponse est apparue sur ce petit écran.','USB से ऐप इंस्टॉल हो गया, पर जवाब नहीं आया। मैंने पहले Mac पर गेटवे जाँचा, फिर अलग से फ़ोन का कनेक्शन। आख़िर उस छोटी स्क्रीन पर पहला जवाब दिखा।')
 ],'<a href="https://github.com/Allendior/doraemon-terminal">'+L('Client source','Code du client','ऐप का कोड')+' ↗</a>')+
 `<a class="entry" href="https://allendior.com/writing/kindle-koreader-bridge/">${L('Kindle to Obsidian Sync','Synchronisation de Kindle vers Obsidian','Kindle से Obsidian में सिंक')} <span>↗</span></a><a class="entry" href="https://allendior.com/writing/">${L('All writing','Tous les textes','सभी लेख')} <span>↗</span></a></div>`
}
function album(){
 return [
 ['vinyl-best-of-mozart',L('Mozart on vinyl','Mozart sur vinyle','विनाइल पर मोज़ार्ट')],
 ['golden-hour-lakeside',L('Golden hour','L’heure dorée','सुनहरी शाम')],
 ['retro-desk-corner',L('The desk','Le bureau','मेरी मेज़')],
 ['hongkong-construction-site',L('Hong Kong','Hong Kong','हॉन्ग कॉन्ग')],
 ['bald-eagle-branch',L('Bald eagle','Pygargue','बाल्ड ईगल')],
 ['lake-hill-crescent-moon',L('Crescent moon','Croissant de lune','चाँद की कली')],
 ['okanagan-college-graduation',L('Graduation','Remise des diplômes','दीक्षांत समारोह')],
 ['curbside-neon-night',L('After dark','Après la tombée du jour','रात की रोशनी')],
 ['macbook-repair-desk',L('On the bench','À l’atelier','मरम्मत की मेज़')],
 ['countryside-orchard-field',L('The orchard','Le verger','बाग़')],
 ['lions-gate-bridge',L('Lions Gate Bridge','Pont Lions Gate','लायंस गेट पुल')],
 ['clifton-rd-lake-view',L('Clifton Road','Route Clifton','क्लिफ़्टन रोड')],
 ['humanoid-robot-road',L('A robot on the road','Un robot sur la route','सड़क पर रोबोट')],
 ['dramatic-sky-parkinson-rec',L('Over Parkinson','Ciel de Parkinson','पार्किन्सन का आसमान')],
 ['waterfront-cruise-ship',L('At the waterfront','Au bord de l’eau','पानी के किनारे')],
 ['hillside-view-over-water',L('From the hillside','Depuis la colline','पहाड़ी से')],
 ['vinyl-demis-roussos','Demis Roussos'],
 ['mountain-lake-figure',L('By the lake','Au bord du lac','झील के पास')]]
}
function portrait(){
 return `<div class="bio"><div><small>${filmText('KELOWNA, BC')}</small><h1>${L('I’m Allen Dior','Je suis Allen Dior','मैं एलन डियोर हूँ')}<span>${lang==='hi'?'।':'.'}</span></h1>
 <p>${L('I’m a software and hardware engineer based in Kelowna, BC. At IntelliMass, I build road survey software for BackRoadIntel and test the sensors on our truck. Part of my job is comparing what the sensors report with what I see from the driver’s seat.','Je suis ingénieur en logiciel et en matériel informatique à Kelowna, en Colombie-Britannique. Chez IntelliMass, je développe le logiciel de relevé routier de BackRoadIntel et je teste les capteurs de notre camion. Au volant, je compare leurs mesures à ce que j’observe sur la route.','मैं केलोना, ब्रिटिश कोलंबिया में सॉफ़्टवेयर और हार्डवेयर इंजीनियर हूँ। IntelliMass में मैं BackRoadIntel के लिए सड़क सर्वेक्षण का सॉफ़्टवेयर बनाता हूँ और हमारे ट्रक पर लगे सेंसर जाँचता हूँ। गाड़ी चलाते हुए सड़क पर जो दिखता है, उसकी तुलना मैं सेंसर के आँकड़ों से करता हूँ।')}</p>
 <p>${L('I also run Beaver Computing, where I repair Macs and PCs and teach older adults how to use them. My goal is for each person to feel comfortable doing the same task on their own the next day.','Je dirige aussi Beaver Computing, où je répare des Mac et des PC et j’apprends aux aînés à s’en servir. Mon objectif est que chaque personne se sente capable de refaire seule le lendemain ce que nous avons fait ensemble.','मैं Beaver Computing भी चलाता हूँ। वहाँ मैं Mac और PC की मरम्मत करता हूँ और बुज़ुर्गों को कंप्यूटर चलाना सिखाता हूँ। मेरी कोशिश रहती है कि आज हम जो काम साथ में करें, उसे वे कल अपने आप कर सकें।')}</p>
 <p>${L('I like finding new uses for hardware I already own. I still carry a BlackBerry Bold 9900 because I love the keyboard. I wrote a Java app so I could use it to talk to my AI agent at home.','J’aime trouver de nouveaux usages aux appareils que je possède déjà. Je garde mon BlackBerry Bold 9900 sur moi pour le plaisir de taper sur son clavier. J’ai écrit une application Java pour discuter avec mon agent IA qui tourne à la maison.','मुझे अपने पुराने उपकरणों के नए इस्तेमाल ढूँढ़ना पसंद है। अपने BlackBerry Bold 9900 का कीबोर्ड मुझे इतना पसंद है कि मैं आज भी वह फ़ोन साथ रखता हूँ। मैंने उसके लिए एक Java ऐप बनाया ताकि उससे घर पर चल रहे अपने एआई एजेंट से बात कर सकूँ।')}</p>
 <p class="languages">${L('I speak English, Hindi and Haryanvi, and some French.','Je parle anglais, hindi, haryanvi et un peu français.','मैं अंग्रेज़ी, हिन्दी, हरियाणवी और थोड़ी फ़्रेंच बोलता हूँ।')}</p>
 <a href="https://github.com/Allendior">GitHub ↗</a></div><img src="${galleryFiles.avatar}" alt="Allen Dior"></div>
 <img class="lake" src="${galleryFiles['about-cover-2026-05-12']}" alt="${L('Allen with his e-bike by the lake','Allen et son vélo électrique au bord du lac','झील के पास ई-बाइक के साथ एलन')}">
 ${photoDeck()}`
}
function mushrooms(){
 const field=[0,1,2,3,4].map(i=>{
 let seed=i+31
 function dot(){seed=seed*16807%2147483647;return 'o$%@#8h*,.o:+*'[seed%14]}
 const h=[14,22,17,25,15][i],w=[5,7,6,8,5][i],rows=[]
 for(let y=0;y<h;y++){
 const cap=y<=w,center=Math.round(w+3+Math.sin((y/h)*4+i*3)*1.25)
 let row=''
 for(let x=0;x<2*w+7;x++){
 const d=Math.abs(x-center)
 row+=cap&&d*d+(w-y)**2<=(w+.32)**2?(y===w?'$':dot()):!cap&&(d===2||!d)?(d?'$':':'):' '
 }
 rows.push(row)
 }
 return '<pre>'+rows.join('\n')+'</pre>'
 }).join('')
 return '<div class="mushrooms" aria-hidden="true">'+field+'</div>'
}
function content(){
 if(page==='about')return portrait()+`<figure class="closing-quote">
  <blockquote cite="https://x.com/naval/status/1259593847580946432">${L('“The only real test of intelligence is if you get what you want out of life.”','« La seule véritable mesure de l’intelligence, c’est de savoir si l’on obtient ce que l’on attend de la vie. »','“बुद्धिमत्ता की असली कसौटी बस यही है कि आप ज़िंदगी से जो चाहते हैं, वह आपको मिलता है या नहीं।”')}</blockquote>
  <figcaption><a href="https://x.com/naval/status/1259593847580946432">Naval Ravikant ↗</a></figcaption>
 </figure>`+'<div class="hands"><img loading="lazy" src="'+galleryFiles.hands+'" alt="'+L('Two rainbow halftone hands reaching toward each other','Deux mains aux couleurs de l’arc-en-ciel se tendent l’une vers l’autre','इंद्रधनुषी रंगों के दो हाथ एक-दूसरे की ओर बढ़ते हुए')+'"></div>'
 const work=page==='work',projects=page==='projects'
 const caption=work?L('Experience','Expérience','अनुभव'):projects?L('Selected work','Sélection','चुनिंदा काम'):L('Field notes','Notes','नोट्स')
 const title=work?filmText('Where I’ve worked'):projects?L('What I’ve built','Mes projets','मैंने क्या बनाया'):menu()[2]
 const gif=work?'meditation':projects?'03-dmt':'02-L'
 return `<div class="interlude"><span>${caption}</span><i></i><button class="charm" aria-label="${L('Change the illustration','Changer le dessin','चित्र बदलें')}"><svg aria-hidden="true" viewBox="0 0 110 110"><path fill="currentColor" d="M55 3Q57 52 106 55Q57 57 55 107Q52 57 4 55Q52 52 55 3"/></svg><img data-gif="${gif}" width="126" height="126" alt="" referrerpolicy="no-referrer"></button><i></i><span>${work?L('Kelowna, BC','Kelowna, C.-B.','केलोना, बीसी'):projects?L('12 projects','12 projets','12 प्रोजेक्ट'):'Allen Dior'}</span></div>
 <h1>${title}<span>${lang==='hi'?'।':'.'}</span></h1>
 ${work||projects?grid(work):essays()}
 ${work?'':'<a class="archive-link" href="'+(projects?'/projects/':'/writing/')+'">'+(projects?L('Project archive','Archives des projets','सभी प्रोजेक्ट'):L('More writing','Autres articles','और लेख'))+' ↗</a>'+mushrooms()}`
}

function photoDeck(){
 const icon=d=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
 return `<section class="prints" aria-labelledby="album-heading">
 <div class="album-title"><h2 id="album-heading">${L('My photographs','Mes photos','मेरी तस्वीरें')}</h2>
 <button class="mix">${icon('M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3.5-1 5-3.3M14 9c1.5-2 3-3 5-3h2m-3-3 3 3-3 3')}${L('Shuffle','Mélanger','फेंटें')}</button></div>
 <div class="album">${album().map(([file,label],i)=>`<button class="photo" data-photo="${i}" tabindex="-1" aria-hidden="true"><img loading="lazy" draggable="false" src="${galleryFiles[file]}" alt="${label}"><span>${label}</span></button>`).join('')}</div>
 <div class="deck-nav">
 <button class="back" aria-label="${L('Previous photo','Photo précédente','पिछली तस्वीर')}">${icon('M20 12H4m7-7-7 7 7 7')}</button>
 <div class="count" aria-live="polite" aria-atomic="true"></div>
 <button class="forward" aria-label="${L('Next photo','Photo suivante','अगली तस्वीर')}">${icon('M4 12h16m-7-7 7 7-7 7')}</button>
 </div></section>`
}

function mountAlbum(){
 const group=$('.prints'),deck=$('.album'),cards=$$('.photo'),size=cards.length
 const wrap=n=>(n+size)%size
 const front=()=>cards[photoOrder[photoIndex]]
 const digits=n=>String(n).padStart(2,'0')
 let gesture=null,swiped=false
 function layout(){
  const previouslyFocused=deck.contains(document.activeElement)
  photoOrder.forEach((id,n)=>{
   const el=cards[id],offset=wrap(n-photoIndex+size/2)-size/2
   el.dataset.place=abs(offset)<=2?offset:'out'
   el.tabIndex=offset===0?0:-1
   el.setAttribute('aria-hidden',offset!==0)
   if(offset===0)el.ariaLabel=L('Enlarge','Agrandir','बड़ा करें')+' · '+el.querySelector('img').alt
  })
  if(previouslyFocused)front().focus({preventScroll:true})
  const count=$('.count')
  count.textContent=digits(photoIndex+1)+' / '+digits(size)
  count.ariaLabel=count.textContent+' · '+front().querySelector('img').alt
 }
 function cancelMotion(){
  for(const card of cards)for(const a of card.getAnimations())a.cancel()
 }
 function turn(step){
  const el=front(),start=getComputedStyle(el).transform
  const tilt=Math.sign(step),w=el.offsetWidth
  cancelMotion()
  el.style.removeProperty('transform')
  photoIndex=wrap(photoIndex+step)
  layout()
  if(reduce.matches)return
  // Lift the top print, clear the new face, then slip it under the edge.
  el.animate([
   {transform:start,zIndex:9,easing:'cubic-bezier(.21,.7,.3,1)'},
   {transform:`translate3d(${-tilt*w*.96}px,-9%,0) rotate(${-tilt*17}deg) scale(1.015)`,zIndex:9,offset:.44},
   {transform:`translate3d(${-tilt*w*.96}px,-9%,0) rotate(${-tilt*17}deg) scale(1.015)`,zIndex:3,offset:.45,easing:'cubic-bezier(.22,.8,.28,1)'},
   {zIndex:3}
  ],{duration:550})
 }
 function shuffle(){
  const before=front()
  cancelMotion()
  for(let i=size-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[photoOrder[i],photoOrder[j]]=[photoOrder[j],photoOrder[i]]
  }
  photoIndex=0
  if(front()===before)[photoOrder[0],photoOrder[1]]=[photoOrder[1],photoOrder[0]]
  layout()
  deal(true)
 }
 function deal(mix){
  if(reduce.matches)return
  deck.classList.add('dealing')
  for(const el of cards){
   const offset=Number(el.dataset.place)
   if(!Number.isFinite(offset))continue
   const side=offset<0?-1:1
   el.animate([
    {transform:`translateX(${mix?side*45:0}%) rotate(${side*13}deg) scale(.82)`,opacity:0},
    {transform:`translateY(3%) rotate(${-side*4}deg) scale(.91)`,opacity:1,offset:.34},
    {opacity:1}
   ],{duration:710,delay:abs(offset)*48,fill:'backwards',easing:'cubic-bezier(.22,.72,.26,1)'})
  }
  deck.classList.remove('dealing')
 }
 function finish(e,cancel=false){
  if(!gesture||e.pointerId!==gesture.id)return
  const {start,dx,el,since}=gesture
  gesture=null
  deck.classList.remove('dragging')
  if(!swiped)return
  const elapsed=performance.now()-since
  if(!cancel&&(abs(dx)>el.offsetWidth*.15||abs(dx)>22&&abs(dx)/elapsed>.42)){
   turn(dx<0?1:-1)
  }else{
   const transform=getComputedStyle(el).transform
   el.style.removeProperty('transform')
   if(!reduce.matches)el.animate([{transform},{transform:start}],{duration:250,easing:'ease-out'})
  }
 }
 deck.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||!e.target.closest('.photo'))return
  swiped=false
  const el=front()
  gesture={id:e.pointerId,el,x:e.clientX,y:e.clientY,dx:0,since:performance.now(),start:getComputedStyle(el).transform}
 }
 deck.onpointermove=e=>{
  if(!gesture||gesture.id!==e.pointerId)return
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y
  if(!swiped){
   if(abs(dx)<7||abs(dx)<abs(dy))return
   swiped=true
   cancelMotion()
   deck.setPointerCapture(e.pointerId)
   deck.classList.add('dragging')
  }
  const el=gesture.el
  gesture.dx=dx
  if(!reduce.matches){
   const x=Math.max(-1,Math.min(1,dx/el.offsetWidth))
   el.style.transform=`translate3d(${x*88}%,${Math.max(-18,Math.min(18,dy*.18))-abs(x)*18}px,0) rotate(${x*14}deg) scale(1.035)`
  }
 }
 deck.onpointerup=e=>finish(e)
 deck.onpointercancel=e=>finish(e,true)
 deck.onlostpointercapture=e=>{if(e.target===deck)finish(e,true)}
 deck.onclick=e=>{
  const el=e.target.closest('.photo')
  if(!el||swiped&&e.detail)return
  const pos=Number(el.dataset.place)
  if(pos===0)viewPhoto(photoIndex)
  else if(Number.isFinite(pos))turn(pos)
 }
 group.querySelector('.back').onclick=()=>turn(-1)
 group.querySelector('.forward').onclick=()=>turn(1)
 group.querySelector('.mix').onclick=shuffle
 group.onkeydown=e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
  e.preventDefault()
  turn(e.key==='ArrowRight'?1:-1)
 }
 modal.onclose=()=>{layout();front().focus({preventScroll:true})}
 layout()
 const observer=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return
  observer.disconnect()
  if(!gesture)deal(false)
 },{threshold:.16})
 observer.observe(deck)
 return ()=>{observer.disconnect();modal.onclose=null;cancelMotion()}
}

const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const files=$$('#images img'),W=836,H=470,PI=Math.PI,TAU=2*PI
const {cos,sin,abs,min,max,sqrt,pow}=Math
const clamp=x=>max(0,min(1,x)),lerp=(a,b,t)=>a+(b-a)*t
function s(a,b,t){let u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
const bump=(a,b,c,t)=>s(a,b,t)*(1-s(b,c,t))
const clock=t=>Math.floor(t*18)/18
const ink='#0c0d19',warm='#fff2d9',blue='#1145ff',sky='#66e4ff'
const fonts={A:'Sprint',B:'Novel',C:'Pop'}
const names={A:'Title card',B:'Editorial',C:'Comic ink'}
const arrays={
 work:[['','Allen Dior',''],['Kelowna, BC','Where I’ve worked','','जहाँ मैंने काम किया'],['01  /  IntelliMass','BackRoadIntel','Software and Hardware Engineer','बैकरोड इंटेल'],['02  /  Kelowna, BC','Beaver Computing','Owner   /   Computer repair and support','बीवर कंप्यूटिंग'],['03  /  Retail','Simply Computing','Apple Specialist','सिम्पली कंप्यूटिंग']],
 projects:[['01  /  Java','Hermes','A chat client for my BlackBerry'],['02  /  Reading','KOReader Library Bridge','From my Mac to my Kindle'],['03  /  Personal tools','Apex','A private meal log'],['04  /  Workshop','Beaver Computing','My repair website and workflow']],
 writing:[['Field notes','Writing',''],['Field notes','Writing','']],
 about:[['Kelowna, BC','I’m Allen.','']]
}
let c,captionHi=''
function context(canvas){
 captionHi=''
 c=canvas.getContext('2d',{alpha:false})
 c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.lineCap='round';c.lineJoin='round'
 c.fillStyle=warm;c.fillRect(0,0,W,H)
}
function shape(d,fill,stroke,lw=1){
 const p=typeof d==='string'?new Path2D(d):d
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke(p)}
}
const ln=(d,color,w=1)=>shape(d,null,color,w)
function circle(x,y,r,f,stroke,lw=1){let p=new Path2D();p.arc(x,y,max(.001,r),0,TAU);shape(p,f,stroke,lw)}
function ellipse(x,y,w,h,f,angle=0){c.beginPath();c.ellipse(x,y,w,h,angle,0,TAU);c.fillStyle=f;c.fill()}
function gradient(x,y,u,v,stops){let g=c.createLinearGradient(x,y,u,v);for(const [pos,col] of stops)g.addColorStop(pos,col);return g}
function halo(x,y,r,col,power){
 c.save();c.globalAlpha*=clamp(power);let f=c.createRadialGradient(x,y,0,x,y,r)
 f.addColorStop(0,col);f.addColorStop(1,col+'00');c.fillStyle=f;c.fillRect(x-r,y-r,r*2,r*2);c.restore()
}
function glint(x,y,r,angle=0){
 if(r<=.1)return
 c.save();c.translate(x,y);c.rotate(angle)
 halo(0,0,r*1.2,'#1785ff',.7)
 for(let col of ['#0c6cff','#83f8ff','#ffffff']){
  c.beginPath();c.moveTo(0,-r)
  for(let j=0;j<4;j++){c.quadraticCurveTo(.09*r,-.065*r,r,0);c.rotate(PI/2)}
  c.fillStyle=col;c.fill();r*=.8
 }
 c.restore()
}
function ring(x,y,r,alpha,w,col='#92efff'){
 if(r<1||alpha<=0)return
 c.save();c.globalAlpha*=alpha;circle(x,y,r,null,col,w);c.restore()
}
function bez(a,b,d,e,t){return a.map((v,i)=>(1-t)**3*v+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*d[i]+t**3*e[i])}
function spark(track,u,tail=.21,size=22){
 if(u<0||u>1.13)return
 c.save();c.globalAlpha*=s(1.13,1,u)
 for(let k=1;k<=21;k++){
  let a=track(clamp(u-tail*(22-k)/21)),b=track(clamp(u-tail*(21-k)/21))
  c.beginPath();c.moveTo(...a);c.lineTo(...b)
  c.strokeStyle='rgba(40,139,255,'+k/28+')';c.lineWidth=k*.18;c.stroke()
  c.strokeStyle='rgba(240,255,255,'+k/23+')';c.lineWidth=k*.07;c.stroke()
 }
 glint(...track(clamp(u)),size*s(0,.12,u),u*.32);c.restore()
}
function layer(x,y,zoom,rot=0){
 c.translate(W/2,H/2);c.rotate(rot);c.scale(zoom,zoom);c.translate(-x,-y)
}
function panel(file,slot){
 const img=files[file]
 if(file===0){c.drawImage(img,0,0,W,H);return}
 c.drawImage(img,(slot%2)*836+2,Math.floor(slot/2)*470+2,832,466,0,0,W,H)
}
function words(t,x,y,size,font,fill='white',spacing=0,weight=400,limit=790,stroke=0){
 t=filmText(t)
 if(/[\u0900-\u097f]/.test(t)){font='Mukta';spacing=0;weight=700}
 c.save();c.font=weight+' '+size+'px '+font;c.letterSpacing=spacing+'px'
 if(stroke){c.strokeStyle=ink;c.lineWidth=stroke;c.strokeText(t,x,y,limit)}
 c.fillStyle=fill;c.fillText(t,x,y,limit);c.restore()
}
function caption(info,kind,amount=1,shift=0){
 if(amount<=.001)return
 let [small,title,role,hi]=info,wide=title.length>19
 c.save()
 c.globalAlpha=amount
 const top=title==='Where I’ve worked',right=title==='Beaver Computing'||title==='Simply Computing'
  c.fillStyle=gradient(0,top?221:264,0,top?0:470,[[0,'#05091a00'],[.39,'#05091a40'],[1,'#030718ed']]);c.fillRect(0,top?0:250,836,top?226:224)
 const support=title==="Simply Computing"&&role==="Apple Specialist"
 const scale=support?.54:right?.635:top?.735:role?.785:.81
  c.translate((support?531:right?454:32)-30*shift,top?27:support?369:role?(right?361:340):365);c.scale(scale,scale)
 if(kind==='A'){
  c.save();c.transform(1,0,-.2,1,0,0)
  c.fillStyle=blue;c.fillRect(4,0,24+small.length*8.25,21)
  c.fillStyle='#9deaff';c.fillRect(-3,0,4,21)
  words(small.toUpperCase(),14,15,12,'Mono',warm,.85);c.restore()
  if(hi){
   captionHi=hi
   const size=wide?56:73
   // Keep the original caption width, baseline, shadow offset and animation transform.
   c.font=size+'px Sprint';c.letterSpacing='-.75px'
   const width=min(715,c.measureText(title.toUpperCase()).width)
   c.font='900 '+size+'px/0.95 Archivo';c.letterSpacing=(-.02*size)+'px'
   c.fillStyle='#061449';c.fillText(title,-1,89,width)
   c.fillStyle='#fff9ed';c.fillText(title,-4,85,width)
   c.save();c.lang='hi';c.globalAlpha*=.95
   words(hi,-4,support?139:129,size/2,'Mukta','#fff9ed',0,700)
   c.restore()
   if(role)words(role,1,support?168:157,17,'Body','#ffffff',.1,750)
  }else{
   words(title.toUpperCase(),-1,89,wide?56:73,'Sprint','#061449',-.75,400,715)
   words(title.toUpperCase(),-4,85,wide?56:73,'Sprint','#fff9ed',-.75,400,715)
   if(role)words(role,1,115,17,'Body','#ffffff',.1,750)
  }
 }else if(kind==='B'){
  const gold='#ffdc93'
  c.fillStyle=gold;c.fillRect(0,12,36,1.4);c.fillRect(14,9,7,7)
  words(small.toUpperCase(),48,17,12,'Mono',gold,1.88)
  c.shadowColor='#04040d99';c.shadowBlur=12
  words(title,-4,83,wide?49:61,'Novel','#fff6df',-2.25,650,support?546:right?574:729)
  if(role)words(role,1,117,17,'Body','#fff5e8',.2,650,right?540:709)
 }else{
  c.save();c.rotate(-.033);c.translate(1,7)
  let edge=wide?582:Math.min(629,title.length*31+15)
  shape('M-10 56L'+edge+' 43L'+(edge-31)+' 69L'+(edge-1)+' 71L-8 96L12 76Z','#2145ff')
  words(small.toUpperCase(),6,14,18,'Pop','#fff2c2',1,400,660,3.6)
  words(title,4,90,wide?54:73,'Pop',ink,1.1,400,684,6)
  words(title,-1,85,wide?54:73,'Pop','#ffe461',1.1,400,684,4)
  c.restore()
  if(role)words(role,1,121,17,'Body','white',.08,800,750,2.2)
 }
 c.restore()
}
function blink(t,start){return s(start,start+.071,t)*(1-s(start+.105,start+.222,t))}
function lid(x,y,width,h,angle,closed,side=1){
 if(closed<.005)return
 c.save();c.translate(x,y);c.rotate(angle);c.scale(side*width/100,h/40)
 let z=-18+closed*40
 shape('M-47 -13Q0 -30 48 -17L51 '+z+' Q0 '+(z+7)+' -51 '+(z-3)+'Z','#ce7f48')
 ln('M-50 '+(z-2)+' Q0 '+(z+5)+' 51 '+z,ink,5.6)
 c.restore()
}
function birds(t,x0,y0,scale=1){
 c.save();c.translate(x0,y0);c.scale(scale,scale)
 for(let j=0;j<4;j++){
  let x=t*50-j*29,y=j%2*18+6*sin(t*2+j)+j*2,u=6*sin(t*8+j*1.6)
  ln('M'+(x-10)+' '+(y+u)+' Q'+(x-4)+' '+(y-3)+' '+x+' '+y+' Q'+(x+5)+' '+(y-4)+' '+(x+10)+' '+(y+u),ink,1.7)
 }
 c.restore()
}
function dust(t,x,y,n){
 for(let j=0;j<n;j++){
  let u=(t*.3+j*.712)%1
  c.save();c.globalAlpha*=Math.sin(PI*u)*.62
  circle(x+sin(j*7.28)*178+14*sin(t+j),y-152*u,1+.7*sin(j*7),'#ffe3ab');c.restore()
 }
}

const len={work:52,writing:9,projects:4,about:5}
function write(t){
 panel(3,1)
 const time=clock(t)
 // Ripple highlights along the reflected path of the sun.
 for(let j=0;j<31;j++){
  const phase=.5+.5*sin(4*t+j*13.75)
  const x=601+sin(18*j+1.6)*35+sin(t*1.3+j)*5,y=167+(j%16)*4
  ln('M'+x+' '+y+'h'+(phase*11+.7),'#fffab6'+Math.round(55+150*phase).toString(16),1.16)
 }
 birds(t,329,60,.65)
 for(let j=0;j<3;j++){
  let a=(t*.44+j/3)%1
  c.save();c.translate(612+j*6,289);c.globalAlpha=.51*sin(PI*a)
  ln('M0 '+(-a*40)+' q'+(24*cos(5*t+j))+' -13 1 -26 t2 -32','#fff5db',1.7)
  c.restore()
 }
 // Fresh strokes travel with the pen tip. Pivot the wrist above the notebook.
 shape('M472 287L549 286L535 322L484 325Z',gradient(510,286,510,325,[[0,'#67555d'],[1,'#5e4f58']]))
 shape('M472 317L539 320L527 334L481 332Z','#bd8040')
 shape('M487 334L507 322L530 326L518 362L483 362Z','#f8dcb0')
 const u=(time*1.19)%1,dx=11*(u-.5)+sin(time*21)*2,dy=2.9*sin(time*20)+cos(time*11)
 c.save();c.translate(503+dx,330+dy);c.rotate(-.05+.074*sin(time*14))
 shape('M-26 13Q-24 -11 -9 -16L-2 -22L8 -18L15 -4L19 16L10 22L-15 24Z','#d58032',ink,1.6)
 shape('M-11 0L10 -41L14 -39L-8 2L-13 6Z','#171428',ink,1.4)
 ln('M9 -38L12 -36','#ffce58',2)
 shape('M-20 -5Q-11 -20 -5 -14L-3 -9L-10 -1L-16 11','#f9ad59',ink,1.6)
 shape('M-22 14Q-14 7 12 14L17 30L-26 36Z','#132052',ink,1.9)
 c.restore()
 shape('M431 286Q455 307 462 330Q474 348 489 345Q504 341 515 355L518 382Q491 405 448 367L423 339Z','#111535',ink,1.8)
 shape('M466 351Q481 361 513 359L517 378Q480 387 456 370Z','#080e22')
 dust(t,346,333,26);halo(601,91,68,'#ffdf78',.24+.13*sin(t*2.1))
}
function notebook(t){
 // Use the existing ink contours to separate the pen hand from its paper.
 panel(3,0)
 const path=q=>[370+38*q+4*sin(q*25),316+12*q+4*cos(q*25)]
 const p=s(.07,3.1,clock(t))
 const arm=new Path2D('M372 315L389 283L404 261Q393 258 392 251L403 174L434 90Q438 81 470 80L585 76L630 30L642 26L656 41L627 80L680 97L764 270L801 255L836 271L874 270V550H680L649 396L607 377L549 338Q533 348 505 343L486 343Q466 342 460 303L451 294L424 283L400 303Z')
 c.save()
 // Background planes of the sketchbook, tabletop and cup.
 c.clip(new Path2D('M363 350L359 329L353 306L371 277L394 152L420 70L678 56L700 453L530 408L430 345L401 322L385 326L370 350Z'))
 c.fillStyle='#bc6e31';c.fillRect(340,16,500,460)
 shape('M320 87L646 63L745 405L708 478L339 478Z',gradient(380,219,450,389,[[0,'#ffdfb0'],[1,'#ffdfb2']]))
 
 c.restore()
 let line=new Path2D()
 for(let j=0;j<=p*110;j++){let [x,y]=path(j/110);j?line.lineTo(x,y):line.moveTo(x,y)}
 ln(line,ink,2)
 let [x,y]=path(p)
 // Small wrist rotations and independent lift keep the tip on the line.
 y-=13*s(3.23,3.67,t)
 c.save();c.translate(x,y)
 shape('M0 0L50 6L359 223L224 65Z','#8443253d')
 c.rotate(.043*sin(p*14)-.09*s(3.2,3.72,t));c.translate(-372,-315);c.clip(arm);panel(3,0);c.restore()
 glint(x,y,12+6*cos(6*t),t);dust(t,203,225,18)
}

function draw(canvas,page,t,kind,idx=0,showTitle=true){
 context(canvas)
 if(page==='work'){reel(t,kind,showTitle);return}
 if(page==='writing'){
  let k=t<3.3||t>=8.62?0:1
  c.save();c.translate(448,269);let z=1.018+.064*sin(t*PI/9)**2;c.scale(z,z);c.translate(-448,-269)
  if(!k)write(t)
  else {c.translate(400,250);c.scale(1.67,1.67);c.translate(-355,-299);notebook(t-3.3)}
  c.restore()
  if(showTitle)caption(arrays.writing[k],kind)
  for(let at of [3.3,8.62])if(abs(t-at)<.31){
   c.save();c.translate(lerp(1100,-1150,s(-.31,.31,t-at)),0);c.transform(1,0,-.21,1,0,0)
   shape('M0 -10H1080V480H0Z',gradient(0,0,1080,0,[[0,'#bf8041'],[.07,'#ffddae'],[.14,'#ffefc7'],[1,'#ffe9b6']]))
   c.restore()
  }
 }else if(page==='projects'){
  panel(2,idx);const [x,y]=[[517,313],[416,205],[629,300],[427,313]][idx]
  glint(x,y,13+11*sin(t*PI),t*.62)
  if(idx===1)spark(z=>bez([222,229],[278,195],[344,173],[440,209],z),t*.72%1.63,.24,17)
  if(showTitle)caption(arrays.projects[idx],kind)
 }else{
  panel(3,2);halo(690,165,75,'#ffef97',.21+.14*sin(t*TAU/5));dust(t,589,367,15)
  if(showTitle)caption(arrays.about[0],kind)
 }
}

// The entire approach uses one coordinate system tied to the approved portrait.
const gaze={x:0,y:0},centers=[[222,270],[667,219]]
function transparent(a,fn){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
function pupil(x,y,t,echo,opening,flip){
 c.save();c.translate(x,y)
 const dark=echo?(echo<0?'#0b2b82':'#962054'):'#170e1c'
 const gold=echo?(echo<0?'#74ffff':'#ff9dbe'):'#ffc365'
 circle(0,0,61,gradient(0,-55,0,59,[[0,dark],[.34,echo?dark:'#321a1d'],[.85,echo?gold:'#aa4c20'],[1,gold]]),'#190e1b',5)
 for(let j=0;j<38;j++){
  const a=j*2.399,d=38+6*cos(j*14),r=52+5*sin(j+8)
  ln('M'+d*cos(a)+' '+d*sin(a)+'L'+r*cos(a+.03)+' '+r*sin(a+.03),j%3?'#230e203f':gold+'99',1.45+.65*sin(j*3.2))
 }
 let r=31+1.45*sin(t*3)+opening*10
 circle(0,0,r+.2,'#100d1b',echo?gold:'#481e1c',2.1)
 if(!echo){
  c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip()
  if(flip)c.scale(-1,1);transparent(.08+.92*opening,()=>{c.drawImage(files[5],-r*1.78,-r,r*3.56,r*2);if(t>5)transparent(s(5,5.41,t),()=>plate(6,0,-r*1.78,-r,r*3.56,r*2))})
  if(diving&&flip){
   c.setTransform(c.canvas.width/W,0,0,c.canvas.height/H,0,0)
   transparent(s(5,5.23,t),()=>irisTunnel(t))
  }
  c.restore()
 }
 transparent(1-opening,()=>{
  ellipse(-17,-10,11.3,9.6,'#fffdf6',-.2)
  circle(-4,-19,3.9,'#fff9d8')
  ellipse(34,31,8.2,3.65,gold,-.73);circle(23,41,2.15,'#fffacd')
  shape('M-51 3Q-43 32 -23 44Q-51 36 -51 3','#fffada86')
 })
 c.restore()
}
function celEye(i,t,blinkAmount,dx,dy,echo=0,opening=0){
 let [x,y]=centers[i]
 c.save();c.translate(x,y);c.scale(i?-1:1,1)
 const edge=echo?(echo<0?'#9efeff':'#ffe5e9'):'#100d18'
 const col=echo<0?'#265af1':'#df145f'
 let f=blinkAmount
 // Top and lower lid edges meet at a curved lash line.
 let u=lerp(-58,43,f),v=lerp(-31,56,f)
 let curve='M-154 '+lerp(-9,23,f)+' Q-38 '+u+' 65 '+v+' Q97 '+(v+5)+' 130 38'
 let base=' Q-8 '+lerp(66,79,f)+' -75 '+lerp(62,51,f)+' Q-106 '+lerp(48,42,f)+' -154 '+lerp(-9,23,f)+'Z'
 if(f<.97){
  c.save();c.clip(new Path2D(curve+base))
  c.fillStyle=echo?gradient(0,-38,0,62,[[0,col],[1,edge]]):'#fff9ef';c.fillRect(-180,-110,350,220)
  pupil((i?-1:1)*dx,dy,t,echo,opening,i)
  ln(curve,echo?col+'60':'#32234146',39)
  c.restore()
  ln('M-154 '+lerp(-9,23,f)+' Q-106 '+lerp(48,42,f)+' -75 '+lerp(62,51,f)+' Q-8 '+lerp(66,79,f)+' 130 38',edge,4.8)
 }
 if(f>.8)curve='M-154 23 Q-46 78 130 38'
 ln(curve,edge,8.6-2*f)
 if(f<.89)shape(curve+'Q93 '+v+' 65 '+(v-5)+'Q-30 '+(u-11)+' -178 '+lerp(-9,18,f)+'L-130 '+lerp(16,39,f)+'Z',edge)
 if(!echo){
  ln('M-136 -31 Q-7 '+(-87+f*34)+' 103 '+(-18+f*24),'#582519',2.4)
  shape('M-95 76Q-33 73 28 65Q-17 76 -95 76','#a95130')
 }else{
  shape('M-161 -35Q-73 -96 81 -59Q-46 -75 -161 -35',edge)
  ln('M-124 63 Q-63 95 65 62',edge,1.7)
 }
 c.restore()
}
function air(t){
 for(let j=0;j<23;j++){
  const a=(t*.14+j*.631)%1
  let x=895*a-25,y=25+(j*138.25)%396+26*sin(5*a+j)
  transparent(.85*sin(PI*a),()=>{ellipse(x,y,1+1.6*sin(j*3)**2,.91,'#fff8c6',.52*sin(j+t))})
 }
}
function face(t,recur=false){
 let settle=s(.36,2.96,t),dive=s(3.78,5.94,t),turn=s(3.78,5.12,t)
 let f=blink(t,.78)+blink(t,8.18)
 let weight=(1-s(2.84,4.26,t)),dx=19*gaze.x*weight+13*bump(.27,.55,1.32,t)-10*bump(2.85,3.33,4.1,t),dy=11*gaze.y*weight+19*s(3.24,4.39,t)
 if(recur){settle=0;dive=0;turn=0;dx=4*sin(t*3);dy=7}
 let z=recur?1.19:Math.exp(1.65*settle+.038*s(2.5,4.08,t)+2.97*dive**2)
 let angle=recur?.017*sin(t*2.75):.11*s(.95,3.35,t)*(1-dive)+.012*sin(t*3.12)*(1-settle)
 const x=lerp(447,667+dx,turn),y=lerp(251,219+dy,turn)
 const travelX=(x-447)/5.55+416,travelY=(y-251)/5.55+171
 const aperture=recur?0:s(4.76,5.78,t)
 c.save()
 c.translate(418,235+(recur?53:0));c.rotate(angle);c.scale(z,z)
 c.translate(-lerp(418,travelX,settle),-lerp(235,travelY,settle)+(1-settle)*sin(t*3.11)*1.77)
 c.fillStyle='#fff0db';c.fillRect(-50,-50,950,590)
 if(recur)reflectedPortrait(t)
 else if(z<5.16)panel(0,0)
 c.translate(416,171);c.scale(1/5.55,1/5.55);c.translate(-447,-251)
 transparent(s(3.76,5.13,z),()=>{
  c.fillStyle=gradient(-90,-30,880,490,[[0,'#dc8247'],[.54,'#e59457'],[.87,'#d78042'],[1,'#9c4a30']]);c.fillRect(-340,-360,1650,1270)
  shape('M753 -170L824 68L810 176L760 262L835 366L772 621L1100 750V-158Z','#854128')
  shape('M195 184L384 214L403 259L394 316L271 235ZM490 200L603 160L506 295L479 248Z','#a1562d')
  shape('M3 217Q26 142 89 106Q243 139 367 154L386 226Q254 211 98 175Q53 185 3 217M490 211L492 140Q623 88 754 16Q829 53 865 118Q815 98 759 89Q645 154 490 211','#100c13')
  shape('M381 220Q396 178 396 140Q409 173 385 222L406 260L369 413L397 260Z M491 213Q449 170 457 129Q466 173 491 198L471 132Z','#251016')
  shape('M378 386L347 548L331 615L342 550Z','#9c502a')
  for(let j=0;j<7;j++)ln('M'+(761+j*6)+' '+(33+j*4)+'l26 18','#3a2224',1.45)
 })
 // Replace the eye openings with independent animated lids and irises.
 shape('M39 261Q165 210 289 231L365 306L136 348ZM531 285L581 191Q712 146 850 172L773 277Z','#df8c4f')
 for(let i=0;i<2;i++)celEye(i,t,f,dx,dy,0,aperture)
 if(!recur){
  for(let row of [-1,1]){
   const v=s(1.84+.10*row,2.86+.10*row,t)*(1-s(3.75+.07*row,4.54+.07*row,t))
   if(v<.001)continue
   for(let i=0;i<2;i++){
    let [cx,cy]=centers[i],rise=row*v*(row===1?133:139),col=row<0?'#0564ff':'#ff2874'
    c.save();c.translate(cx+rise*.098,cy+rise);c.scale(.93,.77);c.translate(-cx,-cy)
    halo(cx,cy+11,214,col,.82*v)
    transparent(v*.91,()=>celEye(i,t,0,dx+row*4,dy*.64,row))
    transparent(v*.86,()=>{glint(cx-17+dx,cy-10,14+4*cos(t*6+i),t*.71)})
    c.restore()
   }
  }
  glint(650+dx,209+dy,28*bump(3.23,3.86,4.77,t),.17*t)
 }
 c.restore()
 if(!recur&&t<2.2)transparent(1-s(1,2.2,t),()=>{air(t);halo(735,35,352,'#ffcc74',.29)})
}

function opening(t){
 if(t<5.91)face(t)
 if(t>5.72)transparent(s(5.72,5.9,t),()=>outside(t))
}

// The collar of the tunnel follows the old portrait's sixteen blue/violet/pink rims.
// Project an off-axis path down the iris. The exit shares the transform of the phone glass.
function irisTunnel(t){
 const d=t-5,travel=s(5.02,7.16,t),exit=s(6.08,7.03,t)
 const cx=418+28*sin(d*4.9)*(1-exit),cy=235+17*Math.cos(d*4.9)*(1-exit)
 const hole=3+14*s(5.35,6.31,t)+531*exit**3
 c.save()
 const bg=c.createRadialGradient(cx,cy,4,418,235,541)
 bg.addColorStop(0,'#05051a');bg.addColorStop(.23,'#130d33');bg.addColorStop(.69,'#0d1440');bg.addColorStop(1,'#13042b')
 fill(0,0,W,H,bg)
 function ringPlane(j){
  const phase=j*.41-3.9*travel
  const radius=hole+13.8*Math.pow(1.247,j+9.2*travel)
  const r=radius-hole
  return [cx+sin(phase)*r*.108,cy+cos(phase)*r*.10,radius]
 }
 for(let j=18;j>=-12;j--){
  const [x,y,r]=ringPlane(j)
  if(r>789||r-hole<1)continue
  const a=s(1,24,r-hole),hue=254+57*sin(.43*j+travel*5)
  const opacity=.66+.29*sin(.86*j-3*travel)
  const phi=.6*j+travel*6
  const g=c.createLinearGradient(x-r*cos(phi),y-r*sin(phi),x+r*cos(phi),y+r*sin(phi))
  g.addColorStop(0,'hsl('+hue+' 71% 29%)')
  g.addColorStop(.43,'#080821');g.addColorStop(.74,'#190b40');g.addColorStop(1,'hsl('+(hue+33)+' 68% 29%)')
  transparent(a,()=>{
   circle(x,y,r,g)
   ring(x,y,r,opacity,max(.74,.009*r),'hsl('+hue+' 97% 66%)')
   c.beginPath();c.arc(x,y,r,phi+.13,phi+1.28);c.lineWidth=max(.8,r*.011)
   c.strokeStyle=j%2?'#ffb3e3':'#8bfaff';c.stroke()
   const b=phi+1.35
   halo(x+cos(b)*r,y+sin(b)*r,r*.12,'#ff94e2',.63)
   if(j%3===0)star(x+cos(b)*r,y+sin(b)*r,r*.026)
  })
 }
 for(let j=0;j<144;j++){
  const u=(j*.61803+travel*1.91)%1,r=hole+11*pow(49,u)
  const a=j*1.76391+u*.39+.53*travel
  const dx=cos(a),dy=sin(a)
  transparent(.73*sin(PI*u),()=>{
   ln('M'+(cx+dx*r)+' '+(cy+dy*r)+'l'+(dx*(r-hole)*.071)+' '+(dy*(r-hole)*.071),j%3?'#b9ddff':'#ffaeed',.3+u*1.33)
  })
 }
 halo(cx,cy,57+hole*.45,'#8a8aff',.41)
 if(t>6.1){
  // The portrait inside the opening is already being rendered on the BlackBerry.
  c.save()
  c.beginPath();c.arc(cx,cy,hole,0,TAU);c.clip()
  c.translate(cx,cy)
  const z=max(.115,min(1,(hole+25)/243))
  c.scale(z,z);c.translate(-418,-235)
  transparent(s(6.1,6.45,t),()=>handset(t))
  c.restore()
  ring(cx,cy,hole,.8,1.8,'#acdfff')
 }else glint(cx,cy,9+4*sin(t*7),.7*t)
 c.restore()
}
let diving=false
function firstPerson(t){
 if(t<=5){opening(t);return}
 if(t<5.78){
  diving=true
  try{face(t)}finally{diving=false}
 }else if(t<7.04)irisTunnel(t)
 else outside(t)
}

// A fictional example on the customer's laptop. Keep the same wallpaper through the return.
const taps=[39.45,41.72,43.42]
function storage(t){
 const healed=s(43.42,44.38,t)
 const state=t<taps[0]?0:t<taps[1]?1:t<taps[2]?2:3
 const accent=['#cf4629','#096fc7','#be4028','#00846e'][state]
 const label=['Storage almost full','Downloads','Trash','Space recovered'][state]
 const action=['Review Downloads','Move to Trash','Empty Trash',''][state]
 const free=2+Math.round(18*healed)
 c.drawImage(files[14],0,0,W,H)
 const pop=Math.max(...taps.map(time=>bump(time-.09,time,time+.13,t)))
 c.save()
 const dark='#13213b'
 shape(box(69,38,698,406,30),'#16123e55')
 shape(box(69,29,698,406,30),'#fffaf2')
 for(let i=0;i<3;i++)circle(104+i*26,58,7,['#fd7363','#f8c34e','#4abb78'][i])
 c.textAlign='center'
 words(label,418,139,state===0?61:64,'Body',dark,-2,825,646)
 if(state===0||state===3){
  words(free+' GB free',418,231,72,'Body',accent,-3,820,620)
  shape(box(139,266,558,33,16),'#dce4e7')
  shape(box(139,266,558*(128-free)/128,33,16),accent)
  if(state===3){
   circle(269,363,27,accent)
   ln('M257 363l9 9 16 -19','#ffffff',5)
   words('18 GB cleared',449,378,43,'Body',dark,-1,750)
  }
 }else{
  shape(box(113,167,610,125,22),'#eef3f6')
  if(state===1){
   shape('M142 202H172L183 212H215V258H142Z','#4fbaff')
   shape('M142 216H217L213 259H139Z','#148bd6')
  }else{
   shape('M157 209H207L202 261H162Z','#8897aa')
   ln('M151 204H212M174 197H191','#556376',7)
   ln('M173 220V249M189 220V249','#fcfeff',4)
  }
  c.textAlign='left'
  words('Old installer',239,225,41,'Body',dark,-1.2,800)
  words(state===1?'No longer needed':'Only item in Trash',239,264,28,'Body','#465671',-.5,700)
  c.textAlign='right'
  words('18 GB',688,243,42,'Body','#13213b',-.65,800)
  c.textAlign='center'
 }
 if(state<3){
  shape(box(151+4*pop,326+3*pop,534-8*pop,83-6*pop,21),state===2?accent:'#165bb2')
  words(action,418,381,39,'Body','#ffffff',-.65,800,488)
  const reach=s(38.22,39.28,t)
  const q=state===0?reach:state===1?s(40.18,41.64,t):s(42.31,43.33,t)
  const startX=state===0?682:state===1?336:590
  const startY=state===0?275:251
  cursor(lerp(startX,623,q),lerp(startY,373,q)-26*sin(q*PI),1.04-.18*pop)
 }
 for(const at of taps){
  const u=s(at,at+.34,t)
  if(u>0&&u<1)ring(623,373,50*u,1-u,4,'#69c5fc')
 }
 c.restore()
}
function teachLine(t){
 const opacity=s(37.49,37.93,t)*(1-s(39.86,40.18,t))
 transparent(opacity,()=>{
  const x=340,y=139+9*(1-opacity)
  c.translate(x,y)
  shape(box(0,0,209,42,16),'#fff8e8',ink,2)
  shape('M202 14L229 25L202 30','#fff8e8',ink,2)
  ln('M205 17V28','#fff8e8',9)
  c.textAlign='center'
  words('Let’s check Downloads.',104,27,16,'Body',ink,-.46,785,188)
 })
}

// 52 seconds. All sample times are absolute and reversible. The artwork uses 1182 x 665 cels.
const marks=[3.2,8,13.36,17.56,19.78,23.2,32.66,38.57,46.97]
const chapter=t=>max(0,[0,5.73,12.12,15.3,18.95,21.47,28.8,35.45,45.55].findLastIndex(a=>t>=a))
const U=1182,V=665
function plate(id,k,x=0,y=0,w=W,h=H){
 const a=files[id],sy=a.naturalHeight*.5
 c.drawImage(a,0,k*sy+1,a.naturalWidth,sy-2,x,y,w,h)
}
const base=(n,k=0)=>plate(n,k,0,0,U,V)
function cel(fn){c.save();c.scale(W/U,H/V);fn();c.restore()}
function mask(d,fn){c.save();c.clip(typeof d==='string'?new Path2D(d):d);fn();c.restore()}
function box(x,y,w,h,r=0){let p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function fill(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function hinge(x,y,angle,fn,tx=0,ty=0){
 c.save();c.translate(x+tx,y+ty);c.rotate(angle);c.translate(-x,-y);fn();c.restore()
}
function sweep(u,fn){
 if(u<=0)return
 if(u>=1){fn();return}
 const x=u*(W+220)
 mask('M0 0H'+x+'L'+(x-218)+' 470H0Z',fn)
 ln('M'+x+' 0l-218 470','#ffe8bd',5)
}
function star(x,y,r){
 c.save();c.translate(x,y)
 for(let i=0;i<4;i++){shape('M0 0L0 '+(-r)+'Q.8 -1 '+r+' 0Z','#fff2c2');c.rotate(PI/2)}
 c.restore()
}
// Move the camera in log scale, keeping the image on the glass registered with the next shot.
// At both ends the same draw function fills the screen, with no duplicate still or crossfade.
function glass(rect,p,room,feed,r=5,after=null,drift=0,wide=false){
 if(p>=.99999){feed();return}
 let [x,y,w,h]=rect,xc=x+w*.5,yc=y+h*.5
 const ratio=max(w/U,h/V),z=Math.pow(1.08*max(U/w,V/h),p)*(1+drift*(1-p))
 const dx=lerp(591,xc,p),dy=lerp(332.5,yc,rect[0]===400?1-(1-p)**2:p)
 cel(()=>{
  c.translate(591,332.5);c.scale(z,z);c.translate(-dx,-dy)
  room()
  mask(typeof r==='string'?r:box(x,y,w,h,r),()=>{
   const scale=lerp(ratio,1/z,p**4)
   const sy=wide?lerp(h/V,scale,s(.08,.64,p)):scale
   c.translate(xc,yc);c.scale(scale*U/W,sy*V/H);c.translate(-418,-235)
   feed()
  })
  if(after)after()
 })
}
function wisp(x,y,t,size,opacity){
 transparent(opacity,()=>{
  c.translate(x,y);c.scale(size,size)
  for(let j=0;j<3;j++){
   let prev=[0,0]
   for(let k=1;k<22;k++){
    const u=k/21,a=t*3.55-u*8+j*.45
    const next=[12*u+u*21*sin(a),-103*u]
    ln('M'+prev.join(' ')+'L'+next.join(' '),'rgba(255,237,228,'+(.43*(1-u)**1.5)+')',1+6*u)
    prev=next
   }
  }
 })
}
function macBench(t){
 base(9)
 // Distant windows glitter against the indigo water, independent of the work light.
 mask('M46 145V0H572L611 117L664 224L560 265H483L467 158L437 146Z',()=>{
  fill(40,0,630,278,gradient(0,10,0,265,[[0,'#34276929'],[1,'#00aed530']]))
  for(let j=0;j<33;j++){
   const u=sin(t*2+j*4.7)**2
   ellipse(552+68*sin(j*1.21),174+j%11*7,6*u,1,'#ffebbcaa')
  }
 })
 const turn=sin((t-29.23)*7.6)*s(29.4,29.97,t)*(1-s(32.3,33.29,t))
 const withdraw=s(32.84,33.66,t)
 // Window sill, cuff and the hand supporting the case are separate from the turning wrist.
 shape('M467 339L496 339L498 350L467 350Z',gradient(468,341,496,341,[[0,'#645573'],[1,'#3b324e']]))
 shape('M497 333L538 322L547 307L600 292L626 323L652 390L709 439L667 499L615 447L572 423L535 356L499 351Z','#16152a')
 mask('M521 335L546 305L576 287L635 294L629 340L568 351Z',()=>{
  fill(511,277,130,70,gradient(0,290,0,336,[[0,'#1e3551'],[1,'#122133']]))
  fill(516,298,124,3,'#233954');fill(518,302,123,3,'#172538')
  shape('M519 345L533 323L543 320L544 328Q584 320 610 337Q625 331 633 341L643 359H513Z','#201c3b','#692d45',3)
 })
 shape('M490 347L538 342L594 399L650 471L586 456L549 409L524 382Z','#12142d')
 ln('M513 366L535 389L547 403','#302449',3)
 hinge(460,344,turn*.056+withdraw*.071,()=>{
  mask('M460 341L508 339L513 331L533 328Q554 304 568 302Q578 298 607 315Q621 319 631 342L659 395L709 439L668 503L616 445Q582 432 579 418L562 405Q542 388 539 357L532 352L509 355L508 348L460 348Z',()=>base(9))
  ln('M511 '+(340+4*turn)+'h25','#5bbbfb',2.6)
  ln('M461 344H509','#a3adca',3)
 },23*withdraw,5*withdraw)
 halo(460,344,41,'#ffe79b',.42*bump(32.1,32.45,32.91,t))
 star(461,344,12*bump(32.14,32.45,32.8,t))
 const b=blink(t,30.73)+blink(t,33.35)
 lid(745,192,33,14,-.57,b)
 lid(696,214,18,9,.32,b)
 halo(180,107,204,'#ffae59',.23+.045*sin(t*6))
 dust(t,297,281,22)
}
function pixelMac(t){
 fill(0,0,W,H,'#161226')
 let y=s(30.44,31.04,t),x=s(30.19,30.55,t)
 if(x===0)return
 c.save();c.translate(418,235);c.scale(x,max(.008,y));c.translate(-418,-235)
 fill(0,-5,W,H+10,y<.99?'#fffbe7':'#d6e8d9')
 const col='#1a2632'
 shape(box(333,100,170,195,8),'#eaf5e2',col,9)
 shape(box(358,126,120,98,6),'#d6e8de',col,8)
 fill(434,251,48,7,col);fill(349,260,9,9,col)
 fill(345,298,146,10,col)
 fill(392,150,8,20,col);fill(437,150+15*blink(t,31.96),8,20-15*blink(t,31.96),col)
 fill(411,167,7,13,col);fill(404,179,14,6,col)
 for(let i=0;i<9;i++)fill(386+i*7,188+min(2,min(i,8-i))*6,7,7,col)
 words('hello.',355,364,42,'Mono',col,1,400)
 for(let i=0;i<478;i+=4)fill(0,i,836,1,'#04213633')
 c.restore()
}
function cursor(x,y,k=1){
 c.save();c.translate(x,y);c.scale(k,k)
 shape('M0 0L0 45L11 35L22 55L31 50L20 31L36 30Z','#201435','#fffdf3',3);c.restore()
}
function mac(t){
 const p=1-s(28.2,30.54,t)+s(34.03,36.22,t)
 glass([202,216,213,176],p,()=>macBench(t),()=>{
  if(t<30.18){
   bead(t)
   transparent(s(29.28,30.18,t),()=>fill(0,0,W,H,'#161226'))
  }else if(t<35.52)pixelMac(t)
  sweep(s(34.86,35.52,t),()=>storage(t))
 },'M209 226Q214 211 402 220Q424 220 412 381Q411 396 214 389Q192 386 209 226Z',null,.016)
}
function lesson(t){
 base(9,1)
 mask('M517 0H816L793 28L773 64L768 105L785 164L806 211L817 263L758 275L611 299L600 225L590 187L573 165L532 143L528 110L521 64Z',()=>{
   fill(506,0,324,310,gradient(0,0,0,300,[[0,'#f8ffef24'],[1,'#ffffd04a']]))
   birds(t-37,634,50,.37)
 })
 let pt=clock(t),talk=s(37.3,37.87,t)*(1-s(40.12,40.56,t))
 const b=blink(t,38.22)+blink(t,41.21)
 lid(852,207,25,12,.23,b)
 lid(911,189,32,14,-.41,b)
 lid(290,248,27,9,.2,blink(t,37.8)+blink(t,40.34))
 lid(338,258,22,10,.23,blink(t,37.8)+blink(t,40.34))
 lid(433,130,27,9,-.25,blink(t,39.08))
 lid(491,115,22,9,-.28,blink(t,39.08))
 // Alternate mouth drawings on twos as he explains, then hold a closed smile.
 const y=3+talk*(8+7*sin(pt*14))
 c.save();c.translate(909,250);c.rotate(-.32)
 shape('M-33 -7L33 -7L26 12L-24 15Z','#e28b54')
 shape('M-29 -5Q1 1 30 -5Q4 '+y*1.5+' -29 -5Z','#6f3034','#210f22',2.5)
 if(y>6)shape('M-23 -3Q0 0 25 -4Q0 6 -23 -3Z','#fff7ec')
 c.restore()
 dust(t,681,337,18)
}
function point(t){
 // Index finger follows the cursor. Cuff is its pivot.
 // Clean background behind the pointing hand, with a continuous shirt sleeve.
 shape('M741 422L796 397L842 388L946 441L960 505L894 476L819 486L781 451L790 427L746 445Z','#151430')
 shape('M745 389L789 387Q761 436 758 481L746 532Z',gradient(748,384,758,506,[[0,'#adc7c8'],[1,'#f0dcb5']]))
 fill(735,412,7,40,'#0c0d1e');fill(742,410,2,46,'#fed9ce')
 shape('M748 534Q765 476 817 465L917 461L935 529L748 580Z','#171539')
 ln('M764 496Q797 457 827 468','#392044',3)
 const u=bump(37.15,38.8,40.79,t)
 hinge(944,491,.13*u+.015*sin(t*6),()=>{
  shape('M951 510L903 478Q877 481 855 477Q845 490 824 481L795 454Q787 445 799 429L806 421L744 441Q731 445 729 435Q727 426 743 421L811 399Q836 389 861 400L946 439L960 446Z','#df8440','#1a0d21',3.3)
  shape('M732 433Q817 394 839 398L911 425L848 406L796 411Z','#ffa966')
  shape('M796 445L822 471L849 472L862 465Q876 476 904 469L953 496L951 509L902 478Q879 481 855 477Q845 491 820 479Z','#984622')
  ln('M804 421L826 416M826 416L798 452M841 431L813 467M854 449L831 478M858 475Q882 485 906 473','#652414',2.4)
  shape('M735 428Q750 421 752 428L753 435Q735 444 735 428','#f6b17b','#733223',1.3)
 },-u*26,-3*u)
 shape('M930 507Q941 484 942 439L958 442L972 450L961 496L942 521Z','#211c4c','#121030',3)
 const press=max(...taps.map(at=>bump(at-.13,at,at+.18,t)))
 if(press>.01){
  hinge(288,561,.022*press,()=>mask('M254 540L363 522L409 555L421 599L343 604L274 589Z',()=>base(9,1)))
 }
}
function teach(t){
 const p=1-s(36.37,38.08,t)+.79*s(39.96,41.49,t)+.21*s(44.98,45.55,t)
 glass([400,346,335,211],p,()=>lesson(t),()=>storage(t),3,()=>point(t),.035*s(37.95,41.72,t))
 teachLine(t)
}
function reel(t,kind,show){
 if(t<12.12)firstPerson(t)
 else if(t<20.39)drive(t)
 else if(t<28.2)tailgate(t)
 else if(t<36.22)mac(t)
 else if(t<45.55)teach(t)
 else returnHome(t)
 if(!show)return
 for(const [i,a,b] of [[1,11.87,14.5],[2,15.84,18.47],[3,30.09,34.47],[4,37.66,39.98]]){
  if(t>a&&t<b){
   const on=s(a,a+.42,t)
   caption(arrays.work[i],kind,on*(1-s(b-.44,b,t)),(1-on)**2)
  }
 }
}


// Simulated road survey. One distance sample drives route, wheel travel, tracks and cameras.
function roadSample(d){
 return .13+.075*sin(42*d)+.055*sin(119*d)+.54*bump(.05,.17,.26,d)+.86*bump(.44,.61,.74,d)+.46*bump(.78,.83,.89,d)
}
function surveyTruck(x,y,k,yaw,t,d){
 const r=roadSample(d),pitch=.24*(roadSample(d+.018)-roadSample(d-.018))+.032*r*sin(t*21)
 const roll=.116*r*sin(t*13.6)+.07*r,heave=r*6*sin(t*18)
 const a=cos(yaw),b=sin(yaw),e=.39
 const proj=([l,h,w])=>{
  const u=l*a-w*b,v=l*b+w*a
  return [x+k*u,y+k*(e*v-.93*(h+pitch*l+roll*w+heave))]
 }
 const trace=(pts,col='#90f0d8',lw=.93)=>{
  const path=new Path2D()
  pts.forEach((q,i)=>i?path.lineTo(...proj(q)):path.moveTo(...proj(q)))
  ln(path,col,lw)
 }
 const side=[[-57,6],[-55,27],[-12,27],[-6,43],[20,43],[34,27],[55,25],[58,19],[58,7],[47,7],[44,15],[39,18],[31,18],[26,15],[23,6],[-22,6],[-26,15],[-30,18],[-39,18],[-44,14],[-47,6],[-57,6]]
 for(let w of [-21,21]){
  trace(side.map(q=>[...q,w]))
  for(let ix of [0,1,2,3,4,5,6,8,14,19]){
   if(w>0)continue
   trace([[...side[ix],w],[...side[ix],-w]],'#7bd5c5')
  }
  trace([[-55,23,w],[55,23,w]],'#c1fff6')
  trace([[-11,7,w],[-11,27,w],[34,27,w],[34,19,w]])
  trace([[9,7,w],[9,43,w]])
  trace([[-50,8,w],[-50,26,w]])
  for(let l of [-35,35]){
   for(let radius of [10,6]){
    let q=[]
    for(let i=0;i<=18;i++)q.push([l+radius*cos(i*PI/9),5+radius*sin(i*PI/9),w])
    trace(q,'#c0fff2')
   }
   trace([[l-6*cos(t*14),5-6*sin(t*14),w],[l+6*cos(t*14),5+6*sin(t*14),w]],'#c0fff2')
  }
 }
 for(let w of [-21,21]){
  for(let l of [-35,35]){
   const w2=w*.68
   trace([[l,-5,w],[l,-5,w2],[l,14,w2],[l,14,w]],'#92bece')
   trace([[l-10,5,w],[l-10,5,w2],[l+10,5,w2],[l+10,5,w]],'#86acb7')
  }
  trace([[-56,13,w],[-56,22,w],[-56,22,w*.75],[-56,13,w*.75],[-56,13,w]],'#ff927d',1.4)
 }
 trace([[-58,6,-22],[-58,6,22],[-58,10,22],[-58,10,-22],[-58,6,-22]])
 trace([[-56,12,-21],[-56,12,21]])
 trace([[-56,23,-21],[-56,23,21]])
 trace([[11,43,-16],[11,49,-16],[11,49,16],[11,43,16]],'#ffdf91',1.4)
}
function routePanel(x,y,w,h,d,t){
 c.save();c.translate(x,y);c.clip(box(0,0,w,h))
 fill(0,0,w,h,'#315149')
 const line=i=>[i*w,h*(.62+.11*sin(7*i-.3)-.26*i+.026*cos(14*i))]
 // Survey map, shoreline and contour lines.
 for(let i=0;i<840;i++){
  let u=i*.618%1,v=(sin(118.5*i)+1)*.5
  ellipse(u*w,v*h,5+i%8,3+i%5,['#72a58242','#3054416b','#182c385e','#78987644'][i%4],sin(i))
 }
 for(let j=-7;j<7;j++){
  let p=new Path2D()
  for(let i=-2;i<=104;i++){
    let [u,v]=line(i/100)
    let Y=v+14*j+sin(i*.15+j*.76)*j*2+cos(i*.44)*2+18
    if(i===-2)p.moveTo(u,Y);else p.lineTo(u,Y)
  }
  if(j===2){p.lineTo(w+20,h+10);p.lineTo(-20,h+10);shape(p,'#25546a','#81afa4',2)}
  else ln(p,'#c8e1ca28',.85)
 }
 for(let i=0;i<88;i++){
  const [a,b]=line(i/88),[u,v]=line((i+1)/88)
  ln('M'+a+' '+b+'L'+u+' '+v,'#182933',17)
 }
 for(let i=0;i<88;i++){
  const [a,b]=line(i/88),[u,v]=line((i+1)/88),r=roadSample(i/88)
  ln('M'+a+' '+b+'L'+u+' '+v,r>.78?'#ff725e':r>.52?'#ffab48':r>.26?'#f6dd65':'#77d6a0',10)
 }
 const [u,v]=line(d)
 circle(u,v,13+(t*14)%8,null,'#ffffff8c',1.6)
 circle(u,v,8,'#fff','#102533',2.4);circle(u,v,3.4,'#3068b4')
 shape('M'+(w-26)+' 13l-6 18 6 -4 6 4Z','#fbfff4')
 c.restore()
}
function roadFlow(t){
 c.save()
 c.textAlign='left';c.textBaseline='alphabetic'
 const d=.07+.128*(t-15.56),r=roadSample(d),mint='#91f3e3',silver='#a4bcd0'
 const tag=(str,x,y,color=silver,size=12)=>words(str,x,y,size,'Mono',color,.34)
 fill(0,0,W,H,'#0a1322')
 fill(0,0,W,38,'#1b2b40')
 words('BackRoadIntel',15,26,18,'Body','#f2f8fe',0,800)
 tag('ROAD SURVEY',180,25)
 circle(701,19,4,r>.5?'#ffb266':mint)
 tag((48+Math.floor(4*sin(t)))+' km/h',715,24,'white',14)
 fill(10,47,402,216,'#152b40')
 mask(box(10,47,402,216),()=>{
   c.translate(10,47);c.scale(402/303,216/168);c.translate(-395,-176)
   highway(t)
 })
 routePanel(422,47,404,216,d,t)
 for(const [x,name] of [[20,'01   FRONT CAM'],[432,'02   SURFACE MAP']]){
  fill(x,56,146,25,'#101d31e3');tag(name,x+9,73,'#eef8ff')
 }
 fill(10,272,467,188,'#19293e');fill(486,272,340,188,'#152437')
 tag('03   SENSOR TRACKS',22,295,'#f1f5ff')
 tag(r>.5?'ROUGH ROAD':r>.265?'UNEVEN':'SMOOTH',370,295,r>.5?'#ffb56c':mint,14)
 const x0=94,dx=368
 for(let i=0;i<12;i++)fill(x0+i*dx/11,308,1,140,'#455367')
 const rows=['Surface','Left','Right','Pitch','Roll']
 rows.forEach((n,j)=>{
   let y=322+28*j
   tag(n,21,y+4,silver,11)
   fill(x0,y-10,dx,21,'#101e30')
   let p=new Path2D()
   for(let i=0;i<136;i++){
    const f=i/136,v=roadSample(f+.006*j),x=x0+dx*f
    if(!j)fill(x,y-9,2.4,18,v>.78?'#ff715d':v>.52?'#efa04c':v>.26?'#f5dc72':'#69cba4')
    else{
     const h=v*(5.6*sin(206*f+1.3*j)+4.25*sin(384*f+j)+1.3*sin(f*99))
     p.lineTo(x,y+h)
    }
   }
   if(j)ln(p,['',mint,'#71bcff','#ffb680','#c3a3f0'][j],1.45)
 })
 const x=x0+dx*d
 fill(x-1,305,2,141,'#fff')
 shape('M'+x+' 317l-6 -11h12Z','#fff')
 tag('04   VEHICLE MOTION',500,295,'#f1f5ff')
 mask(box(486,305,340,155),()=>{
   for(let i=-12;i<=12;i++){
    ln('M'+(652+i*19)+' 306l'+(i*23)+' 164','#284456',.9)
    fill(485,309+(i+12)*12,343,1,'#284456')
   }
   surveyTruck(578,392,1.28,.7+.37*sin(t*1.45),t,d)
   surveyTruck(750,392,1.24,PI/2+.18,t,d)
 })
 tag('PERSPECTIVE',532,448);tag('REAR',734,448)
 c.restore()
}

const still=id=>c.drawImage(files[id],0,0,U,V)
const chassis="M54 494L70 490L68 473L65 469V404L68 401L68 391L77 367Q92 362 124 359L363 359L371 301Q367 280 377 277L403 273Q564 267 680 274Q706 275 730 290L832 359L863 361L863 330L867 364Q1029 370 1051 385L1075 403L1075 424L1081 426L1080 459L1077 476L1087 485V492L1096 503L1095 532L1087 543L1066 555V572L1025 577V569L1010 567L851 568L814 570H385L366 567L342 568H149Q124 577 128 555L60 543L53 512Z"
const equipment="M384 278L387 264L364 264V253H383V236H393V190L358 180V171Q382 154 434 170V180L400 190V236H416V246L503 246V242H514V237L502 234V194Q522 187 549 194V234L534 237V243L547 245L548 254H644V245H655V231L634 227L633 215L629 214V203L637 200L716 204L705 219L702 232L665 232V245L672 246V253H686V264H672V277H645V265H537V274H514V265H410V278Z"
function truck(t){
 const m=t-9,x=-18+12*sin(.94*m)+36*s(12,15.9,t)
 const jolt=bump(13.15,13.3,13.61,t)
 const y=1.25*sin(14*m)+.7*cos(8*m)-4*jolt
 cel(()=>{
  // The far shore, the shrubs, and the asphalt move at different rates.
  c.drawImage(files[12],-8-8*m,0,1264,V)
  const tile=(top,pace)=>{
   const v=(pace*m+U*16)%(2*U)
   mask(box(0,top,U,V-top),()=>{
    for(let j=0;j<3;j++){
     c.save();c.translate(j*U-v,0)
     if(j%2){c.translate(U,0);c.scale(-1,1)}
     c.drawImage(files[12],-.5,0,U+1,V);c.restore()
    }
   })
  }
  tile(331,318);tile(478,694);tile(541,1020)
  function nearby(){for(let i=0;i<4;i++){
   let xpos=(i*666+16377-m*470)%2664-200,high=239+88*cos(i*4)
   c.drawImage(files[13],xpos,501-high,high*.45,high)
  }
  }
  nearby()
  birds(m,108,115,.85)
  for(let j=0;j<7;j++){
    const px=((j*235+15792-m*781)%1645)-95
    fill(px,464,9,74,'#555858');fill(px,464,6,34,'#f7f6e7');fill(px,472,6,11,'#ffa649')
  }
  for(let j=0;j<3;j++)fill((j*702+21500-m*1090)%2106-488,649,387,8,'#ffdd71')
  for(let j=0;j<36;j++){
   const px=(j*273+18922-1020*m)%1482-178
   fill(px,552+107*sin(j*1.4)**2,36+42*sin(j)**2,1.1,'#343c492b')
  }
  c.translate(x,0)
  ellipse(575,613,520,17,'#152636c2')
  for(const xc of [265,932])ellipse(xc,627,84,6,'#172332bb')
  hinge(591,540,.0019*sin(9*m)+.005*jolt,()=>{
    mask(chassis,()=>still(7))
    mask('M608 302L628 300L615 316L613 330L625 344L628 349L610 355ZM665 315L689 309L741 345L732 350L724 349L703 362L683 365L657 353L657 346L665 340L669 335Z',()=>{
      c.drawImage(files[12],-8-8*m-x,-y,1264,V);c.translate(-x,-y);nearby()
    })
    mask(equipment,()=>still(7))
    ln('M597 249Q608 218 638 221M630 247Q613 223 636 222','#172336',4)
    ln('M599 245Q608 221 636 221','#556676',1)
    mask('M424 298Q424 290 442 290H557V374H437L418 365Z',()=>{
      fill(415,286,145,92,gradient(415,296,563,366,[[0,'#30596a'],[1,'#498291']]))
      c.save()
      c.translate(416-(m*129+1200)%186,280)
      for(let i=0;i<3;i++){
        let a=files[12]
        c.drawImage(a,0,a.naturalHeight*.496,a.naturalWidth*.158,a.naturalHeight*.21,186*i,0,187,136)
      }
      c.restore()
      fill(413,286,150,94,'#0c3043a8')
    })
    // Skylight travels across tinted glass, stopping at the door pillars.
    mask('M423 298Q424 289 442 289H557V375H434L417 365ZM605 302H670L705 315L746 347V384L694 386L647 375H609Z',()=>{
     const sx=(m*277+2742)%930-95
     shape('M'+sx+' 278l-72 114h55l72 -114Z','#c0ffff24')
     shape('M'+(sx+66)+' 278l-72 114h9l72 -114Z','#c0ffff1f')
    })
    mask(box(504,205,44,17),()=>{let u=(t*105)%54;fill(498+u,205,5,17,'#acfffb');fill(493+u,205,4,17,'#55e2f8aa')})
    halo(697,218,12,'#58dfff',.42+.38*sin(7*t))
    lid(658,329,8,5,.17,blink(t,13.08))
    },0,y)
  for(let xc of [265,932]){
     circle(xc,550,81,'#202429')
     mask(box(xc-80,470,160,160,80),()=>hinge(xc,550,m*12.75,()=>still(7)))
     ellipse(xc,550,49,50,'#14233226')
    }
 })
}
// Same camera and road defect in the windshield and survey video.
function highway(t){
 const d=.07+.128*(t-15.56),rough=roadSample(d)
 c.save()
 c.translate(582,254);c.scale(1.028,1.028);c.translate(-582+1.9*sin(3*t),-254+rough*2.4*sin(t*18))
 still(10)
 mask('M245 354L581 253L798 357Z',()=>{
   for(let i=0;i<70;i++){
    const u=((t*.87+i*.293)%1)**3,dx=(sin(i*12.831)*223-45)*u
    const Y=255+u*103
    ln('M'+(583+dx)+' '+Y+'l'+(dx*.19)+' '+(19*u),i%3?'#36485648':'#fffde950',.5+1.3*u)
   }
   for(let i=0;i<4;i++){
    let z=((t*.72+i*.25)%1)**3
    c.save();c.translate(583-30*z,255+105*z);c.scale(z,z)
    shape('M-186 0l70 -2 42 2 21 -3 25 1 71 6 44 -1 -54 5 -80 -2 -54 -4 -41 3Z','#26476744')
    c.restore()
   }
   const z=1.45*s(18.94,20.63,t)
   c.save();c.translate(583+82*z,255+97*z);c.scale(z,z)
   shape('M-46 -1L-18 -6L-8 -4L17 -8L33 -2L45 2L19 8L-12 4L-29 5Z','#4e5156','#d9ccb2',1.4)
   ln('M-78 0L-47 -3L-26 1L-12 -3L26 -2L50 5L65 3','#333944',2.8)
   c.restore()
 })
 // Roadside firs from the windshield cel pass the passenger window in perspective.
 for(let j=0;j<5;j++){
   const u=((t*.37+j*.2)%1),z=.024+u**4*2.82
   const k=z*(1.03+.32*sin(j*4))
   c.save()
   c.translate(583+307*z,254+105*z)
   c.scale((j%2?-1:1)*k,k)
   c.drawImage(files[13],-56,-202,112,205)
   c.restore()
 }
 for(let j=0;j<12;j++){
   let z=((t*.8+Math.floor(j/2)/6)%1)**3
   let x=583+(j%2?247:-405)*z,y=255+z*102
   fill(x,y-44*z,8*z,44*z,'#46443a');fill(x,y-44*z,5*z,17*z,'#fff5d9')
 }
 c.restore()
}
function cabin(t){
 still(10)
 const windowPane='M290 59L562 48L594 80L616 83Q597 147 630 146L836 146Q863 143 846 81L876 76L901 46L1182 52V354L1127 354V323Q1127 309 1110 309H713Q701 309 701 321V357L461 360Q392 332 309 370Q290 352 238 369L221 351L235 306L241 280L261 270L244 234L257 208Z'
 mask(windowPane,()=>{highway(t);birds(t-15,866,90,.58)})
 mask('M622 93Q624 84 639 84L825 84Q847 84 841 124L834 136L624 136Z',()=>{
   for(let i=0;i<6;i++){
    let u=1-(t*.98+i/6)%1
    fill(729-u*72,122+u*16,u*3,u*7,'#344534')
    fill(730+u*65,122+u*16,u*3,u*7,'#465038')
   }
 })
 const steer=.019*sin(3*t)+.012*sin(1.34*t)
 hinge(384,535,steer,()=>mask('M212 415L229 378L245 374Q289 350 305 373Q417 312 521 409Q572 385 578 471L577 525L506 523L489 475L470 434L477 422Q405 351 313 409Q323 430 267 458L215 438Z',()=>still(10)))
 // Cast shadows pass over the driver and console after crossing the asphalt.
 const shade=(t*780+753)%2130
 mask('M0 341H198L222 386L309 368Q407 325 469 362L700 356V495H1125V358H1182V665H0Z',()=>{
   shape('M'+shade+' 315l-470 410h-241l475 -410Z','#16213b38')
 })
 lid(233,217,18,21,.51,blink(t,16.66)+blink(t,18.01))
 mask('M0 0H220L248 202L232 233L257 264L216 357L58 449H0Z',()=>{
  const u=(t*375)%860
  shape('M'+u+' 0l-364 440h148l362 -440Z','#c3e5fa10')
 })
}

function field(t){
 still(11)
 const m=t-21,tempo=clock(t)
 const raise=1-s(21.64,22.7,tempo)+.52*bump(23.4,23.84,24.34,tempo)
 const turn=.012*sin(tempo*6)+.133*raise
 // Background inside the bed, tray and wiring under the articulated hand.
 shape('M516 445L517 389L545 355L569 354L598 304L614 312L603 360L644 401L665 417L667 455L635 464L598 454L562 456Z',gradient(537,357,591,463,[[0,'#1c283a'],[1,'#2c3c52']]))
 shape('M562 447L549 480L532 483L545 442Z','#23304a')
 mask('M539 478L550 480L533 525L526 524Z',()=>{
   fill(521,475,31,57,'#1b2435')
   ln('M529 487L548 488','#3a495f',8)
   ln('M522 501L547 515','#a73332',4)
   ln('M522 510L547 520','#26584c',4)
 })
 // Pivot at the wrist so contact with the cuff is maintained throughout the lift.
 const sx=658-58*cos(turn)+128*sin(turn),sy=439-58*sin(turn)-128*cos(turn)
 const cord='M'+sx+' '+sy+'Q'+(sx+10)+' '+(sy-18)+' 629 291'
 ln(cord,'#161826',6);ln(cord,'#76655c',1)
 hinge(658,439,turn,()=>{
   mask('M530 527L540 484L547 448Q515 441 525 419L524 403L536 389L535 374L554 357L570 358L579 337L593 307L608 313L596 369Q628 397 634 405L667 421L670 454L652 463L630 463L609 453L585 449L566 454L552 485L533 528Z',()=>still(11))
 })
 mask('M577 510L579 496L610 469L648 462L682 462L671 500L587 519Z',()=>still(11))
 const active=s(22.48,22.76,t)*(1-s(23.61,23.86,t))
 wisp(531,524,t,.86,s(22.46,22.9,t))
 halo(531,524,49,'#ffb658',active*(.74+.22*sin(12*t)))
 star(531,524,active*(8+4*sin(14*t)))
 lid(755,268,24,14,-.5,blink(t,22.31)+blink(t,23.95))
 for(let j=0;j<25;j++){
  let u=sin(t*4+j*1.87)**2
  ellipse(325+76*sin(j*1.5),238+j%9*2.8,5*u,.9,'#fffedec4')
 }
 birds(m,306,62,.69)
 dust(t,326,277,11)
 // Light gliding along the safety glasses.
 mask('M727 274L782 243L785 266L757 294L741 286Z',()=>{
   let z=720+92*s(22.15,23.32,t)
   shape('M'+z+' 237l-26 64h10l26 -64Z','#dcf9ff55')
 })
}
function tailgate(t){
 const p=1-s(20.39,22.16,t)+s(23.78,25.87,t)
 glass([113,305,288,171],p,()=>field(t),()=>{
   if(t<22.66)roadFlow(t)
   sweep(s(22.04,22.66,t),()=>bead(t))
 },'M113 305L394 305L401 465L114 478Z',null,.03*s(22.1,23.8,t))
}
function drive(t){
 const p=1-s(14.31,16.16,t)+s(17.95,19.52,t)
 glass([716,322,398,161],p,()=>cabin(t),()=>{
   if(t<16.18)truck(t)
   sweep(s(15.45,16.18,t),()=>roadFlow(t))
 },3,null,.014+.002*sin(16*t),true)
}
function bead(t){
 cel(()=>{
  still(8)
  const tick=clock(t)
  const lift=1-s(24.97,26.23,t)-s(22.2,22.72,t)+s(23.51,24.24,t)+s(27.56,28.62,t)
  const hot=bump(22.59,23,23.68,t)+s(26.1,26.53,t)*(1-s(27.59,28.2,t))
  const finish=s(26.3,27.29,t)
  // A narrow, loose lead becomes a rounded silver joint.
  circle(610,371,25,'#b6c7db','#111931',2)
  circle(610,371,19,'#30425a')
  ln('M567 369L608 371','#0c1c2a',12);ln('M567 369L608 371','#a6b3bd',8)
  ln('M567 367L608 369','#f3f2f5',2)
  const sr=3+17*finish
  circle(609,371,sr,gradient(602,353,614,385,[[0,'#fbffff'],[.42,'#a9bdd5'],[.45,'#5c7793'],[1,'#324454']]),'#16283c',1.5)
  ellipse(606,365,7*finish,4*finish,'#faffff',-.4)
  // Rigid tip and barrel share a pivot. Their shadow softens as they lift.
  c.save();c.translate(611+lift*97,371-lift*79);c.rotate(-.551+.032*sin(tick*5)+.094*lift)
  const tip='M0 0L94 -19L159 -22L176 -32L423 -33L423 33L177 32L159 22L94 19Z'
  transparent(.34-.28*lift,()=>{c.translate(-16,29+25*lift);shape(tip,'#081431')})
  shape(tip,gradient(0,-27,0,30,[[0,'#8ba0b1'],[.19,'#e4f8ff'],[.38,'#f9f8f0'],[.41,'#a9b4c1'],[.65,'#7d8490'],[.68,'#404458'],[1,'#161a33']]),'#101024',3)
  ln('M94 -19V19M161 -24V23M189 -31V31','#1b2031',3)
  ln('M6 -1L91 -15','#ffe4c2',2.2)
  shape('M333 -38L347 -48H435V48H347L333 38Z','#171b2a','#081627',3)
  for(let i=349;i<428;i+=9)ln('M'+i+' -39v77','#3d435a',4)
  shape('M418 -53Q419 -67 442 -68H917V68H442Q419 67 418 53Z','#f2ab24','#1e182b',4)
  fill(427,-44,475,13,'#ffdc6c');fill(432,24,457,40,'#bd6919')
  ln('M451 -67V67','#ab5915',3)
  c.restore()
  halo(611,371,91,'#ffb43e',.67*hot)
  star(611,371,hot*(16+8*sin(t*11)))
  wisp(611,371,t,1.9,s(26.03,26.92,t)*(1-s(28.04,29.1,t)))
  for(let k=0;k<2;k++){
    const ph=(t-27.49-.16*k)/1.32
    if(ph<0||ph>1)continue
    const pt=z=>bez([611,371],[721,371],[690,222],[805,205],z)
    spark(pt,ph,.21,19)
  }
 })
}

// All phone geometry is relative to the optical centre of its display.
// The background clock continues running even when the camera changes direction.
function evening(t){
 const m=t-5,dx=3.6*sin(m*.53)+3*gaze.x,dy=1.9*cos(m*.62)+1.8*gaze.y
 c.save();c.translate(dx-16,dy-11);c.scale(1.046,1.046)
 c.drawImage(files[14],0,0,W,H)
 halo(700,216,107,'#ffbc56',.22+.04*sin(m*1.6))
 for(let j=0;j<128;j++){
  const f=(j*.618)%1,x=700+sin(j*5.3)*(14+f*43)+6*sin(m*2+j*.19)
  const y=298+f*115+1.55*sin(j+3*m)
  const q=pow(max(0,sin(3.3*m+j*4.5)),3)
  if(q<.07)continue
  transparent(q*.89,()=>{
   ellipse(x,y,2+6*q,.55+f*.57,'#fff7c8')
   if(j%11===0)star(x,y,q*5.8)
  })
 }
 for(let j=0;j<48;j++){
  const y=302+(j*33.6)%132,x=(j*119.7+8*sin(j+1.3*m))%810
  ellipse(x,y,5+4*sin(3*m+j),.6,'#e4edff70')
 }
 // Small group of swallows going across the far bank.
 transparent(.75,()=>birds(m%12,385,124,.6))
 for(let k=0;k<18;k++){
  let dir=k%2?-1:1,x=dir>0?24+(k*12)%99:817-(k*17)%70
  let h=47+52*cos(k*9)**2,l=dir*35+12*sin(1.91*m+k*.32)
  let X=x+l,Y=481-h
  ln('M'+x+' 482Q'+(x+dir*9)+' '+(Y+26)+' '+X+' '+Y,'#84704f',1.1)
  for(let i=0;i<6;i++)ellipse(X+i*dir*2.2,Y-2.6*i,4,.83,'#f9b156',dir*-.57)
 }
 // Leaves stay on the far plane, behind the hand.
 for(let j=0;j<5;j++){
   const v=(.064*m+.255*j)%1
   c.save();c.translate(-61+992*v,142+43*j+78*sin(5*v+j))
   c.rotate(8*v+sin(11*v+j));c.scale(.62,.11+.5*abs(cos(13*v+j)))
   shape('M-19 0Q-4 -10 19 0Q-1 8 -19 0','#516455')
   shape('M-19 0Q-4 -10 19 0Q-1 -3 -19 0','#efae61')
   c.restore()
 }
 c.restore();air(m)
}
const shellInk='#110f21'
function palm(t,hold){
 // The palm spans the chassis. Four fingers curl around its right-hand edge.
 shape('M-292 407L-246 217Q-199 176 -151 138L151 29L182 65L177 260Q163 340 73 402L68 612H-251Z','#994329',shellInk,4)
 for(let i=3;i>=0;i--){
  const h=[-23,52,127,194][i],w=[59,68,62,47][i]
  c.save();c.translate(148,h+1.8*sin(t*1.6+i)-2.3*hold)
  c.scale(w/68,i===3?.86:1)
  shape('M-27 9Q18 -14 44 -8C80 2 83 34 59 54L23 77Q2 89 -29 88Z','#e48a52',shellInk,4)
  shape('M-19 11L11 0L22 31Q40 46 70 31Q69 48 50 58L9 82L-20 81Z','#a34c36')
  shape('M7 3Q52 -24 67 17Q48 -8 15 9Z','#ffcd89')
  ln('M20 53L30 57M20 58L27 61','#7d3833',1.35)
  c.restore()
 }
}
function tapThumb(press,t){
 const angle=.823*press+.03*sin(t*2.1)*(1-press)
 // The high point of the palm follows the first thumb joint.
 shape('M-309 482L-299 305Q-309 253 -283 201Q-260 166 -206 171L-175 179L-164 241Q-93 296 -96 448Z','#de814b',shellInk,4)
 shape('M-289 229Q-290 290 -245 336L-213 415H-303L-299 306Z','#a94c30')
 shape('M-178 190Q-230 226 -202 277Q-193 248 -163 246Z','#9f472f')
 ln('M-215 278Q-191 248 -173 254M-205 287Q-191 266 -174 263','#813929',1.7)
 c.save();c.translate(-227,208);c.rotate(angle)
 shape('M-55 -6Q-42 -61 -27 -74L5 -107L22 -162Q33 -195 59 -188Q81 -184 80 -154Q79 -103 48 -51L48 0Q45 33 60 51L-19 53L-55 17Z','#de814b')
 shape('M-46 -21L-25 -68L12 -103L26 -156Q36 -188 57 -184L39 -151L16 -91L-9 -66Z','#ffb16b')
 shape('M72 -153Q73 -112 21 -66L-4 -74L27 -49L24 -6L49 21L48 -50Q78 -101 79 -154Z','#a44a2e')
 shape('M10 -109L26 -162Q40 -191 62 -176L61 -156L42 -115Q24 -109 10 -109Z','#f0a574','#623027',2)
 shape('M27 -160Q41 -187 61 -175L61 -163Q42 -174 27 -148Z','#ffcb87')
 ln('M-55 -6Q-42 -61 -27 -74L5 -107L22 -162Q33 -195 59 -188Q81 -184 80 -154Q79 -103 48 -51L48 0',shellInk,3.8)
 ln('M-27 -61L-8 -71M-25 -54L-12 -61M16 -67L47 -50','#773327',1.7)
 c.restore()
}
function berryLogo(x,y,k){
 c.save();c.translate(x,y);c.scale(k,k)
 for(const [a,b] of [[0,0],[8,0],[-1,6],[7,6],[-2,12],[6,12],[15,3]]){
  c.save();c.translate(a,b);shape('M0 0H4Q8 0 6 4H-1Z','#faf7ed');c.restore()
 }
 c.restore()
}
function keyboard(t,press){
 const rim=gradient(-166,0,167,0,[[0,'#414260'],[.09,'#92a6cd'],[.24,'#505477'],[.66,'#eef4ff'],[.82,'#847c8a'],[1,'#ffd09c']])
 c.save();c.textAlign='center';c.textBaseline='alphabetic'
 const rows=['QWERTYUIOP','ASDFGHJKL⌫','alt ZXCVBNM $ ↵','⇧ 0 space sym ⇧']
 const keys=(row,y,wds)=>{
  let x=-152
  for(let j=0;j<wds.length;j++){
   let w=wds[j],cx=x+w/2
   const y0=y-13*pow(cx/152,2)
   c.save();c.translate(cx,y0);c.rotate(-cx*.00118)
   const key=row[j]
   const p=box(-w/2+1,-13.3,w-2,26.6,5)
   shape(p,gradient(-w*.38,-10,w*.38,10,[[0,'#454760'],[.27,'#22243a'],[.32,'#141529'],[1,'#171726']]),'#050511',1.4)
   ln('M'+(-w/2+4)+' -7Q'+(-w/2+3)+' -11 '+(-w/2+9)+' -11H'+(w/2-5),'#777a94',.94)
   if(key==='space')ln('M-25 3H25','#81809a',1)
   else words(key,0,5,key.length>1?9.6:12,'Body','#f6f0ec',.3,750)
   c.restore()
   x+=w
  }
 }
 for(let i=0;i<3;i++)keys(i===2?['alt','Z','X','C','V','B','N','M','$','↵']:rows[i],171+30.5*i,Array(10).fill(30.4))
 keys(['⇧','0','space','sym','⇧'],262,[42,36,144,40,42])
 for(let j=0;j<4;j++){
   let y=154.6+30.5*j
   ln('M-153 '+(y-13)+'Q0 '+(y+13)+' 153 '+(y-13),rim,2.3)
 }
 // Shortcut row, trackpad and chrome bezel.
 ln('M-153 99H153','#4b4960',1.3)
 shape(box(-22,104,44,43,10),rim,'#0a0814',1.4)
 shape(box(-18,108,36,35,7),gradient(-18,109,17,140,[[0,'#161426'],[.39,'#333544'],[.41,'#242737'],[1,'#10101d']]),'#161323',1.7)
 berryLogo(-73,116+2.4*press,1.06)
 ln('M-136 114Q-125 127 -112 114L-113 108M-136 114V109','#a4f0bd',4)
 ln('M111 122Q123 108 136 122M111 122V126M136 122V126','#ff9277',4)
 ln('M53 117H65Q78 117 75 126Q72 132 61 131M60 111L53 117L60 123','#f7efe5',3)
 c.restore()
}
function blackberry(t,press){
 shape(box(-169,-150,338,454,54),'#171429',shellInk,5)
 shape(box(-165,-150,332,448,52),gradient(-161,-90,142,208,[[0,'#fff3d7'],[.083,'#697592'],[.19,'#475268'],[.39,'#c8d4ed'],[.61,'#5f5976'],[.87,'#e49f6e'],[1,'#fff1c6']]),shellInk,2.6)
 shape(box(-159,-145,319,438,47),gradient(0,-150,57,289,[[0,'#262338'],[.3,'#090918'],[.66,'#101220'],[1,'#090915']]),'#070815',3)
 ln('M-150 -118Q-141 -142 -108 -142H96','#6a6272',1.7)
 ln('M103 -147Q156 -147 164 -109V61','#ffe2af',2.25)
 shape(box(-38,-141,76,5,2.5),'#08081e','#51495b',1)
 for(let j=-16;j<=16;j++)fill(j*2,-140,1,2,'#7d7584')
 berryLogo(-61,-127,.93)
 c.save();c.textAlign='left';words('BlackBerry',-37,-113,17,'Body','#f8f3ed',-.48,800);c.restore()
 circle(108,-122,5,'#080619','#575367',1)
 circle(107,-123,1.9,'#484876')
 circle(129,-121,2.1,'#fa6856')
 halo(129,-121,7,'#ff6341',.52+.28*sin(5*t))
 shape(box(-151,-94,302,188,6),'#050713','#404359',1.7)
 keyboard(t,press)
}
function screenPicture(t,back,visible){
 const faceTime=back?7.04+1.03*(49-t):t
 const awake=back?1-s(47.08,47.73,t):s(8.81,9.56,t)
 mask(box(-148,-91,296,182,3),()=>{
   c.scale(296/W,296/W)
   c.translate(-418,-235)
   fill(-5,-36,846,556,'#091020')
   transparent(1-s(.15,.53,awake),()=>{
    face(faceTime,true)
    fill(-6,-36,850,560,gradient(44,-29,160,485,[[0,'#5864b957'],[.54,'#8a536731'],[1,'#17265060']]))
   })
   transparent(s(.52,.92,awake),()=>{
    fill(-5,-28,848,540,'#0b101c')
    if(back)storage(t)
    else truck(t)
   })
   const u=back?s(46.79,47.85,t):s(7.91,9.72,t)
   transparent(visible,()=>{
    const x=lerp(-410,760,u)
    fill(-12,-43,862,562,gradient(x,0,x+278,108,[[0,'#fffefa00'],[.35,'#faf5ff12'],[.39,'#fff4de52'],[.6,'#fff0df35'],[.64,'#fff0df08'],[.83,'#ffebcc12'],[1,'#fffdee00']]))
    fill(0,-28,836,528,gradient(0,-26,0,502,[[0,'#12183837'],[.15,'#13233700'],[.78,'#18092800'],[1,'#14152654']]))
   })
 })
}
function handset(t,back=false){
 const enter=back?s(45.55,46.96,t):s(7.04,8.12,t)
 const leave=back?s(47.96,49,t):s(10.09,12.12,t)
 const visible=enter*(1-leave)
 const tap=back?47.03:8.76
 const press=s(tap-.58,tap-.045,t)*(1-s(tap+.07,tap+.57,t))
 const push=bump(tap-.07,tap+.018,tap+.20,t)
 const tilt=back?.083:-.097
 const x=418+visible*(-15+5*cos(2*t)+gaze.x*9+6*press)
 const y=235+visible*(-67+2.9*sin(2.2*t)+6*push+gaze.y*6)
 const a=visible*(tilt+.036*sin(t*2.37)+.032*press+.046*gaze.x)
 const size=(W/296)*pow(.897*296/W,visible)*(1-.022*push)
 c.save();c.translate(x,y);c.rotate(a);c.scale(size,size)
 c.transform(1-.02*visible,.01*visible*cos(t*2),.014*visible*sin(2.5*t),1,0,0)
 if(visible>.0001){
   palm(t,press)
   blackberry(t,press)
 }
 screenPicture(t,back,visible)
 if(visible>.0001){
   tapThumb(press,t)
   const contact=s(tap,tap+.39,t)
   if(contact>0&&contact<1)ring(-62,123,14+40*contact,.86*(1-contact),2.4,'#ffe1a3')
   const light=back?bump(46.37,47.33,47.98,t):bump(7.6,8.17,8.84,t)
   halo(151,-130,54,'#ffad56',light*.36)
   star(151,-130,light*16)
 }
 c.restore()
}
function outside(t){
 if(t>=12.12){truck(t);return}
 evening(t)
 handset(t)
}
function returnHome(t){
 if(t<49){evening(t);handset(t,true);return}
 // The returning reflection and the tunnel opening share a single camera at 49 s.
 const u=(t-49)/3
 const local=7.04-3.9*u-13.32*u*u+10.18*u*u*u
 firstPerson(max(0,local))
}

// Trace the approved portrait so the reflective glass can pick up the evening behind it.
const reflectionEdge=new Path2D('M124 470L151 423Q160 410 224 383L219 359L246 331L267 289Q288 275 352 273L348 239L333 241L308 212L305 186Q307 178 321 181L300 136L303 123Q285 120 285 103Q295 116 307 79L299 81Q302 66 318 59L322 46L327 53Q336 33 352 29L348 42Q372 34 377 24Q381 14 399 13Q392 19 400 24L415 13Q429 0 436 20L455 26Q478 16 488 28L479 26Q483 47 501 43L502 34Q517 37 510 56Q538 64 526 91L533 95Q535 107 523 114L519 135L510 167L525 163L529 186L511 223L496 227L493 281Q545 288 555 299L595 363L590 390Q662 422 668 432L690 470Z')
function reflectedPortrait(t){
 c.drawImage(files[14],-98+12*sin(t*1.45),-125,1090,612)
 fill(-100,-113,1100,690,gradient(0,-66,0,467,[[0,'#1d1b4773'],[.52,'#ed9e862b'],[1,'#2a1955aa']]))
 mask(reflectionEdge,()=>panel(0,0))
 ln(reflectionEdge,'#150e24',2.5)
 ln('M525 164L528 186L514 215M494 282Q544 288 553 300L583 349M590 391L646 418','#ffbd79',2.4)
}


let filmReady=false
function loadFilm(){
 const images=files.map(img=>{img.src=img.dataset.src;return img.decode()})
 return Promise.all([...images,...Array.from(document.fonts).filter(f=>!['Sprint','Pop'].includes(f.family)).map(f=>f.load())]).then(()=>{filmReady=true})
}
const ready=Promise.resolve()
const display=$('#main'),rail=$('#seek'),nav=$('#reelNav'),modal=$('dialog'),film=$('#film')
// WebKit provides tactile feedback for direct changes to a switch. Keep the
// playback and scroll switches tied to the same state as the other controls.
const switchSupport='switch' in HTMLInputElement.prototype&&!navigator.vibrate
function playerControl(id){
 const button=$(id)
 if(!switchSupport)return button
 const label=document.createElement('label'),input=document.createElement('input')
 label.id=button.id
 label.className='player-switch'
 input.type='checkbox'
 input.setAttribute('switch','')
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat){e.preventDefault();input.click()}}
 label.append(input,...button.childNodes)
 button.replaceWith(label)
 return label
}
const toggle=playerControl('#toggle'),mode=playerControl('#scrollMode')
const playSwitch=toggle.querySelector('input'),modeSwitch=mode.querySelector('input')
const modeText=modeSwitch?document.createElement('span'):mode
if(modeSwitch)mode.replaceChildren(modeSwitch,modeText)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const sectionId=()=>location.hash.slice(1)||document.body.dataset.section||'work'
if(['projects','writing','echo','story','about'].includes(sectionId()))film.hidden=true
let page='work',style='B',t=0,project=0,running=false,raf=0,origin=0,scrub=false,live=false
const format=v=>'00:'+String(Math.floor(v)).padStart(2,'0')
function refresh(){
 if(!live||page!=="work")return
 draw(display,page,t,style,project)
 rail.max=len[page];rail.value=t;rail.style.setProperty('--pos',t/len[page]*100+'%')
 if(pocket.matches)updateDial()
 $('#timer').textContent=format(t)+' / '+format(len[page])
 const now=chapter(t)
 // The Ford, scan and repair are part of the same BackRoadIntel sequence.
 const active=now<2?0:now<6?1:now<8?2:3
 Array.from(nav.children).forEach((el,i)=>{if(i===active)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')})
 display.setAttribute('aria-label',lang!=='en'?chapters()[now]:speak(now))
}
function speak(now){
 return page==='work'&&t>=18.95&&t<21.47?'A forward camera, a surface map, sensor traces and two views of the pickup show the same simulated rough patch.':page==='work'&&t>5&&t<8.3?'The camera crosses a spiral of blue and violet light, then pulls out of the BlackBerry screen.':page==='work'&&t>=35.52&&t<45.55?'Allen shows two customers how to review Downloads and clear an unwanted installer. Available space increases from 2 GB to 20 GB.':page==='work'&&t>=45.55&&t<49?'The 20 GB free result pulls back onto a BlackBerry. Allen taps the key and sees his reflection before the camera returns to his eyes.':page==='work'&&(t<5.74||t>=49)?'Allen looks down as blue and pink echoes of his eyes give way to a lake in his pupil':(chapters()[now]||'Allen Dior at sunset')
}
function paintBtn(){
 toggle.classList.toggle('running',running);toggle.title=running?L('Pause','Pause','रोकें'):L('Play','Lecture','चलाएँ')
 if(playSwitch){
  playSwitch.ariaLabel=L('Playback','Lecture','प्लेबैक')
  if(playSwitch.checked!==running)playSwitch.checked=running
  if(modeSwitch.checked!==(scrub&&!running))modeSwitch.checked=scrub&&!running
 }else{
  toggle.setAttribute('aria-label',toggle.title)
  mode.setAttribute('aria-pressed',scrub&&!running)
 }
}
const soundtrackURL=document.currentScript.src
 ?new URL('assets/through-the-eye.m4a',document.currentScript.src).href
 :''
let musicContext,musicBuffer,soundtrack,musicOrigin
function stopSoundtrack(){
 soundtrack?.stop()
 soundtrack=null
}
async function playSoundtrack(){
 try{
  musicContext??=new (window.AudioContext||window.webkitAudioContext)()
  if(musicContext.state!=='running')await musicContext.resume()
  // Decode once so every chapter can start cleanly, even without HTTP range requests.
  musicBuffer??=fetch(soundtrackURL).then(r=>r.arrayBuffer()).then(bytes=>musicContext.decodeAudioData(bytes))
  const buffer=await musicBuffer
  if(!running||soundtrack||document.hidden||(pocket.matches&&!feedbackOn))return
  soundtrack=musicContext.createBufferSource()
  soundtrack.buffer=buffer
  soundtrack.loop=true
  soundtrack.loopEnd=len.work
  soundtrack.connect(musicContext.destination)
  const offset=((performance.now()-origin)/1000)%len.work
  musicOrigin=musicContext.currentTime-offset
  soundtrack.start(0,offset)
 }catch{musicBuffer=null;stopSoundtrack()} // Keep the film usable without audio.
}
function halt(){stopSoundtrack();running=false;autoReturn=false;cancelAnimationFrame(raf);paintBtn()}
function tick(time){
 if(!running)return
 t=Math.max(0,(time-origin)/1000)
 if(page==='work'&&t>=len.work){origin+=Math.floor(t/len.work)*len.work*1000;t%=len.work}
 else if(t>=len[page]){
   t=len[page];halt()
 }
 // Recover if the audio device was interrupted while the canvas kept running.
 if(soundtrack&&musicContext.state==='running'){
  const drift=Math.abs((musicContext.currentTime-musicOrigin)%len.work-t)
  if(Math.min(drift,len.work-drift)>.15){stopSoundtrack();playSoundtrack()}
 }
 refresh();if(running)raf=requestAnimationFrame(tick)
}
const desktop=matchMedia('(min-width:881px)')
let lastY=0,upward=false,anchor=0,anchorTime=0,autoReturn=false
function progressAt(y){
 const el=$('.wrap')
 const start=Math.max(0,film.offsetTop-parseFloat(getComputedStyle(el).top))
 return clamp((y-start)/(film.offsetHeight-el.offsetHeight))
}
function scrolling(on,offset=0){
 if(on)halt()
 scrub=on;film.classList.toggle('scrub',on);paintBtn()
 if(on&&t>0)scrollTo(0,film.offsetTop-parseFloat(getComputedStyle($('.wrap')).top)+(film.offsetHeight-$('.wrap').offsetHeight)*t/len[page]+offset)
 else scrollTo(0,offset)
 lastY=scrollY
 upward=false;anchor=0;anchorTime=0
}
function run(){
 if(page!=="work")return
 if(scrub)scrolling(false)
 startClock()
}
function startClock(userPlay=true){
 if(t>=len[page]-.01)t=0
 cancelAnimationFrame(raf);running=true;origin=performance.now()-t*1000;paintBtn();raf=requestAnimationFrame(tick)
 if((userPlay||musicContext)&&(!pocket.matches||feedbackOn))playSoundtrack()
}
toggle[playSwitch?'onchange':'onclick']=()=>running?halt():run()
function seekTo(v){
 halt()
 if(scrub)scrolling(false)
 t=v;refresh()
}
rail.oninput=()=>seekTo(+rail.value)
function resumeScroll(){
 halt()
 anchor=progressAt(lastY);anchorTime=t;upward=false
}
mode[modeSwitch?'onchange':'onclick']=()=>scrub&&running?resumeScroll():scrolling(!scrub)
window.addEventListener('scroll',()=>{
 const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight))
 if(!scrub){
  if(autoReturn){
   // Only a reversal from the fully visible player resumes scroll control.
   if(lastY===0&&y>=5){
    scrolling(true,y)
    t=progressAt(scrollY)*len.work
    refresh()
    return
   }
   if(y===0||y>4)lastY=y
  }
  if(running&&display.getBoundingClientRect().bottom<0)halt()
  return
 }
 if(reduce.matches){
  t=progressAt(y)*len.work;refresh();return
 }
 const delta=y-lastY
 // Ignore small reversals from trackpad inertia and elastic overscroll.
 if(!delta||((delta<0)!==upward&&Math.abs(delta)<5&&y!==0))return
 if(delta<0){
  lastY=y
  if(!upward&&!document.hidden&&display.getBoundingClientRect().bottom>0){
   if(desktop.matches){
    // Remove only the pinned distance. The player and the text below stay put.
    const top=$('.wrap').getBoundingClientRect().top
    scrolling(false,Math.max(0,film.offsetTop-top))
    autoReturn=true
   }else upward=true
   startClock(false)
  }
  return
 }
 if(upward)resumeScroll()
 lastY=y
 // Continue from the displayed frame, without jumping back to the old scroll time.
 const progress=progressAt(y)
 if(progress<=anchor)return
 // Match the remaining film to the track unless that would crawl or race.
 const rate=(len.work-anchorTime)/(1-anchor)
 const pace=rate<len.work/2||rate>len.work?len.work:rate
 const next=anchorTime+(progress-anchor)*pace
 t=next>len.work?next-len.work:next
 refresh()
},{passive:true})
function aim(x,y){
 if(reduce.matches||page!=='work')return
 gaze.x=x;gaze.y=y
 if(!running&&(t<12.12||t>45.55))refresh()
}
display.addEventListener('pointermove',e=>{
 let b=display.getBoundingClientRect()
 aim(2*(e.clientX-b.left)/b.width-1,2*(e.clientY-b.top)/b.height-1)
})
display.addEventListener('pointerleave',()=>aim(0,0))
display.addEventListener('click',()=>{if(!modal.open){running?halt():run()}})

let dispose=()=>{},photoIndex=0
const photoOrder=album().map((_,i)=>i)
function viewPhoto(index){
 const list=album()
 photoIndex=(index+list.length)%list.length
 const [file,title]=list[photoOrder[photoIndex]]
 $('#viewer img').src=galleryFiles[file]
 $('#photo-caption').textContent=(photoIndex+1)+' / '+list.length+' · '+title
 if(!modal.open)modal.showModal()
}
$('#prev').onclick=()=>viewPhoto(photoIndex-1)
$('#next').onclick=()=>viewPhoto(photoIndex+1)
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function renderSection(){
 dispose()
 document.documentElement.lang=lang
 labelDial()
 const sections=menu()
 $$('nav a').forEach((el,i)=>{
  el.textContent=sections[i]
  if(el.hash==='#'+page){el.setAttribute('aria-current','page');document.title='Allen Dior · '+sections[i]}
  else el.removeAttribute('aria-current')
 })
 $('#languages').ariaLabel=L('Language','Langue','भाषा')
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',lang===b.dataset.lang))
 $('nav').ariaLabel=L('Sections','Rubriques','अनुभाग')
 $('.logo').ariaLabel=L('Allen Dior home','Accueil Allen Dior','Allen Dior मुख्य पृष्ठ')
 $('#up').textContent=L('Back to top','Haut de page','ऊपर जाएँ')+' ↑'
 rail.ariaLabel=L('Scene time','Position de lecture','दृश्य का समय')
 nav.ariaLabel=L('Jump to scene','Choisir une scène','दृश्य चुनें')
 modeText.textContent=L('Scroll mode','Défilement','स्क्रॉल मोड')
 mode.title=modeSwitch&&!navigator.maxTouchPoints?L('Click or drag left to turn off, right to turn on','Cliquez ou glissez à gauche pour désactiver, à droite pour activer','क्लिक करें या बंद करने के लिए बाएँ और चालू करने के लिए दाएँ खींचें'):L('Scroll to control the film','Faire défiler pour avancer dans le film','फ़िल्म चलाने के लिए स्क्रॉल करें')
 $('#prev').ariaLabel=L('Previous','Précédente','पिछली')
 $('#next').ariaLabel=L('Next','Suivante','अगली')
 $('#close').ariaLabel=L('Close','Fermer','बंद करें')
 film.hidden=page!=='work'
 nav.replaceChildren()
 if(!film.hidden){
  const scenes=chapters()
  for(const i of [0,3,6,8]){
   const button=document.createElement('button')
   button.textContent=i===8?'∞':scenes[i]
   if(i===8){
    button.className='loop'
    button.ariaLabel=button.title=L('Return to the eyes','Retour au regard','आँखों पर लौटें')
   }
   button.onclick=()=>seekTo(marks[i])
   nav.appendChild(button)
  }
 }
 const section=document.createElement('section')
 section.id=page;section.className='page';section.innerHTML=content()
 $('.bodycopy').replaceChildren(section)
 dispose=page==='about'?mountAlbum():mountMotion()
 paintBtn();refresh()
}
function route(){
 const id=sectionId()
 if(typeof loadFilm==='function'&&!filmReady&&!['projects','writing','echo','story','about'].includes(id)){
  live=false
  loadFilm().then(()=>{live=true;route()})
  return
 }
 if(modal.open)modal.close()
 halt();scrolling(false)
 page=Object.hasOwn(len,id)?id:['story','echo'].includes(id)?'writing':'work'
 t=reduce.matches&&page==='work'?13.36:0
 renderSection()
 if(id==='story'||id==='echo')$('#'+id).scrollIntoView()
 if(page==='work'&&!reduce.matches)scrolling(true)
}
$$('[data-lang]').forEach(b=>b.onclick=()=>{
 if(!live||lang===b.dataset.lang)return
 lang=b.dataset.lang
 try{localStorage.setItem('ag_lang',lang)}catch{}
 const url=new URL(location.href)
 if(url.searchParams.has('lang')){url.searchParams.set('lang',lang);history.replaceState(null,'',url)}
 const opened=$$('details[open]').map(d=>d.id)
 renderSection()
 $$('details').forEach(d=>d.open=opened.includes(d.id))
})
$('#up').onclick=()=>{if(page==='work'){halt();scrolling(false);seekTo(0)}else scrollTo(0,0)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()})
window.addEventListener('hashchange',()=>{if(live)route()})
document.addEventListener('click',ev=>{
 const anchor=ev.target.closest('a')
 if(anchor&&anchor.hash&&anchor.hash===location.hash&&anchor.origin===location.origin){ev.preventDefault();route()}
})
reduce.onchange=()=>{if(reduce.matches){halt();if(scrub)scrolling(false)}if(live)renderSection()}
window.addEventListener('keydown',e=>{
 if(modal.open){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();viewPhoto(photoIndex+(e.key==='ArrowLeft'?-1:1))}
  return
 }
 if(e.key==='Escape')halt()
 if(page==='work'&&(e.target===document.body&&e.code==='Space'||e.target===display&&[' ','Enter'].includes(e.key))){e.preventDefault();(playSwitch||toggle).click()}
})
ready.then(()=>{live=true;route()})


// The original play button moves into the wheel only on portrait phones.
const pocket=matchMedia('(max-width:600px) and (min-height:540px) and (max-aspect-ratio:3/4)')
const pad=document.createElement('div')
pad.className='dial-pad'
pad.innerHTML=`<div class="dial" role="group">
 <div class="dial-track" aria-hidden="true"></div>
 <button class="dial-replay"></button>
 <button class="dial-prev"><svg aria-hidden="true" viewBox="0 0 26 20"><path d="M1 2h2v16H1zM3 10 14 2v16zm11 0 11-8v16z"/></svg></button>
 <button class="dial-next"><svg aria-hidden="true" viewBox="0 0 26 20"><path d="M23 2h2v16h-2zM1 2l11 8-11 8zm11 0 11 8-11 8z"/></svg></button>
 <button class="dial-return"><svg aria-hidden="true" viewBox="0 0 30 18"><path fill="none" stroke="currentColor" stroke-width="2.7" d="M15 9C10 0 2 1 2 9s8 9 13 0S28 1 28 9s-8 9-13 0Z"/></svg></button>
 </div><div class="dial-hint"></div>
 <button class="dial-feedback"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 9h4l5-4v14l-5-4H3z"/><path class="waves" d="M16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/><path class="muted" d="m16 10 5 5m0-5-5 5"/></svg></button>`
nav.after(pad)
const dial=pad.querySelector('.dial')
let feedbackButton=pad.querySelector('.dial-feedback')
let feedbackOn=true,clickAudio,clickBuffer,lastClick=-Infinity
try{feedbackOn=localStorage.getItem('ag_wheel_feedback')!=='off'}catch{}
// WebKit supplies one native haptic when the visitor directly toggles a switch.
const nativeSwitch=switchSupport&&navigator.maxTouchPoints>0
if(nativeSwitch){
 const control=document.createElement('input')
 control.type='checkbox'
 control.setAttribute('switch','')
 control.className='dial-feedback'
 control.checked=feedbackOn
 const speaker=feedbackButton.querySelector('svg')
 speaker.classList.add('sound-sign')
 speaker.querySelector('.muted').remove()
 feedbackButton.before(speaker)
 feedbackButton.replaceWith(control)
 feedbackButton=control
}else feedbackButton.setAttribute('aria-pressed',feedbackOn)
function prepareClick(){
 if(!feedbackOn)return
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  if(!clickAudio){
   clickAudio=new Audio()
   // A short, damped burst of noise for one mechanical detent.
   const hz=clickAudio.sampleRate
   clickBuffer=clickAudio.createBuffer(1,Math.ceil(hz*.016),hz)
   const data=clickBuffer.getChannelData(0)
   let sample=0
   for(let i=0;i<data.length;i++){
    sample=.64*sample+.36*(2*Math.random()-1)
    data[i]=.32*sample*Math.exp(-i/(hz*.003))
   }
  }
  if(clickAudio.state!=='running')return clickAudio.resume().catch(()=>{})
 }catch{}
}
function wheelClick(unlocking){
 const now=performance.now()
 if(!feedbackOn||now-lastClick<65)return
 if(!unlocking&&clickAudio?.state==='suspended'&&navigator.userActivation?.hasBeenActive===false)return
 lastClick=now
 try{navigator.vibrate?.(8)}catch{}
 if(unlocking){
  // Some phones unlock audio on touch release. Never queue a burst of old clicks.
  unlocking.then(()=>{if(feedbackOn&&now===lastClick&&performance.now()-now<150)playClick()})
 }else playClick()
}
function playClick(){
 try{
  if(clickAudio?.state!=='running'||!clickBuffer)return
  const source=clickAudio.createBufferSource()
  source.buffer=clickBuffer
  source.connect(clickAudio.destination)
  source.start()
 }catch{}
}
feedbackButton[nativeSwitch?'onchange':'onclick']=()=>{
 feedbackOn=nativeSwitch?feedbackButton.checked:!feedbackOn
 if(!nativeSwitch)feedbackButton.setAttribute('aria-pressed',feedbackOn)
 try{localStorage.setItem('ag_wheel_feedback',feedbackOn?'on':'off')}catch{}
 if(!feedbackOn)stopSoundtrack()
 else if(running)playSoundtrack()
 syncSwitches()
 if(feedbackOn)wheelClick(prepareClick())
}
function syncSwitches(){
 if(!playSwitch)return
 // A WebKit switch can consume a swipe. Release the wheel centre at the end.
 playSwitch.toggleAttribute('switch',feedbackOn&&!dial.classList.contains('finished'))
 modeSwitch.toggleAttribute('switch',feedbackOn)
}
syncSwitches()
dial.addEventListener('click',e=>{
 if(e.target.closest('button,input'))wheelClick(prepareClick())
})
let turn=null
function updateDial(){
 dial.style.setProperty('--played',t/len.work*100+'%')
 const done=t>=len.work&&!running
 if(done!==dial.classList.contains('finished')){
  dial.classList.toggle('finished',done)
  syncSwitches()
  labelDial()
 }
}
function placeDial(){
 turn=null
 dial.classList.remove('turning')
 if(pocket.matches){
  dial.append(toggle)
  updateDial()
 }
 else $('.rail').prepend(toggle)
}
placeDial()
pocket.addEventListener('change',placeDial)
function labelDial(){
 const done=dial.classList.contains('finished')
 const hint=done?L('Scroll down ↓','Faites défiler ↓','नीचे स्क्रॉल करें ↓'):L('Turn to scrub','Tournez pour avancer ou reculer','घुमाकर दृश्य बदलें')
 feedbackButton.title=feedbackButton.ariaLabel=nativeSwitch?L('Wheel sound','Son de la molette','पहिए की आवाज़'):L('Wheel sound and vibration','Son et vibration de la molette','पहिए की आवाज़ और कंपन')
 dial.ariaLabel=hint
 $('.dial-hint').textContent=hint
 $('.dial-replay').textContent=L('Replay','Rejouer','फिर से')
 $('.dial-prev').ariaLabel=L('Previous chapter','Chapitre précédent','पिछला अध्याय')
 $('.dial-next').ariaLabel=L('Next chapter','Chapitre suivant','अगला अध्याय')
 $('.dial-return').ariaLabel=done?L('Continue to experience','Voir mon expérience','अनुभव देखें'):L('Return to the eyes','Retour au regard','आँखों पर लौटें')
}
function dialTime(value){
 halt()
 t=clamp(value/len.work)*len.work
 if(scrub&&!turn?.dragging)scrolling(true)
 refresh()
}
function stepDial(delta){
 const current=Array.from(nav.children).findIndex(b=>b.hasAttribute('aria-current'))
 dialTime(marks[[0,3,6,8][(current+delta+4)%4]])
}
$('.dial-prev').onclick=()=>stepDial(-1)
$('.dial-next').onclick=()=>stepDial(1)
$('.dial-return').onclick=()=>{
 if(!dial.classList.contains('finished'))return dialTime(marks[8])
 scrollBy({top:$('#work').getBoundingClientRect().top-$('header').offsetHeight-20,behavior:reduce.matches?'instant':'smooth'})
}
$('.dial-replay').onclick=()=>{dialTime(0);if(scrub)upward=true;startClock()}

// Track the shortest angle across the seam. A full revolution spans the film.
dial.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||toggle.contains(e.target))return
 if(dial.classList.contains('finished'))return
 prepareClick()
 const r=dial.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2
 turn={id:e.pointerId,x,y,r:r.width/2,angle:Math.atan2(e.clientY-y,e.clientX-x),travel:0,dragging:false}
}
dial.onpointermove=e=>{
 if(!turn||turn.id!==e.pointerId||turn.complete)return
 const x=e.clientX-turn.x,y=e.clientY-turn.y
 if(Math.hypot(x,y)<turn.r*.37){turn.angle=null;return}
 const angle=Math.atan2(y,x)
 const change=turn.angle===null?0:angle-turn.angle
 turn.angle=angle
 turn.travel+=Math.atan2(Math.sin(change),Math.cos(change))
 if(!turn.dragging){
  if(Math.abs(turn.travel)*turn.r<7)return
  turn.dragging=true
  dial.setPointerCapture(e.pointerId)
  dial.classList.add('turning')
 }
 const before=t
 const next=t+turn.travel/TAU*len.work
 dialTime(next>=len.work-.3&&next>t?len.work:next)
 if(Math.floor(t/2)!==Math.floor(before/2))wheelClick()
 turn.travel=0
 if(t===len.work)turn.complete=true
}
function endDial(e){
 if(turn?.id!==e.pointerId)return
 if(turn.dragging){
  // Match the pinned scroll position once, so the next swipe starts at this frame.
  if(scrub)scrolling(true)
  if(e.type==='pointerup')wheelClick(prepareClick())
 }
 turn=null
 dial.classList.remove('turning')
}
dial.onpointerup=dial.onpointercancel=endDial
dial.onlostpointercapture=e=>{if(e.target===dial)endDial(e)}

// These canvases have their own clock so the reel can be paused or scrubbed independently.
function mountMotion(){
 const plates=$$('.art'),charm=$('.charm')
 const gifNames=['meditation','02-L','03-dmt']
 let still=reduce.matches,request=0,elapsed=0,last=0,showing=gifNames.indexOf(charm.querySelector("img").dataset.gif)
 function picture(img,name){
  img.classList.remove('arrived')
  if(!name){img.removeAttribute('src');return}
  img.onload=()=>img.classList.add('arrived')
  img.onerror=()=>{img.classList.remove('arrived');if(img.parentNode.classList.contains('art'))img.parentNode.setAttribute('aria-pressed','false')}
  img.src='https://hallucinogenics.store/catalogue/'+name+'.gif'
 }
 function playScene(btn){
   const start=Number(btn.dataset.start)
   seekTo(start+(reduce.matches?.62:0))
   display.focus({preventScroll:true})
   $('.wrap').scrollIntoView({block:'start',behavior:'instant'})
   if(!reduce.matches)run()
 }
 $$('.scene').forEach(btn=>btn.onclick=()=>playScene(btn))
 function resumeMotion(){
   still=false
   sync()
 }
 charm.onclick=()=>{
   if(still){resumeMotion();return}
   showing=(showing+1)%gifNames.length
   picture(charm.querySelector('img'),gifNames[showing])
 }
 for(const btn of plates)btn.onclick=()=>{
   if(still)resumeMotion()
   const img=btn.querySelector('img'),on=btn.getAttribute('aria-pressed')!=='true'
   btn.setAttribute('aria-pressed',String(on))
   if(img)picture(img,on?img.dataset.gif:null)
 }
 const ink='#191923'
 function point(g,x,y,r,a=1){
   g.globalAlpha=a;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
 }
 function waves(g,t){
   for(let row=-7;row<=7;row++)for(let col=0;col<=57;col++){
    let x=(col-28.5)*5.14
    let phase=col*.215-t*1.54+row*.061
    let y=45*Math.sin(phase)+row*(4.72+1.36*Math.cos(col*.17-t))
    point(g,x,y,1.49+.17*Math.cos(row*.27+phase))
   }
 }
 function mac(g,t){
   // Compact CRT cabinet in a field of dots with a blinking Happy Mac.
   const blink=(t%4.7)>4.48
   const sway=.31*Math.sin(.95*t)
   for(let row=0;row<=34;row++)for(let col=0;col<=29;col++){
    const edge=col===0||col===29||row===0||row===31||row===34
    const screen=(col===4||col===25)&&row>4&&row<19||(row===4||row===19)&&col>4&&col<25
    const eye=(col===11||col===18)&&(row===10||(!blink&&(row===9||row===11)))
    const smile=(row===15&&col>11&&col<18)||(row===14&&(col===11||col===18))
    const slot=row===25&&col>13&&col<26
    const badge=col>3&&col<7&&row>23&&row<27
    if(!(edge||screen||eye||smile||slot||badge))continue
    if((col===0||col===29)&&(row===0||row===34))continue
    const z=(col-14.5)*Math.sin(sway)
    point(g,(col-14.5)*5.3*Math.cos(sway),5.3*(row-17)+z*.7+3*Math.sin(1.7*t),eye||smile?2.3:1.76)
   }
   const side=Math.sign(sway)
   for(let depth=1;depth<=9;depth++)for(let j=1;j<=32;j++){
    if(j!==1&&j!==32&&depth!==9&&!(depth>2&&depth<8&&j%2===0&&j<=12))continue
    point(g,side*(14.5*5.3*Math.cos(sway)+depth*11*Math.abs(sway)),(j-17)*5.3+14.5*Math.abs(Math.sin(sway))*.7+3*Math.sin(t*1.7)-depth*.86,1.38,Math.min(1,Math.abs(sway)*4))
   }
 }
 function orbit(g,t){
   // A torus turns through its own shadow.
   let theta=.64+.43*Math.sin(t*.88),a=Math.cos(theta),b=Math.sin(theta)
   for(let i=0;i<76;i++){
    const u=i*Math.PI/38+t*.32
    for(let j=0;j<20;j++){
     const v=j*Math.PI/10+u*2-t*1.1
     const radius=78+29*Math.cos(v)
     const x=radius*Math.cos(u),y=radius*Math.sin(u),z=29*Math.sin(v)
     const d=(y*b+z*a+110)/220
     const k=1+(.5-d)*.11
     point(g,x*k,(y*a-z*b)*k,1.05+d*.97,.42+.58*d)
    }
   }
 }
 const paths={
  voice:'M-107 -82 H107 Q126 -82 126 -63 V63 Q126 82 107 82 H-107 Q-126 82 -126 63 V-63 Q-126 -82 -107 -82Z M-55 95 H55',
  keys:'M-49 -103 H49 Q72 -103 72 -80 V81 Q72 103 49 103 H-49 Q-72 103 -72 81 V-80 Q-72 -103 -49 -103 M-59 -78 H59 V0 H-59 Z M-16 -90 H16 M-30 85 H30',
  wheel:'M-13 -11 L12 0 -13 11Z M-7 -61 H7 M-7 -55 H7 M-7 -49 H7 M-6 50 V63 M6 50 V63 M49 -9 L62 0 49 9Z M-49 -9 L-62 0 -49 9Z',
  apple:'M0 -41 C70 -96 113 -12 70 52 S36 75 0 75 S-30 109 -70 52 S-75 -93 0 -41 M0 -41 Q-25 -95 47 -100 Q50 -50 0 -41',
  book:'M0 75 Q-45 44 -121 59 V-63 Q-53 -83 0 -44 Q53 -83 121 -63 V59 Q45 44 0 75 V-44 M-134 -44 V71 Q-50 60 0 87 Q50 60 134 71 V-44',
  cart:'M-132 -75 H-101 L-60 54 H93 M-91 -43 H112 L89 28 H-68 M-80 -8 H100 M-44 -43 L-33 28 M1 -43 V28 M54 -43 L43 28',
  pin:'M0 50 C-10 33 -58 -13 -58 -47 A58 58 0 1 1 58 -47 C58 -13 10 33 0 50',
  sun:'M-147 45 L-72 -24 -8 32 48 -13 74 8 108 -14 147 45 M-147 45 H147 M-105 60 H105 M-68 75 H68',
  barber:'M-42 -67 V67 H42 V-67Z M-48 -75 H48 V-87 H-48Z M-48 75 H48 V87 H-48Z M-29 -87 Q0 -121 29 -87 M-29 87 Q0 121 29 87',
  iris:'M-149 0 Q0 -147 149 0 Q0 147 -149 0Z'
 }
 const outlines={}
 for(const [key,d] of Object.entries(paths)){
  const line=document.createElementNS('http://www.w3.org/2000/svg','path')
  line.setAttribute('d',d)
  const n=Math.round(line.getTotalLength()/5.7)
  outlines[key]=Array.from({length:n},(_,i)=>line.getPointAtLength(i*line.getTotalLength()/n))
 }
 function illustrate(g,key,t){
  const dot=(x,y,r=1.86,a=1)=>point(g,x,y,r,a)
  function loop(r,x=0,y=0,stretch=1,spin=0){
   const n=Math.round(r*1.12)
   for(let i=0;i<n;i++){
    const u=i*TAU/n+spin
    dot(x+r*cos(u),y+r*sin(u)*stretch,1.72+.38*cos(u*4+t))
   }
  }
  const blink=1-.92*pow(max(0,cos(1.75*t)),55)
  if(key==='pin'||key==='keys')g.translate(0,sin(t*2)*5)
  if(key==='iris')g.scale(1,blink)
  if(key==='cart')g.rotate(.028*cos(4*t))
  outlines[key]?.forEach(({x,y},i)=>dot(x,y,1.83+.35*cos(i*.15-t*3)))
  switch(key){
   case 'voice':
    for(let x of [-41,41])for(let r=5;r<23;r+=5)loop(r,x+6*sin(t*2),-21,blink)
    for(let i=-17;i<=17;i++)for(let j=-2;j<=2;j++)dot(i*5,37+j*3+sin(i*.53-t*4)*17*cos(i*.091)*sin(t*2),1.36)
    break
   case 'keys':
    for(let i=0;i<27;i++)dot(i%9*13-52,28+Math.floor(i/9)*20,i===Math.floor(t*6)%27?6:3)
    for(let i=0;i<Math.floor(t*12)%40;i++)dot(i%13*7-42,-60+Math.floor(i/13)*19,2)
    loop(9,0,13)
    break
   case 'wheel':
    for(let r of [28,79,94,100])loop(r)
    for(let j=0;j<16;j++)dot(cos(t-j*.061)*88,sin(t-j*.061)*88,3-j*.12)
    break
   case 'link':
    for(let i=0;i<134;i++)for(let j=0;j<12;j++){
     const u=i*TAU/134+t*.5,r=113+13*sin(j*.524+u*2-t)
     dot(r*cos(u),r*sin(u*2)*.52+11*cos(j*.524+u*2-t),1.57,.64+.36*cos(u+t))
    }
    break
   case 'apple':
    for(let i=-10;i<=10;i++)dot(i*6,18-41*sin(i*1.24-t*3)*Math.exp(-i*i/11),2.4)
    break
   case 'book':
    for(let side of [-1,1])for(let i=0;i<5;i++)for(let j=0;j<13;j++)dot(side*(22+6*j),-29+i*17-9*sin(j*.19),1.5)
    for(let i=0;i<18;i++)for(let j=0;j<22;j++)if(!i||i===17||!j||j===21)dot(i*6*cos(t*2),-44+j*5-i*2.7-9*sin(i*.18),1.72)
    break
   case 'cart':
    for(let x of [-41,72]){loop(19,x,79);for(let j=0;j<3;j++)dot(x+10*cos(t*3+j*TAU/3),79+10*sin(t*3+j*TAU/3),2.4)}
    for(let i=0;i<3;i++)loop(14,i*48-41,-63-20*abs(sin(t*2+i)))
    break
   case 'pin':
    loop(24,0,-46)
    for(let j=0;j<4;j++)loop(20+(t*25+j*29)%116,0,55-5*sin(2*t),.26)
    break
   case 'sun':
    for(let i=0;i<30;i++)for(let j=0;j<8;j++){
     const a=i*PI/30,r=43+j*(4+sin(i+t*2)*1.2)
     dot(r*cos(a),-12-r*sin(a),1.52)
    }
    loop(29,0,-12)
    break
   case 'barber':
    for(let x=-36;x<=36;x+=6)for(let y=-60;y<=60;y+=5)if((y+x*.7+120+t*34)%36<18)dot(x,y)
    break
   case 'gear':
    loop(37);loop(62)
    for(let i=0;i<12;i++){
     g.rotate(TAU/12)
     for(let j=-3;j<=3;j++)for(let k=0;k<5;k++)dot(j*6,74+k*6)
    }
    break
   case 'iris':
    for(let r=6;r<67;r+=6)loop(r,13*sin(t*1.4),0,1,t*.42)
    break
  }
 }
 const active=new Set()
 const art=plates.map(b=>{
   const g=b.querySelector('canvas').getContext('2d'),key=b.dataset.art
   g.setTransform(2,0,0,2,380,250);g.fillStyle=ink
   return time=>{
    g.clearRect(-190,-125,380,250);g.save()
    if(key==='orbit')g.rotate(-.52)
    if(key==='gear')g.rotate(time*.5)
    const motif={wave:waves,mac,orbit}[key]
    if(motif)motif(g,time);else illustrate(g,key,time)
    g.restore()
   }
 })
 function step(now){
  if(!last)last=now
  if(now-last>=1000/25){
   elapsed+=Math.min(80,now-last)/1000;last=now
   art.forEach((draw,i)=>{
    const b=plates[i]
    if(active.has(b)&&!b.querySelector('.arrived')&&(page==='work'||b.getAttribute('aria-pressed')!=='true'))draw(elapsed)
   })
  }
  request=requestAnimationFrame(step)
 }
 function sync(){
   cancelAnimationFrame(request);last=0
   if(document.hidden||still)return
   const img=charm.querySelector('img')
   if(active.has(charm)&&!img.getAttribute('src'))picture(img,gifNames[showing])
   if(plates.some(b=>active.has(b)))request=requestAnimationFrame(step)
 }
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)if(e.isIntersecting)active.add(e.target);else active.delete(e.target)
  sync()
 },{rootMargin:'100px'})
 ;[...plates,charm].forEach(b=>observer.observe(b))
 document.addEventListener('visibilitychange',sync)
 art.forEach(draw=>draw(.65))
 sync()
 return ()=>{still=true;cancelAnimationFrame(request);observer.disconnect();document.removeEventListener('visibilitychange',sync)}
}
