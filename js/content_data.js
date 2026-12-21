/* PILE OF LIFE — Bilingual (HU / EN) Narrative & Content Vault
 * Inspired by kveleo-web/pile-of-life (M1-41 .. M1-48).
 * Strict tone rules: funny first, specific, lowercase first-person thoughts,
 * no clinical labels (only the Threadbare board name), invented brands/people only.
 */
(function () {
  window.POL = window.POL || {};

  POL.DATA = {
    kindWords: {
      hu: ["legenda", "csillag vagy", "tökéletes", "zseniális", "szuper", "köszi", "életmentő", "ott vagy", "király", "pont jó"],
      en: ["legend", "you're a star", "perfect", "brilliant", "great", "thx", "lifesaver", "spot on", "amazing", "well done"]
    },

    crushes: [
      {
        name: "Hendrik Vos",
        first: "Hendrik",
        role: { hu: "csoportvezető", en: "team lead" },
        hobby: "trading",
        faceSeed: 1,
        headline: {
          hu: "Head of Delivery · Csapatok, amik szállítanak · ex-Brightwell",
          en: "Head of Delivery · I build teams that ship · ex-Brightwell"
        },
        likes: {
          hu: ["5:00 kondi", "dupla eszpresszó", "országúti bringa", "szombati szinkron", "inbox zero"],
          en: ["5am gym", "double espresso", "road bike", "Saturday syncs", "inbox zero"]
        },
        dislikes: {
          hu: ["kifogások", "szóban nem egyeztetett slide", "kényelmes székek"],
          en: ["excuses", "unaligned decks", "slow replies"]
        },
        posts: [
          { hu: "büszke vagyok a csapatra, szombaton is leszállítottuk!", en: "so proud of my team for shipping on a Saturday!", likes: 212, day: 1 },
          { hu: "5:00. kondi. inbox zero. kávé. menjünk.", en: "5am. gym. inbox zero. coffee. let's go.", likes: 341, day: 1 },
          { hu: "nagy dolgok jönnek. még nem mondhatok semmit. de nagyok.", en: "big things coming. can't say more. but big.", likes: 140, day: 4 },
          { hu: "új fejezet töltődik... Lisszabon, hamarosan találkozunk", en: "new chapter loading... Lisbon, see you soon", likes: 402, day: 10 }
        ],
        readings: [
          { hu: "05:12-kor lájkolt egy bringás posztot. ő sem alszik.", en: "he liked a cycling post at 05:12. he doesn't sleep either." },
          { hu: "„nehéz döntések”. Vajon melyikek. Vajon én voltam-e az egyik.", en: "'hard decisions.' I wonder which. I wonder if I was one." }
        ],
        reality: [
          { hu: "{first} az egész emeletet 'legendának' hívta az all-handsen. 212 ember.", en: "{first} called the whole floor 'legends' at the all-hands. 212 people." },
          { hu: "{first} kitett egy képet a lisszaboni irodából. erkély, két kávé. kettő.", en: "{first} posted a photo from the Lisbon office. a balcony, two coffees. two." }
        ],
        coffee: { hu: "dupla eszpresszó állva", en: "double espresso, standing up" }
      },
      {
        name: "Mara Lind",
        first: "Mara",
        role: { hu: "people & culture", en: "people & culture" },
        hobby: "style",
        faceSeed: 2,
        headline: {
          hu: "People & Culture · hétvégén kerámia · ő/neki",
          en: "People & Culture · ceramics on weekends · she/her"
        },
        likes: {
          hu: ["zab flat white", "gyapjúkabát", "kényes csönd", "kézzel írt bögre"],
          en: ["oat flat white", "wool coats", "gentle pauses", "crooked mugs"]
        },
        dislikes: {
          hu: ["404 hiba", "szarkazmus a kérdőívben", "hideg neonfény"],
          en: ["404 errors", "sarcasm in surveys", "harsh ceiling light"]
        },
        posts: [
          { hu: "a jólléti felmérés 4 perc. a csönd is visszajelzés :)", en: "the wellbeing survey takes 4 minutes. silence is feedback too :)", likes: 94, day: 1 },
          { hu: "szombat: egy kissé ferde váza és nyugalom.", en: "Saturday: one slightly crooked vase and quiet.", likes: 168, day: 5 }
        ],
        readings: [
          { hu: "kétszer is mosolygott a felmérés előtt. biztos emlékszik a nevemre.", en: "she smiled twice before the survey. she definitely remembers my name." }
        ],
        reality: [
          { hu: "{first} mindenkinek ugyanazt a két sárga szmájlit küldi. láttam a nyilvános csatornán.", en: "{first} sends the exact same two yellow smileys to everyone. saw it in #general." }
        ],
        coffee: { hu: "zab flat white", en: "oat flat white" }
      },
      {
        name: "Jonas Beck",
        first: "Jonas",
        role: { hu: "senior termékmenedzser", en: "senior product manager" },
        hobby: "fitness",
        faceSeed: 3,
        headline: {
          hu: "PM · falmászás + roadmap · néha offline",
          en: "PM · bouldering + roadmaps · occasionally offline"
        },
        likes: {
          hu: ["boulderezés", "kréta mindenhol", "jó eszpresszó", "késő esti git log"],
          en: ["bouldering", "chalk everywhere", "clean specs", "rainy walks"]
        },
        dislikes: {
          hu: ["péntek délutáni meeting", "fölösleges Excel fülek"],
          en: ["Friday 4pm meetings", "five-tab spreadsheets"]
        },
        posts: [
          { hu: "új 6B-s út a teremben. a kezem már nem létezik.", en: "new 6B route at the gym. my fingers no longer exist.", likes: 112, day: 2 },
          { hu: "visszatértem a szabiról, 400 olvasatlan Ping.", en: "back from PTO to 400 unread Pings.", likes: 89, day: 6 }
        ],
        readings: [
          { hu: "ha egyszer megveszem azt a mászócipőt, esetleg összefutunk a liftben.", en: "if I buy the climbing shoes, maybe I mention it in the lift." }
        ],
        reality: [
          { hu: "{first} a barátnője nevét mondta a helyemre a stand-upon. kétszer.", en: "{first} accidentally called me his girlfriend's name on stand-up. twice." }
        ],
        coffee: { hu: "filterkávé, feketén", en: "black filter coffee" }
      },
      {
        name: "Teo Marchetti",
        first: "Teo",
        role: { hu: "rendszermérnök", en: "systems engineer" },
        hobby: "music",
        faceSeed: 4,
        headline: {
          hu: "Infrastruktúra · régi rádiókat bütykölök · kávészűrő",
          en: "Infra · fixing old radios · quiet desk"
        },
        likes: {
          hu: ["régi tranzisztoros rádió", "analóg szinti", "csendes ebédidő", "eső"],
          en: ["old transistor radios", "tape loops", "quiet lunch", "rain"]
        },
        dislikes: {
          hu: ["nyílt iroda", "kötelező csapatépítő", "kérdezetlen hangjegyzet"],
          en: ["open plan", "icebreakers", "surprise voice notes"]
        },
        posts: [
          { hu: "1974-es rádió végre szól. csak egy csatorna, de szépen búg.", en: "1974 radio finally hums again. one station, warm static.", likes: 67, day: 1 },
          { hu: "elköltöztünk az új gépterembe. legalább ott nem fúj a klíma.", en: "moved desks near the server rack. at least nobody talks there.", likes: 43, day: 7 }
        ],
        readings: [
          { hu: "a 'thx' post-itet pont úgy tette le, hogy nekem nézzen.", en: "he angled the 'thx' post-it slightly towards my chair." }
        ],
        reality: [
          { hu: "{first} a saját jegyzetére írta a 'thx'-et, nem is az enyémre.", en: "{first} wrote the 'thx' for a courier. not even for my deck." }
        ],
        coffee: { hu: "kotyogós otthonról, termoszban", en: "moka pot in a dented thermos" }
      },
      {
        name: "Dana Okafor",
        first: "Dana",
        role: { hu: "stratégiai tanácsadó", en: "strategy lead" },
        hobby: "reading",
        faceSeed: 5,
        headline: {
          hu: "Háromdiás prezentációk · hajnali evezés · könyvkupac",
          en: "Three-slide decks · dawn rowing · unread stacks"
        },
        likes: {
          hu: ["tömör mondatok", "hajnali Duna", "keménytáblás regény", "erős tea"],
          en: ["three-slide decks", "dawn rowing", "hardcovers", "strong tea"]
        },
        dislikes: {
          hu: ["„mesélj egy sztorit” körkérdés", "Calibri"],
          en: ["filler adjectives", "Calibri"]
        },
        posts: [
          { hu: "nyitott az új lehetőségekre. senkinek nem szólt az irodában.", en: "open to new opportunities. she hasn't told anyone at work.", likes: 51, day: 4 }
        ],
        readings: [
          { hu: "megjegyezte, hogy a 4-es dia „tiszta volt”. három napig ebből élek.", en: "she said slide 4 was 'clean'. living on that for three days." }
        ],
        reality: [
          { hu: "{first} beadta a felmondását péntek délután. egy körlevéllel.", en: "{first} handed in her notice on Friday. one blind-cc email." }
        ],
        coffee: { hu: "fekete tea, tej nélkül", en: "black tea, no milk" }
      },
      {
        name: "Lotte Smit",
        first: "Lotte",
        role: { hu: "analitikai vezető", en: "analytics lead" },
        hobby: "fitness",
        faceSeed: 6,
        headline: {
          hu: "Adat + félmaraton · mindent mérek",
          en: "Data + half-marathons · tracking everything"
        },
        likes: {
          hu: ["reggeli 8 km", "tiszta KPI", "okosóra grafikon"],
          en: ["6am 8k", "clean KPIs", "pace charts"]
        },
        dislikes: {
          hu: ["becslés", "ködös határidők"],
          en: ["guessing", "vague deadlines"]
        },
        posts: [
          { hu: "új 10 km-es egyéni csúcs esőben.", en: "new 10k PB in the rain.", likes: 132, day: 2 }
        ],
        readings: [
          { hu: "megnézte a futós profilomat? nem, de majdnem.", en: "did she check my running log? no, almost." }
        ],
        reality: [
          { hu: "{first} más emeletre került a reorg után. sosem nézett rám a folyosón.", en: "{first} moved to another floor after the reorg. walked right past me." }
        ],
        coffee: { hu: "jeges americano télen is", en: "iced americano even in winter" }
      },
      {
        name: "Ruth Adeyemi",
        first: "Ruth",
        role: { hu: "pénzügy & rend", en: "operations & finance" },
        hobby: "organizing",
        faceSeed: 7,
        headline: {
          hu: "Költségvetés, rendszerezés, hétfői kórus",
          en: "Budgets, calm order, Monday choir"
        },
        likes: {
          hu: ["címkézőgép", "egyenes mappák", "többszólamú ének"],
          en: ["label makers", "flush folders", "choir rehearsal"]
        },
        dislikes: {
          hu: ["50 euró feletti nyugta", "szétszórt asztal"],
          en: ["unapproved receipts", "loose cables"]
        },
        posts: [
          { hu: "új költségstop: 50 euró felett jóváhagyás kell.", en: "budget freeze: nothing over €50 without sign-off.", likes: 14, day: 3 }
        ],
        readings: [
          { hu: "ha felcímkézem az összes dobozomat, egyszer tán megkérdezi honnan vettem.", en: "if I label every box neatly, maybe she'll notice." }
        ],
        reality: [
          { hu: "{first} rám se nézett a jóváhagyásnál. csak annyit mondott: „tétel 4-B”.", en: "{first} didn't even look up. just said 'line item 4-B'." }
        ],
        coffee: { hu: "kamillatea, saját bögrében", en: "chamomile in her own mug" }
      },
      {
        name: "Felix Brandt",
        first: "Felix",
        role: { hu: "client partner", en: "client partner" },
        hobby: "style",
        faceSeed: 8,
        headline: {
          hu: "Állandóan hívásban · nyakpánt · Synergo account",
          en: "Always on a call · lanyard · Synergo account"
        },
        likes: {
          hu: ["gyors egyeztetés", "jól szabott ing", "repülőtéri lounge"],
          en: ["quick syncs", "crisp collars", "airport lounges"]
        },
        dislikes: {
          hu: ["lassú wifi", "színtelen diák"],
          en: ["slow wifi", "dull decks"]
        },
        posts: [
          { hu: "három város, két nap, nulla kifogás.", en: "three cities, two days, zero excuses.", likes: 187, day: 1 }
        ],
        readings: [
          { hu: "négy másodpercig fogta a liftajtót. négy.", en: "he held the lift door for four seconds. four." }
        ],
        reality: [
          { hu: "{first} a liftben mindenkinek azt mondja, hogy 'szuper a szetted'.", en: "{first} says 'great collar' to literally everyone in the lift." }
        ],
        coffee: { hu: "espresso tonic, rohanva", en: "espresso tonic, walking" }
      }
    ],

    seedLines: [
      { hu: "„{word}.” még egyszer elolvastam.", en: "'{word}.' I read it again." },
      { hu: "„{word}.” egy kicsit túl sokáig néztem.", en: "'{word}.' I look at it a while." },
      { hu: "„{word}.” hmm. visszapörgettem.", en: "'{word}.' huh. scrolled back up." }
    ],
    fedLines: [
      { hu: "„{word}.” négyszer olvastam el.", en: "'{word}.' I read it four times." },
      { hu: "„{word}.” képernyőfotó. csak úgy.", en: "'{word}.' screenshot. for no reason." },
      { hu: "„{word}.” ettől jobb lett a napom. nem kéne.", en: "'{word}.' the day is better now. it shouldn't be." },
      { hu: "„{word}.” 14:07-kor jött. jó perc.", en: "'{word}.' sent at 14:07. a good minute." },
      { hu: "„{word}.” ment a jegyzetappba. hosszú a lista.", en: "'{word}.' into the notes app. long list." }
    ],
    coldLines: [
      { hu: "most nincs „{word}”. mit rontottam el?", en: "no '{word}' this time. what did I do?" },
      { hu: "csak ennyi. újraolvastam az üzenetem a pont miatt.", en: "just that. reread my message for the full stop." },
      { hu: "semmi melegség. három elmélet ebéd előtt.", en: "nothing warm. three theories before lunch." },
      { hu: "„ok”. olvasom az „ok”-ot, milyen hangszínben írhatta.", en: "'ok'. checking the 'ok' for a tone." }
    ],

    stayLate: {
      asks: [
        { hu: "18:00 van. {first} talán még ír.", en: "it's 18:00. {first} might still write." },
        { hu: "mindenki hazament. {first} pöttye még zöld.", en: "everyone's gone. {first}'s dot is still green." },
        { hu: "18:02. {first} egy másik csatornán gépel.", en: "18:02. {first} is typing in another channel." },
        { hu: "kiléphetnék. {first} még nem lépett ki.", en: "I could log off. {first} hasn't." }
      ],
      stayOutcomes: [
        { t: { hu: "{first} 18:04-kor kilépett. semmi üzenet.", en: "{first} logged off at 18:04. no message." }, m: -2, h: -1 },
        { t: { hu: "{first} bedobta a csapatba: „köszi mindenkinek!” benne vagyok a mindenkiben.", en: "{first} wrote in the channel: 'thanks all!' I count myself in." }, m: 2, h: 1 },
        { t: { hu: "{first} 19:12-kor lájkolta a reggeli üzenetem. végig azt néztem hazafelé.", en: "{first} reacted with a thumbs-up at 19:12. watched it the whole tram ride." }, m: 3, h: 2 },
        { t: { hu: "a takarító lekapcsolta a villanyt körülöttem. {first} egy órája offline volt.", en: "the cleaner switched the lights off around me. {first} had been offline an hour." }, m: -3, h: -1 },
        { t: { hu: "{first} a beszállító számát kérte. 9 mp alatt elküldtem. „köszi”.", en: "{first} asked for the vendor number. sent in nine seconds. 'thx'." }, m: 2, h: 2 }
      ],
      leaveOutcomes: [
        { hu: "kiléptem. a villamoson azért ránéztem.", en: "I logged off. checked on the tram anyway." },
        { hu: "kiléptem. 11 percig lefelé fordítva maradt a telefonom. rekord.", en: "logged off. phone stayed face down eleven minutes. a record." },
        { hu: "hazamentem. {first} nem írt semmit. semmiről nem maradtam le.", en: "went home. {first} posted nothing. missed nothing." }
      ]
    },

    pingThreads: [
      {
        id: "handover_jonas",
        day: 1,
        contact: "Hendrik Vos",
        role: { hu: "csoportvezető", en: "team lead" },
        toast: { hu: "gyors kérdés a Jonas-átadásról", en: "quick one on Jonas's handover" },
        rounds: [
          {
            in: { hu: "szia! gyors kérdés: át tudod venni Jonas projektjét, amíg szabin van? legenda lennél!", en: "hi! quick one: could you cover Jonas's project while he's off? you'd be a legend!" },
            calm: { hu: "átveszem, ha a Q3 jelentés átmegy jövő hétre. mindkettő nem fér bele.", en: "I can, if the Q3 report moves to next week. I can't do both by Friday." },
            fold: { hu: "persze, simán megoldom!", en: "sure, no problem!" },
            sharp: { hu: "ez a harmadik átadás idén. ki vesz le valamit a vállamról?", en: "that's the third handover this month. who takes something off my plate?" },
            ai: { hu: "Örömmel segítek! Átnézem a kapacitásomat és hamarosan visszajelzek.", en: "Happy to help! Let me review my bandwidth and circle back shortly." },
            after_calm: { hu: "korrekt. a jelentés átmegy 12-ére.", en: "fair. report moves to the 12th." },
            after_fold: { hu: "legenda! küldöm is a jegyzeteit", en: "legend! sending you his notes now" },
            after_sharp: { hu: "ne chatben vitassuk meg. 1:1 négykor?", en: "let's not do this in chat. 1:1 at 4?" },
            after_ai: { hu: "zseniális, köszi", en: "great thx" },
            kindOnFold: "legenda"
          },
          {
            in: { hu: "ja, és az ügyfél csütörtökre kéri a migrációs tervet jövő hét helyett", en: "also the client wants the migration plan Thursday instead of next week" },
            calm: { hu: "vázlat mehet csütörtökön. a véglegeshez kellenek Jonas jegyzetei.", en: "Thursday works for a draft. final needs Jonas's notes next week." },
            fold: { hu: "oké, valahogy megoldom", en: "ok, I'll make it work" },
            sharp: { hu: "akkor az ügyfél megvárja Jonast.", en: "then the client can wait for Jonas." },
            ai: { hu: "Értem! Eszerint priorizálok és folyamatosan tájékoztatlak.", en: "Understood! I'll prioritize accordingly and keep you posted." },
            after_calm: { hu: "rendben, írok nekik hogy csütörtök vázlat", en: "ok, I'll tell them draft Thursday" },
            after_fold: { hu: "tökéletes!", en: "perfect!" },
            after_sharp: { hu: "kicsit több rugalmasságra lenne szükségem.", en: "I need a bit more flexibility here." },
            after_ai: { hu: "k", en: "k" },
            kindOnFold: "tökéletes"
          }
        ]
      },
      {
        id: "slide_nine",
        day: 1,
        contact: "Mara Lind",
        role: { hu: "people & culture", en: "people & culture" },
        toast: { hu: "emlékeztető: pénteken zárul a felmérés", en: "reminder: survey closes Friday" },
        rounds: [
          {
            in: { hu: "szia! csak egy baráti emlékeztető: a jólléti kérdőív pénteken zárul :) csak 4 perc", en: "hi! friendly reminder the wellbeing survey closes Friday :) takes 4 minutes" },
            calm: { hu: "köszi. péntek reggel kitöltöm.", en: "thanks. I'll do it Friday morning." },
            fold: { hu: "máris csinálom!", en: "doing it right now!" },
            sharp: { hu: "akkor töltöm ki, ha lesz időm jól lenni.", en: "I'll do the wellbeing survey once I have time to be well." },
            ai: { hu: "Köszönöm az emlékeztetőt! Mielőbb kitöltöm.", en: "Thank you for the reminder! I'll complete it shortly." },
            after_calm: { hu: "szuper, köszi!", en: "great, thanks!" },
            after_fold: { hu: "zseniális vagy, köszi!!", en: "you're a star, thank you!!" },
            after_sharp: { hu: "ó. akarsz egy rövid beszélgetést? semmi nyomás", en: "oh. do you want a quick chat? no pressure" },
            after_ai: { hu: "köszönöm! :)", en: "thank you! :)" },
            kindOnFold: "csillag vagy"
          }
        ]
      },
      {
        id: "radio_fav",
        day: 2,
        contact: "Teo Marchetti",
        role: { hu: "rendszermérnök", en: "systems engineer" },
        toast: { hu: "van egy felesleges USB kábeled?", en: "spare usb cable?" },
        rounds: [
          {
            in: { hu: "szia, a szerverasztalnál maradt a hosszabbítóm. megvan esetleg a táskád mellett egy extra?", en: "hey, left my adapter by the rack. spare one by your desk?" },
            calm: { hu: "ott van a fiók tetején. nyugodtan vedd el.", en: "top drawer. take it." },
            fold: { hu: "mindjárt odaviszem a 4. emeletre!", en: "I'll walk it over right now!" },
            sharp: { hu: "az IT szekrényben van négy.", en: "there are four in the IT cupboard." },
            ai: { hu: "Szia! Ellenőrzöm az eszközkészletemet és jelzek.", en: "Hi! I'll check my supplies and follow up." },
            after_calm: { hu: "köszi. életmentő.", en: "thx. lifesaver." },
            after_fold: { hu: "ú, köszi, tényleg életmentő!", en: "oh thx, seriously a lifesaver!" },
            after_sharp: { hu: "ja, bocs.", en: "yeah sorry." },
            after_ai: { hu: "oké, mindegy", en: "nvm got one" },
            kindOnFold: "életmentő",
            kindOnCalm: "köszi"
          }
        ]
      },
      {
        id: "reorg_whispers",
        day: 4,
        contact: "Dana Okafor",
        role: { hu: "stratégiai tanácsadó", en: "strategy lead" },
        toast: { hu: "hallottad a reorgot?", en: "did you hear about the reorg?" },
        crushVariant: {
          hu: "(úgy tűnik, {first} másik emeletre kerül. ez a valódi hír.)",
          en: "(apparently {first} moves to another floor. that's the real news.)"
        },
        rounds: [
          {
            in: { hu: "most jöttem ki a vezetőiről. két csapatot összevonnak. a tiéd is köztük van.", en: "just out of leadership. two teams are merging. yours is one of them." },
            calm: { hu: "köszi hogy szóltál. megvárom a hivatalos diát.", en: "thanks for telling me. I'll wait for the official slide." },
            fold: { hu: "te jó ég, mit mondtak? segítsek valami összefoglalóval?", en: "oh no, what did they say? need me to draft anything?" },
            sharp: { hu: "nyilván már megint két hónap káosz jön.", en: "obviously two more months of arrows on slides." },
            ai: { hu: "Köszönöm a frissítést! Nyitottan állok a változásokhoz.", en: "Thanks for the update! Looking forward to embracing change." },
            after_calm: { hu: "pont jó hozzáállás.", en: "spot on." },
            after_fold: { hu: "pihenj, ma már ne csinálj több diát.", en: "rest. don't build another deck today." },
            after_sharp: { hu: "sajnos pontosan.", en: "sadly, yes." },
            after_ai: { hu: "…oké.", en: "...ok." },
            kindOnCalm: "pont jó"
          }
        ]
      },
      {
        id: "sabine_gone",
        day: 6,
        contact: "Ruth Adeyemi",
        role: { hu: "pénzügy & rend", en: "operations & finance" },
        toast: { hu: "Sabine már nem lesz hétfőn", en: "Sabine won't be here Monday" },
        crushVariant: {
          hu: "(lehetett volna {first} is. akkor nem maradt volna itt semmi.)",
          en: "(it could have been {first}. I'd have had nothing left here.)"
        },
        rounds: [
          {
            in: { hu: "Sabine ma elköszönt. a költségstop része. átveszed a számlázási mappáját?", en: "Sabine left today. cost-saving review. can you take her invoicing folder?" },
            calm: { hu: "átveszem, ha leírjuk melyik határidő csúszik helyette.", en: "I'll take it if we write down what drops off." },
            fold: { hu: "rendben, persze. nagyon sajnálom őt.", en: "ok, sure. I'm really sorry about Sabine." },
            sharp: { hu: "elvettél egy embert és nem vettél el egy feladatot sem.", en: "you cut a person and didn't cut a single task." },
            ai: { hu: "Köszönöm az információt! Gondoskodom a zökkenőmentes átmenetről.", en: "Thank you! I'll ensure a seamless transition." },
            after_calm: { hu: "rendben, hétfőn ránézünk.", en: "fair, Monday morning." },
            after_fold: { hu: "köszi. tényleg sokat segít.", en: "thanks. really helps." },
            after_sharp: { hu: "nem én hoztam a döntést.", en: "I didn't make the call." },
            after_ai: { hu: "köszönöm.", en: "noted." },
            kindOnFold: "köszi"
          }
        ]
      },
      {
        id: "lisbon_rumor",
        day: 9,
        contact: "Felix Brandt",
        role: { hu: "client partner", en: "client partner" },
        toast: { hu: "lisszaboni kick-off jövő héten", en: "Lisbon kick-off next week" },
        crushVariant: {
          hu: "(Lisszabon. repülőjegy. {first} nevét látom a résztvevők között.)",
          en: "(Lisbon. flights. I see {first}'s name on the invite.)"
        },
        rounds: [
          {
            in: { hu: "hallottad? kettőt küldenek ki a lisszaboni hubba. lehet te is benne vagy a listán!", en: "did you hear? two people are relocating to the Lisbon hub. might be on the table!" },
            calm: { hu: "köszi, ha komoly, küldjék el írásban.", en: "thanks. if it's real, send it in writing." },
            fold: { hu: "wow!! nagyon örülnék, bármit megcsinálok addig!", en: "wow!! I'd love that, I'll prep everything this week!" },
            sharp: { hu: "nem megyek sehova két ingyen kávéért.", en: "I'm not moving cities for a balcony coffee." },
            ai: { hu: "Izgalmas lehetőség! Örömmel megfontolom.", en: "Exciting opportunity! Happy to explore synergies." },
            after_calm: { hu: "korrekt. jövő héten tisztul.", en: "fair. clearer next week." },
            after_fold: { hu: "király vagy! péntekig tartjuk a ritmust.", en: "brilliant! keep the pace up till Friday." },
            after_sharp: { hu: "csak bedobtam, nyugi.", en: "just floating it, chill." },
            after_ai: { hu: "szuper", en: "great" },
            kindOnFold: "király"
          }
        ]
      },
      {
        id: "boulder_chat",
        day: 3,
        contact: "Jonas Beck",
        role: { hu: "senior termékmenedzser", en: "senior product manager" },
        toast: { hu: "egy gyors spec-átnézés?", en: "quick spec look?" },
        rounds: [
          {
            in: { hu: "szia, rá tudsz nézni a 3. bekezdésre? valami furán hangzik benne.", en: "hey, can you glance at paragraph 3? feels off." },
            calm: { hu: "két helyen ismétli önmagát. kihúztam a felesleget.", en: "repeats itself twice. cut the fluff." },
            fold: { hu: "teljesen újraírtam az egészet és színeztem hozzá egy táblát!", en: "rewrote the whole section and added a table!" },
            sharp: { hu: "jó lesz az így, küldd el.", en: "it's fine, just send it." },
            ai: { hu: "Áttekintem a dokumentumot és optimalizálom a szöveget.", en: "Reviewing and optimizing the copy now." },
            after_calm: { hu: "pont jó. köszi.", en: "spot on. thx." },
            after_fold: { hu: "zseniális vagy, komolyan!", en: "you're brilliant, seriously!" },
            after_sharp: { hu: "oké…", en: "ok..." },
            after_ai: { hu: "köszi", en: "thx" },
            kindOnFold: "zseniális",
            kindOnCalm: "pont jó"
          }
        ]
      },
      {
        id: "pb_check",
        day: 5,
        contact: "Lotte Smit",
        role: { hu: "analitikai vezető", en: "analytics lead" },
        toast: { hu: "a pénteki dashboard számai", en: "Friday dashboard numbers" },
        rounds: [
          {
            in: { hu: "szia, a konverzió 0,4%-kal elcsúszott. rá tudsz nézni ebéd előtt?", en: "hi, conversion shifted 0.4%. can you check before lunch?" },
            calm: { hu: "ebéd után nézem, most a napi zárást csinálom.", en: "after lunch. doing the daily close now." },
            fold: { hu: "kihagyom az ebédet, máris megnézem!", en: "skipping lunch, looking now!" },
            sharp: { hu: "ez a marketing szűrője, nem az enyém.", en: "that's marketing's filter, not mine." },
            ai: { hu: "Természetesen, prioritásként kezelem az anomáliát.", en: "Certainly, prioritizing the anomaly now." },
            after_calm: { hu: "oké, 13:30 jó.", en: "ok, 13:30 works." },
            after_fold: { hu: "szuper, köszi!", en: "great, thanks!" },
            after_sharp: { hu: "ok, szólok nekik.", en: "ok, pinging them." },
            after_ai: { hu: "köszi", en: "thx" },
            kindOnFold: "szuper"
          }
        ]
      }
    ],

    postboxMails: [
      {
        id: "saturday_sync",
        day: 1,
        from: "Hendrik Vos",
        subject: { hu: "Szombat, egy gyors szinkron?", en: "Saturday, quick sync?" },
        body: {
          hu: "Szia! Az ügyfél előrehozta a review-t. Be tudsz ugrani szombaton 10:00-kor egy gyors hívásra? Max 30 perc. Köszi! H",
          en: "Hi, the client moved the review up. Could you join a quick sync Saturday 10:00? 30 min max. Thanks! H"
        },
        draft: {
          hu: "Szia Hendrik, szombaton nem tudok. Péntek 16:00 jó, vagy hétfő reggel elsőként. Ha kell valami anyag, péntek délig átküldöm.",
          en: "Hi Hendrik, I can't do Saturday. Friday 16:00 works, or Monday first thing. I'll send any notes by Friday noon."
        },
        draft_hedged: {
          hu: "Szia Hendrik, bocsánat, a szombat picit necces, de ha nagyon kell, egy rövidet talán bevállalok… szólj nyugodtan!",
          en: "Hi Hendrik, sorry, Saturday is a bit tricky? If really needed I could maybe do a short call, just let me know!"
        },
        ai: {
          hu: "Kedves Hendrik! Teljes mértékben megértem a sürgősséget. Szívesen keresek mindenki számára megfelelő időpontot a csapat támogatására.",
          en: "Hi Hendrik, Thank you for reaching out! I completely understand the urgency and am happy to support the team however needed."
        },
        reply_own: { hu: "oké, akkor péntek 16:00. köszi.", en: "ok, Friday 16:00 then. thanks." },
        reply_hedged: { hu: "semmi gond! akkor szombat 9:30, tényleg csak 20 perc", en: "no worries! Saturday 9:30 then, really just 20 min" },
        reply_ai: { hu: "Szuper, szombat! Meghívó elküldve.", en: "Great, Saturday it is! Invite sent." },
        debt_hedged: 4,
        debt_ai: 7,
        kindOnAi: "szuper"
      },
      {
        id: "deck_story",
        day: 2,
        from: "Dana Okafor",
        subject: { hu: "A Q3-as diák története", en: "Your Q3 slides" },
        body: {
          hu: "Szia, köszi a prezentációt. Át tudnád úgy írni, hogy 'több sztorit meséljen el'? Ma ha lehet. D.",
          en: "Hi, thanks for the deck. Could you restructure it so it tells more of a story? Today if possible. D."
        },
        draft: {
          hu: "Szia Dana, megcsinálom. Melyik rész nem működött? Holnap 11-re átküldöm az új verziót.",
          en: "Hi Dana, I can do that. Which part felt flat? You'll have a new version tomorrow at 11."
        },
        draft_hedged: {
          hu: "Szia Dana, ne haragudj hogy nem olyan lett! Megpróbálom ma átgyúrni, remélem jó lesz.",
          en: "Hi Dana, so sorry it wasn't what you needed! I'll try to rework it today."
        },
        ai: {
          hu: "Kedves Dana! Hálásan köszönöm az értékes visszajelzést! Haladéktalanul kialakítok egy lenyűgöző narratívát.",
          en: "Hi Dana, Thank you for the valuable feedback! I will craft a compelling narrative as soon as possible."
        },
        reply_own: { hu: "a 4–7. dia túl lista-szerű. holnap 11 jó.", en: "slides 4 to 7 feel like a list. tomorrow 11 is fine." },
        reply_hedged: { hu: "ma nagyon jó lenne, köszi", en: "today would be great, thx" },
        reply_ai: { hu: "Köszi. Ma kérem.", en: "Thanks. Today please." },
        debt_hedged: 3,
        debt_ai: 5
      },
      {
        id: "budget_freeze",
        day: 4,
        from: "Ruth Adeyemi",
        subject: { hu: "Költségstop, azonnali hatállyal", en: "Budget freeze, effective now" },
        body: {
          hu: "Kedves Mindenki! Azonnali hatállyal: €50 felett semmilyen beszerzés nincs jóváhagyás nélkül. Ideértve a monitorokat és a székeket is.",
          en: "Hello all, effective immediately: no purchases above €50 without approval. This includes monitors and chairs."
        },
        draft: {
          hu: "Szia Ruth, a monitorkart még a stop előtt jóváhagyták. Az érvényben marad?",
          en: "Hi Ruth, my monitor arm was approved before the freeze. Does that still stand?"
        },
        draft_hedged: {
          hu: "Szia Ruth, bocsánat a zavarásért, csak egy kis kérdés: a régiekre is vonatkozik?",
          en: "Hi Ruth, sorry to bother you, quick question: does it apply to older tickets too?"
        },
        ai: {
          hu: "Kedves Ruth! Teljes mértékben támogatom a költséghatékonysági intézkedéseket!",
          en: "Hi Ruth, I fully support these cost-saving measures! Best regards."
        },
        reply_own: { hu: "igen, küldd át a ticket számot.", en: "yes, send the ticket number." },
        reply_hedged: { hu: "kérvényezd újra a portálon.", en: "re-submit on the portal." },
        reply_ai: { hu: "", en: "" },
        debt_hedged: 2,
        debt_ai: 3
      },
      {
        id: "farewell_card",
        day: 11,
        from: "Mara Lind",
        subject: { hu: "Búcsúkártya (Lisszabon)", en: "Farewell card (Lisbon)" },
        body: {
          hu: "Sziasztok! Kérlek írjatok egy pár kedves sort a kártyába péntekig! Ne maradjon üres hely :)",
          en: "Hi all! Please sign the farewell card before Friday! Don't leave empty boxes :)"
        },
        draft: {
          hu: "Köszi a közös munkát, sok sikert Lisszabonban!",
          en: "Thanks for working together, wishing you all the best in Lisbon!"
        },
        draft_hedged: {
          hu: "Hiányozni fogsz!! Sosem felejtem el azt a keddi kávét… vagyis jó utat!",
          en: "We'll miss you SO much!! Never forgetting that Tuesday coffee... safe travels!"
        },
        ai: {
          hu: "Inspiráló utazás volt veled dolgozni! Kívánunk sok sikert a következő fejezethez!",
          en: "It's been inspiring collaborating with you! Best wishes for this exciting next chapter!"
        },
        reply_own: { hu: "köszi, megjött!", en: "thanks, added!" },
        reply_hedged: { hu: "ó, ez nagyon édes. ráírtam a lap szélére.", en: "oh sweet. tucked it in the margin." },
        reply_ai: { hu: "köszi! :)", en: "thanks! :)" },
        debt_hedged: 3,
        debt_ai: 1
      }
    ],

    meetings: [
      {
        id: "standup",
        title: { hu: "Napi Stand-up", en: "Daily Stand-up" },
        key: 2,
        cast: ["Hendrik Vos", "Jonas Beck", "Teo Marchetti", "Dana Okafor"],
        slides: [
          { who: "Hendrik Vos", diagram: "chart_up", title: { hu: "FÓKUSZ & RITMUS", en: "FOCUS & MOMENTUM" }, bullets: { hu: ["• energia: magas", "• prioritás-szinkron", "• gyors kör"], en: ["• energy: high", "• aligning priorities", "• quick round"] }, caption: { hu: "mindenki egy szóval mondja el, milyen állapotban van a hétfő.", en: "everyone give me one word for your Monday." } },
          { who: "Jonas Beck", diagram: "arrows_circle", title: { hu: "BLOKKOLÓK", en: "BLOCKERS" }, bullets: { hu: ["• várunk a jogi körre", "• v2.4 majdnem kész"], en: ["• waiting on legal", "• v2.4 mostly done"] }, caption: { hu: "tegnap végig ticketeket zártam, ma ugyanaz csak kékben.", en: "yesterday I closed tickets. today same tickets, blue." } },
          { who: "Hendrik Vos", diagram: "pyramid", title: { hu: "GAZDASÁGI ÁTTEKINTÉS", en: "OWNERSHIP" }, bullets: { hu: ["• Synergo határidő: péntek", "• gazda: te?"], en: ["• Synergo deadline: Friday", "• owner: you?"] }, caption: { hu: "csak gyorsan: ki viszi be péntekig a Synergo összevetést?", en: "real quick: who owns the Synergo sheet before Friday?" } },
          { who: "Dana Okafor", diagram: "org_maze", title: { hu: "KÖVETKEZŐ LÉPÉS", en: "NEXT STEPS" }, bullets: { hu: ["• offline folytatjuk", "• még egy meghívó jön"], en: ["• take this offline", "• another invite coming"] }, caption: { hu: "szuper kör, két percet visszaadok a naptáratokból.", en: "great stand-up. giving you two minutes back." } }
        ],
        missedAsk: { who: "Hendrik Vos", line: { hu: "ahogy a stand-upon megbeszéltük — péntekig nálad a Synergo tábla.", en: "as discussed in stand-up — you own the Synergo sheet by Friday." }, debt: 5 }
      },
      {
        id: "all_hands",
        title: { hu: "A Következő Fejezetünk", en: "Our Next Chapter" },
        key: 2,
        cast: ["Hendrik Vos", "Mara Lind", "Ruth Adeyemi", "Felix Brandt"],
        slides: [
          { who: "Hendrik Vos", diagram: "chart_up", title: { hu: "Q3: CSÚCSFORMÁBAN", en: "Q3: RECORD VELOCITY" }, bullets: { hu: ["• +14% szinergia", "• kevesebb kávé, több cél"], en: ["• +14% synergy", "• leaner teams, bolder goals"] }, caption: { hu: "köszönjük, hogy rugalmasak maradtatok a turbulens negyedévben.", en: "thank you for staying agile during a shifting quarter." } },
          { who: "Mara Lind", diagram: "pyramid", title: { hu: "EMBEREK ELŐBB", en: "PEOPLE FIRST" }, bullets: { hu: ["• új szlogen a falra", "• kitölthető jólléti űrlap"], en: ["• new lobby slogan", "• optional wellbeing check-in"] }, caption: { hu: "a jóllét mindannyiunk közös feladata. főleg délután 6 után.", en: "wellbeing is a shared journey. especially after 6pm." } },
          { who: "Ruth Adeyemi", diagram: "org_maze", title: { hu: "ÚJ CSAPATSZERKEZET", en: "RESTRUCTURE MAP" }, bullets: { hu: ["• 4 nyíl körbe-körbe", "• pénteken prezentálod a csomagod"], en: ["• 4 arrows going nowhere", "• present your audit Friday"] }, caption: { hu: "ahogy látjátok az ábrán, te és a csapatod átveszitek a leltárat.", en: "as shown here, you're taking over the vendor audit." } },
          { who: "Felix Brandt", diagram: "arrows_circle", title: { hu: "KÉRDÉSEK?", en: "ANY QUESTIONS?" }, bullets: { hu: ["• (csend)", "• (három mikrofon kikapcsolva)"], en: ["• (silence)", "• (three mics stay muted)"] }, caption: { hu: "ha nincs kérdés, zárjuk is. nagyon izgalmas idők!", en: "no questions? amazing. very exciting times ahead!" } }
        ],
        missedAsk: { who: "Ruth Adeyemi", line: { hu: "ahogy az all-handsen elhangzott: a pénteki leltár a tied.", en: "as discussed in all-hands: the vendor audit is yours Friday." }, debt: 7 }
      },
      {
        id: "synergo_call",
        title: { hu: "Synergo Szinkron", en: "Synergo Alignment" },
        key: 1,
        cast: ["Felix Brandt", "Lotte Smit", "Dana Okafor", "Teo Marchetti"],
        slides: [
          { who: "Felix Brandt", diagram: "chart_up", title: { hu: "SZINERGO VÍZIÓ", en: "SYNERGO VISION" }, bullets: { hu: ["• több szín a diákra", "• kevesebb kérdés"], en: ["• louder colors", "• fewer questions"] }, caption: { hu: "az ügyfél azt mondta, hogy 'dinamikusabbra' vágyik.", en: "the client said they want it to feel more 'alive'." } },
          { who: "Lotte Smit", diagram: "arrows_circle", title: { hu: "SZÁMOK", en: "THE NUMBERS" }, bullets: { hu: ["• +0,4% eltérés", "• valaki vágja újra a CSV-t"], en: ["• 0.4% mismatch", "• someone rerun the CSV"] }, caption: { hu: "nem gond, csak gyorsan ellenőrizd le ma estig a nyers adatokat.", en: "no stress, just check the raw export tonight please." } },
          { who: "Dana Okafor", diagram: "pyramid", title: { hu: "NARRATÍVA", en: "STORY ARC" }, bullets: { hu: ["• 3 dia elég", "• de legyen 18"], en: ["• 3 slides max", "• actually make it 18"] }, caption: { hu: "a lényeg, hogy mindenki érezze benne az ívet.", en: "just make sure everyone feels the narrative arc." } },
          { who: "Teo Marchetti", diagram: "org_maze", title: { hu: "BIZTONSÁG", en: "INFRA CHECK" }, bullets: { hu: ["• még fut a régi szerver", "• ne nyomj rá semmire"], en: ["• old server still humming", "• don't touch it"] }, caption: { hu: "megyünk tovább. pénteken újra ugyanitt.", en: "cool. same call Friday." } }
        ],
        missedAsk: { who: "Lotte Smit", line: { hu: "ahogy a Synergo hívásban volt — ma estig várom a nyers CSV-t.", en: "as discussed on the Synergo call — need the raw CSV tonight." }, debt: 6 }
      }
    ],

    meetingCueLines: [
      { hu: "várj… most {who} mondta ki a nevem?", en: "wait. did {who} just say my name?" },
      { hu: "hoppá — mintha az én nevem hangzott volna el.", en: "oh — pretty sure that was my name." },
      { hu: "„és akkor…” — ez rám vonatkozott?", en: "'and so...' — was that aimed at me?" }
    ],

    meetingGlimmers: [
      { hu: "mosolygott a poénomon a kis ablakban. elmentettem.", en: "they smiled at my joke in the tiny tile. saved it." },
      { hu: "bólintott, amikor hozzászóltam. egész nap erre gondolok.", en: "they nodded when I spoke. living off that all afternoon." },
      { hu: "egy pillanatra kinézett a kamerából, és mintha rám figyelt volna.", en: "they paused typing while I talked. felt like a scene." },
      { hu: "pont ugyanazt a színt vette fel ma, mint én múlt héten.", en: "wore the exact same colour I wore last week." }
    ],

    daydreams: [
      {
        id: "espresso",
        minHeat: 0,
        title: { hu: "1. a konyhai kávégép", en: "1. the kitchen espresso machine" },
        setup: {
          hu: "csörömpöl a gép. rajtad kívül csak ő van ott. két bögre, egy adag tejhab. a meeting még megy a fülhallgatódban.",
          en: "the machine rattles. just you and them. two mugs, one splash of oat milk. the call is still droning in one earbud."
        },
        choices: [
          {
            label: { hu: "odaadom a jobbik bögrét", en: "hand them the good mug" },
            outcome: { hu: "„köszi” — és négy másodpercig nézzük a tejszínhabot. elég szép csend.", en: "'thanks' — and for four seconds we watch the steam. quiet feels huge." },
            mood: 6, heat: 1
          },
          {
            label: { hu: "viccelek a meetinggel", en: "make a dry joke about the slide" },
            outcome: { hu: "nevet. olyan nevetés, amiből én még két hétig élek. a kávé kifut.", en: "they laugh. the kind I live off for two weeks. the coffee overflows." },
            mood: 8, heat: 2
          }
        ]
      },
      {
        id: "awning",
        minHeat: 1,
        title: { hu: "2. zápor a bejáratnál", en: "2. sudden rain under the awning" },
        setup: {
          hu: "17:45. leszakad az ég az irodaház előtt. egyikőtöknél sincs ernyő. túl közel állunk a szélhez.",
          en: "17:45. sky breaks outside the lobby. neither of you has an umbrella. the awning is very narrow."
        },
        choices: [
          {
            label: { hu: "megosztom a sálam", en: "offer half the scarf" },
            outcome: { hu: "„kösz, nem fázom” — de mégis maradunk még tíz percet. a cipőm beázik.", en: "'I'm fine' — but neither of us moves for ten minutes. shoes soaked." },
            mood: 7, heat: 2
          },
          {
            label: { hu: "nevetve berohanunk az aluljáróba", en: "run laughing to the tram stop" },
            outcome: { hu: "szépen elmosódik az egész iroda mögöttünk. mintha egy film vége lenne.", en: "the office blurs out behind us. feels like credits rolling." },
            mood: 9, heat: 2
          }
        ]
      },
      {
        id: "tram",
        minHeat: 2,
        title: { hu: "3. éjszakai villamos", en: "3. night tram #4" },
        setup: {
          hu: "kettős ülés hátul. sárga neon, párás ablak. egy fülhallgatót kettéosztunk. az ő vállánál sötétebb az éjszaka.",
          en: "two seats at the back. yellow streetlamps, fogged glass. sharing one pair of headphones. city lights smear past."
        },
        choices: [
          {
            label: { hu: "nem szólok, csak nézem az ablakot", en: "say nothing, watch the reflection" },
            outcome: { hu: "néha a csendes verzió a legveszélyesebb. a végállomáson túl megyek.", en: "the quiet version is always the most dangerous. I ride past my stop." },
            mood: 8, heat: 2
          },
          {
            label: { hu: "megmutatom a kedvenc számom", en: "play my favourite track" },
            outcome: { hu: "„tényleg jó” — visszajátszatja. az egész fejhallgatós ízlésem megtért.", en: "'wait, this is good' — they replay it. my entire personality justified." },
            mood: 10, heat: 3
          }
        ]
      },
      {
        id: "bar",
        minHeat: 3,
        title: { hu: "4. a sarokbár, csütörtök", en: "4. the corner bar, Thursday" },
        setup: {
          hu: "mindenki más már elment. egy gyertya, két félig üres pohár, és a főnököt utánozzuk halkan.",
          en: "everyone else went home. one stubby candle, two half glasses, whispering impressions of the boss."
        },
        choices: [
          {
            label: { hu: "elmondom, mit gondolok valójában", en: "tell them what I actually think" },
            outcome: { hu: "nem is tűnök furának. sőt. mondjuk a valóságban sosem ültünk itt.", en: "I don't sound weird at all. of course, we've never actually been here." },
            mood: 10, heat: 2
          },
          {
            label: { hu: "kérdezek még egy kört", en: "order one more round" },
            outcome: { hu: "túl jó este. a csengő közben a fülhallgatómban pörög.", en: "too good an evening. meanwhile my boss says my name twice on the call." },
            mood: 11, heat: 3
          }
        ]
      },
      {
        id: "kitchen",
        minHeat: 4,
        title: { hu: "5. apró konyha, fokhagymás tészta", en: "5. tiny kitchen, garlic pasta" },
        setup: {
          hu: "a szűk pulton gőzölög a lábos. ő szeleteli a citromot. a konyhapulton nincs hely a kupacnak.",
          en: "a pot steams on a tiny stove. they slice the lemon. in this version there is no heap anywhere in the flat."
        },
        choices: [
          {
            label: { hu: "leülök a konyhapultra", en: "perch on the counter" },
            outcome: { hu: "ilyen melegnek kellene lennie egy keddnek. kint meg még mindig a spreadsheet van.", en: "Tuesdays should feel like this. outside the window it's still a spreadsheet." },
            mood: 11, heat: 3
          },
          {
            label: { hu: "elmosogatok míg fő a víz", en: "do the dishes while it boils" },
            outcome: { hu: "„tök jó együtt főzni” — mondja valaki, akivel egyszer cseréltem PDF-et.", en: "'nice cooking with you' — says a person I once sent a PDF to." },
            mood: 9, heat: 2
          }
        ]
      },
      {
        id: "balcony",
        minHeat: 6,
        title: { hu: "6. lisszaboni erkély", en: "6. the Lisbon balcony" },
        setup: {
          hu: "két kávé a vaskorláton. narancssárga naplemente a tenger felett. itt nincs Synergo.",
          en: "two coffees on the iron rail. orange sunset over the bay. nobody here has ever said 'synergy'."
        },
        choices: [
          {
            label: { hu: "megnézem a telefont", en: "glimpse at my phone" },
            outcome: { hu: "nem, ezt a jelenetet most elrontja a Slack hangja. becsukom.", en: "no. the ping ruins the sea. I drop it face down." },
            mood: 10, heat: 2
          },
          {
            label: { hu: "csak itt maradok", en: "just stay right there" },
            outcome: { hu: "maradtam két egész percig egy olyan városban, ahol nem is vagyok.", en: "I stayed two whole minutes in a city I've never visited." },
            mood: 13, heat: 3
          }
        ]
      },
      {
        id: "toast",
        minHeat: 7,
        title: { hu: "7. az esküvői pohárköszöntő", en: "7. someone's wedding toast" },
        setup: {
          hu: "koccinthattok egy ismeretlen barát esküvőjén. ő feláll beszédet mondani, de előtte rám néz.",
          en: "a friend's wedding we were both invited to. they stand to give a toast, glance at me first."
        },
        choices: [
          {
            label: { hu: "elmosolyodom a tömegből", en: "smile back from the table" },
            outcome: { hu: "annyira éles a kép, hogy már kínos visszajönni a 'Q3 költség' diához.", en: "so vivid it hurts landing back on the Q3 cost diagram." },
            mood: 13, heat: 4
          },
          {
            label: { hu: "belecsípem a kezem", en: "pinch my wrist gently" },
            outcome: { hu: "oké, ez már nagyon elszállt. még jó, hogy csak 14:12 van.", en: "okay, that one went far. good thing it's only 14:12." },
            mood: 6, heat: 1
          }
        ]
      },
      {
        id: "flat",
        minHeat: 8,
        title: { hu: "8. a napos lakás", en: "8. the flat with morning light" },
        setup: {
          hu: "üres parketta, nagy ablak, reggeli napfény. „itt elfér a könyvespolcod” — hallom. a kupacnak sincs semmi súlya.",
          en: "bare floorboards, big window, morning light. 'your bookshelf fits there' — I hear. not a single box left unopened."
        },
        choices: [
          {
            label: { hu: "megtervezem, hova kerül a lámpa", en: "picture where the lamp goes" },
            outcome: { hu: "elég. már három utcával arrébb lakom a fejemben.", en: "enough. I live three streets away inside my own head." },
            mood: 14, heat: 4
          },
          {
            label: { hu: "kinyitom a szemem", en: "open my eyes" },
            outcome: { hu: "még mindig a szürke monitor előtt ülök. a lámpának még mindig nincs dobozán kívüli élete.", en: "still at the grey monitor. the lamp is still inside its box." },
            mood: 4, heat: -1
          }
        ]
      }
    ],

    hobbies: [
      {
        id: "reading",
        name: { hu: "olvasás", en: "reading" },
        gear: { name: { hu: "éles-szélű díszkiadás", en: "sprayed-edge hardcovers" }, price: 64, item: "book" },
        stages: [
          { name: { hu: "ebédszüneti fejezet", en: "chapter at lunch" }, small: { hu: "egy fejezet a padon. húsz perc csönd.", en: "a chapter on the bench. twenty quiet minutes." }, deep: { hu: "túlolvastam az ebédidőt. megérte.", en: "read past lunch. worth it." } },
          { name: { hu: "heti egy könyv", en: "a book a week" }, small: { hu: "pár oldal a villamoson. elég is.", en: "a few pages on the tram. enough." }, deep: { hu: "listám van. 40 könyv.", en: "I have a list now. forty books." } },
          { name: { hu: "olvasónapló", en: "reading spreadsheet" }, small: { hu: "beírtam a fejezetet, 4 csillag.", en: "logged the chapter. four stars." }, deep: { hu: "színkódoltam műfaj szerint. kevesebbet olvasok, de szép.", en: "colour-coded by genre. read less, looks great." } },
          { name: { hu: "saját regényvázlat", en: "outlining my novel" }, small: { hu: "olvastam kicsit, de lógásnak tűnt.", en: "read a little. felt like slacking." }, deep: { hu: "megírom az első fejezetet. ha kész, megemlítem a stand-upon.", en: "if I finish chapter one, I can mention it at stand-up." } },
          { name: { hu: "regény, hajnali 2-kor", en: "the novel, at 2am" }, small: { hu: "megnyitottam a fájlt, bezártam.", en: "opened the doc, closed the doc." }, deep: { hu: "02:40. az első mondat kilencedszer.", en: "02:40. first line, ninth draft." } }
        ],
        mineLine: { hu: "megint olvastam a padon. csak magamnak. még mindig jó.", en: "read a chapter on the bench. just for me. still good." },
        collapseLine: { hu: "a díszkiadások valakinek szóltak, aki sosem kérdezett rájuk.", en: "the special editions were for someone who never asked." }
      },
      {
        id: "style",
        name: { hu: "stílus", en: "style" },
        gear: { name: { hu: "Stompwell bakancs", en: "Stompwell boots" }, price: 78, item: "boots" },
        stages: [
          { name: { hu: "egy jó kabát", en: "one good coat" }, small: { hu: "kivasaltam a gallért. jobban érzem magam.", en: "ironed the collar. feels sharper." }, deep: { hu: "rendet raktam a szekrényben.", en: "sorted the whole rack." } },
          { name: { hu: "kapszula tábla", en: "outfit board" }, small: { hu: "két alapdarab összerakva.", en: "two outfits picked for the week." }, deep: { hu: "ha hétfőn ebben megyek be, tán észreveszi.", en: "Monday. they'll notice the coat." } },
          { name: { hu: "Stompwell bakancs", en: "the boots phase" }, small: { hu: "kifényesítettem. szép.", en: "buffed the toe. crisp." }, deep: { hu: "egész este a Stompwell véleményeket olvastam.", en: "read Stompwell reviews all night." } },
          { name: { hu: "tükörszelfi fény", en: "ring-light checks" }, small: { hu: "egy fotó, aztán eltettem.", en: "one check, phone down." }, deep: { hu: "11 fotó, mind ugyanaz. 'hátha' ruha.", en: "eleven takes of nothing. just in case." } },
          { name: { hu: "hajnali ruha-krizis", en: "2am wardrobe spiral" }, small: { hu: "nincs semmi, amit felvegyek.", en: "nothing to wear." }, deep: { hu: "tele a szék ruhával, üres a fejem.", en: "chair full of clothes, head empty." } }
        ],
        mineLine: { hu: "fölvettem a bakancsot. csak mert kényelmes. ennyi.", en: "wore the boots anyway. just because they're dry. still good." },
        collapseLine: { hu: "a bakancs egy olyan hétfőre várt, ami sosem jött el.", en: "the boots waited for a Monday that never came." }
      },
      {
        id: "fitness",
        name: { hu: "mozgás", en: "lifting" },
        gear: { name: { hu: "mászócipő", en: "climbing shoes" }, price: 68, item: "boots" },
        stages: [
          { name: { hu: "egy séta / nyújtás", en: "stretch & walk" }, small: { hu: "15 perc séta. könnyebb a hátam.", en: "fifteen minutes. back loosens." }, deep: { hu: "elmegyek a terembe is.", en: "went to the gym too." } },
          { name: { hu: "heti 3 edzés", en: "3x a week" }, small: { hu: "egy rövid sorozat. jó érzés.", en: "one short set. feels clean." }, deep: { hu: "egyszer akár együtt is mászhatnánk.", en: "I could climb with them one day." } },
          { name: { hu: "teljes felszerelés", en: "gear & chalk" }, small: { hu: "kréta a táskában. kész.", en: "chalk packed. ready." }, deep: { hu: "táblázatba írom a grammokat és a ismétléseket.", en: "tracking every rep in a sheet." } },
          { name: { hu: "túledzés", en: "no rest days" }, small: { hu: "fáradt vagyok, csak nyújtottam.", en: "sore. stretched only." }, deep: { hu: "háromszor néztem meg az edzőcipőm a lift tükrében.", en: "checked the shoes three times in the lift mirror." } },
          { name: { hu: "kimerült váll", en: "aching at 2am" }, small: { hu: "nem megy ma.", en: "couldn't lift." }, deep: { hu: "miért csinálom ezt egyáltalán?", en: "why am I even logging this?" } }
        ],
        mineLine: { hu: "elmentem mozogni. senki nem kérdezte, és nekem mégis jólesett.", en: "moved a bit. nobody asked, and it still felt good." },
        collapseLine: { hu: "a mászócipő valakinek szólt, aki sosem kérdezte.", en: "the climbing shoes were for someone who never asked." }
      },
      {
        id: "music",
        name: { hu: "zene", en: "making music" },
        gear: { name: { hu: "kis billentyűzet", en: "mini synth keyboard" }, price: 72, item: "keyboard" },
        stages: [
          { name: { hu: "egy dallam este", en: "a loop at night" }, small: { hu: "tíz perc zümmögés. kikapcsol.", en: "ten minutes on a loop. unplugs the brain." }, deep: { hu: "felvettem egy nyolc másodperces alapót.", en: "recorded an 8-bar loop." } },
          { name: { hu: "kazettás hangzás", en: "tape vibes" }, small: { hu: "egy akkordmenet.", en: "one warm chord progression." }, deep: { hu: "ha kész az EP, megemlíthetem a kávégépnél.", en: "if I finish the loop, I can mention it by the coffee machine." } },
          { name: { hu: "MIDI kütyük", en: "gear rabbit hole" }, small: { hu: "kábeleket tekergettem.", en: "untangled three cables." }, deep: { hu: "vettem egy kis szintit. rádiós íze van.", en: "bought a mini synth. sounds like an old radio." } },
          { name: { hu: "a 12. verzió", en: "take twelve" }, small: { hu: "egy ütemet csiszoltam.", en: "tweaked one snare." }, deep: { hu: "egész éjjel a zörejt csiszoltam, senkinek.", en: "polished the static all night for nobody." } },
          { name: { hu: "megunt projektmappa", en: "dead project folder" }, small: { hu: "hallgatni se bírom.", en: "can't even hit play." }, deep: { hu: "02:55. mindent töröltem, majd Ctrl+Z.", en: "02:55. deleted it, then hit undo." } }
        ],
        mineLine: { hu: "megint megcsináltam azt a kis loopot. csak magamnak. még mindig jó.", en: "I made the kettle loop again. just for me. it's still good." },
        collapseLine: { hu: "a szinti ott porosodik egy beszélgetés helyett.", en: "the synth gathers dust where a conversation never happened." }
      },
      {
        id: "organizing",
        name: { hu: "rendszerezés", en: "organizing" },
        gear: { name: { hu: "címkézőgép", en: "label maker" }, price: 48, item: "labelmaker" },
        stages: [
          { name: { hu: "egy fiók", en: "one drawer" }, small: { hu: "tiszta tolltartó.", en: "clean pen tray." }, deep: { hu: "átlátszó dobozok kellenek.", en: "clear bins would fix this." } },
          { name: { hu: "mapparendszer", en: "folder tree" }, small: { hu: "három fájlt átneveztem.", en: "renamed three folders." }, deep: { hu: "szép, egyenes élek. Ruth imádná.", en: "flush edges. Ruth would approve." } },
          { name: { hu: "felcímkézve", en: "labelled everything" }, small: { hu: "„KÁBELEK”. jó érzés.", en: "'CABLES'. crisp." }, deep: { hu: "felcímkéztem a címkézőgép dobozát is.", en: "labelled the box for the label maker." } },
          { name: { hu: "doboz a doboznak", en: "boxes for boxes" }, small: { hu: "csak tologattam.", en: "just moved stacks around." }, deep: { hu: "nincs kevesebb cucc, csak rendezettebb a fal.", en: "not less stuff, just neater walls." } },
          { name: { hu: "újrakezdés 1:00-kor", en: "re-sorting at 1am" }, small: { hu: "minden szétcsúszott.", en: "piles drifted back." }, deep: { hu: "01:40. üres ragasztószalag.", en: "01:40. empty tape roll." } }
        ],
        mineLine: { hu: "letöröltem az asztalt. senkinek. csak jó így ránézni.", en: "cleared a square of desk. for nobody. nice to look at." },
        collapseLine: { hu: "a címkék csak a csendre mutattak.", en: "the labels only pointed at the quiet." }
      },
      {
        id: "trading",
        name: { hu: "grafikonok", en: "trading" },
        gear: { name: { hu: "második monitor", en: "second monitor" }, price: 75, item: "deck" },
        stages: [
          { name: { hu: "reggeli hírek", en: "morning charts" }, small: { hu: "csak ránéztem. +€2.", en: "glanced once. +€2." }, deep: { hu: "nyitottam egy demó táblát.", en: "opened a tracking sheet." } },
          { name: { hu: "zöld gyertyák", en: "green candles" }, small: { hu: "egész jól néz ki.", en: "looks calm today." }, deep: { hu: "hajnali 5-ös rutin. mint Hendrik.", en: "5am check. just like Hendrik." } },
          { name: { hu: "dupla kijelző", en: "dual-screen glow" }, small: { hu: "kicsit izgultam.", en: "heart ticked faster." }, deep: { hu: "két órán át néztem a piros csíkot.", en: "watched a red bar for two hours." } },
          { name: { hu: "frissítés 2 percenként", en: "refreshing every 2m" }, small: { hu: "bezártam a fület.", en: "closed the tab." }, deep: { hu: "minden percben kiszámolom, hány kávé ment el.", en: "counting lost coffees per minute." } },
          { name: { hu: "piros hajnal", en: "red at 3am" }, small: { hu: "nem merek ránézni.", en: "afraid to look." }, deep: { hu: "nem is értem miért csináltam.", en: "don't even know why I opened this." } }
        ],
        mineLine: { hu: "letöröltem az appot, hagytam egy kis megtakarítást. elég.", en: "deleted the ticker app. kept a quiet savings note." },
        collapseLine: { hu: "a számok sosem mondták, hogy 'legenda'.", en: "the chart never once said 'legend'." }
      }
    ],

    props: {
      promises: [
        { hu: "hátha. csütörtökön bent van {first}.", en: "in case. {first} is in on Thursday." },
        { hu: "hétfő. {first} biztos észreveszi.", en: "Monday. {first} will notice." },
        { hu: "ha véletlen megkérdezi {first}, ott lesz az asztalon.", en: "if {first} asks, it'll be right on the desk." },
        { hu: "nem mintha számítana. de {first} miatt vettem.", en: "not that it matters. bought it for {first}'s eyes." }
      ],
      reveals: {
        nothing: [
          { hu: "senki nem szólt semmit {prop} kapcsán. én szóltam. magamban.", en: "nobody said anything about {prop}. I said something. to myself." },
          { hu: "{prop}. bent voltam egész nap. semmi.", en: "{prop}. wore it all day. nothing." },
          { hu: "elmentem {first} mellett. {prop} rajtam volt. nem nézett oda.", en: "walked past {first}. {prop} right there. didn't glance." },
          { hu: "kíváncsi voltam, feltűnik-e {prop}. nem tűnt fel.", en: "wondered if {prop} would register. nope." }
        ],
        crumb: [
          { hu: "{first} azt mondta a liftben: „szép {prop}!” tizenegyszer visszajátszottam.", en: "{first} said 'nice' about {prop} in the lift. replayed it eleven times." },
          { hu: "{first} ránézett {prop}-ra és bólintott. egész nap melegem van.", en: "{first} looked right at {prop} and nodded. glowing all afternoon." },
          { hu: "„új?” — kérdezte {first}. csak két szó. egy hétig elég.", en: "'new?' asked {first}. two syllables. lasts a week." }
        ],
        blow: [
          { hu: "{first} megdicsérte Sabine-nál ugyanezt ({prop}). pont ugyanazt.", en: "{first} complimented Sabine's version of {prop}. exact same one." },
          { hu: "{first} nevetve kérdezte, ki hord még ilyet. {prop} éppen rajtam volt.", en: "{first} joked about who even buys {prop} anymore. right in front of me." }
        ]
      },
      keepsakes: [
        { item: "coffee_lid", name: { hu: "{first} kávéfedője", en: "{first}'s coffee lid" } },
        { item: "postit", name: { hu: "a 'thx' post-it", en: "the 'thx' post-it" } },
        { item: "bottle", name: { hu: "üres tollkupak", en: "a spare pen cap" } },
        { item: "mail", name: { hu: "összegyűrt szalvéta", en: "a folded napkin" } }
      ],
      backstage: {
        waiting: {
          memory: { hu: "{prop} ment a dobozba. majd máskor fellép.", en: "{prop} into the box. the show can wait." },
          door: { hu: "{prop} elment mielőtt látta volna {first}. mindig is ez volt a sorsa.", en: "{prop}, gone before it went on. {first} will never know." },
          resell: { hu: "{prop} kikerült Secondly-re. másnak hátha jó lesz.", en: "{prop} on Secondly. a stranger can wear it." },
          stay: { hu: "{prop}: marad. hátha holnap.", en: "{prop}: staying. any day now." }
        },
        gone: {
          memory: { hu: "{prop} az emlékdobozba. {for} sose tudta, hogy létezett.", en: "{prop} into the box, for {for}, who never knew it existed." },
          door: { hu: "{prop} az ajtón ki. végre fellélegzik a szoba.", en: "{prop}, out the door. the room breathes." },
          resell: { hu: "{prop} Secondly-re. „alig használt”. igaz.", en: "{prop} on Secondly. 'barely worn.' true." },
          stay: { hu: "{prop}: marad. még nem állok készen.", en: "{prop}: staying. not ready." }
        },
        shown: {
          memory: { hu: "{prop} a dobozba. üres nézőtér előtt ment le.", en: "{prop} into the box. played to an empty room." },
          door: { hu: "{prop} kiment. megtette amit tudott. én is.", en: "{prop}, out the door. did its best. so did I." },
          resell: { hu: "{prop} Secondly-re. „egyszer viselve”. senkinek.", en: "{prop} on Secondly. 'worn once.' to nobody." },
          stay: { hu: "{prop}: marad. hátha második kör.", en: "{prop}: staying. maybe a rerun." }
        },
        crumb: {
          memory: { hu: "{prop} a dobozba. egyszer kapott egy mondatot. karrier.", en: "{prop} into the box. got one line once. a career." },
          door: { hu: "{prop} elment. elvégezte a dolgát. egyszer.", en: "{prop}, out the door. did its job. once." },
          resell: { hu: "{prop} Secondly-re. szerencsés. nem írom bele a hirdetésbe.", en: "{prop} on Secondly. lucky. left that out of the listing." },
          stay: { hu: "{prop}: marad. a szerencsedarabom.", en: "{prop}: staying. my lucky one." }
        },
        keepsake: {
          memory: { hu: "{prop} az emlékdobozba. oda készült.", en: "{prop} into the memory box, where it was always going." },
          door: { hu: "{prop} a kukába. szemét volt. {for} szemete volt. most már csak szemét.", en: "{prop} in the bin. rubbish. {for}'s rubbish. now just rubbish." },
          resell: { hu: "{prop} odaadva a többivel.", en: "{prop}, passed along with the rest." },
          stay: { hu: "{prop}: marad. nyilván.", en: "{prop}: staying. obviously." }
        }
      }
    },

    browser: {
      cartgrave: [
        { id: "green_top", item: "greentop", name: { hu: "a zöld felső", en: "the green top" }, price: 34, inCase: true },
        { id: "ring_light", item: "ringlight", name: { hu: "asztali gyűrűfény", en: "desk ring light" }, price: 42, inCase: true },
        { id: "boxes", item: "carton", name: { hu: "rendszerező dobozok", en: "stacking boxes" }, price: 22, inCase: false },
        { id: "lamp", item: "lamp", name: { hu: "meleg állólámpa", en: "amber desk lamp" }, price: 39, inCase: true },
        { id: "planner", item: "book", name: { hu: "2027-es fókusz határidőnapló", en: "2027 focus planner" }, price: 18, inCase: false },
        { id: "oat_pack", item: "bag", name: { hu: "negyedik zabtej pakk", en: "fourth oat-milk pack" }, price: 14, inCase: false }
      ],
      scentvault: [
        { id: "sc_linen", item: "perfume", name: { hu: "Clean Linen No. 2", en: "Clean Linen No. 2" }, price: 46, isIt: false },
        { id: "sc_cedar", item: "perfume", name: { hu: "Quiet Cedar", en: "Quiet Cedar" }, price: 52, isIt: false },
        { id: "sc_rain", item: "perfume", name: { hu: "Tram Rain 04", en: "Tram Rain 04" }, price: 49, isIt: false },
        { id: "sc_vespera", item: "perfume", name: { hu: "Vespera No. 9 (mindenki ezt fújja)", en: "Vespera No. 9 (everyone wears it)" }, price: 88, isIt: true }
      ],
      cliptok: [
        { hobby: "reading", title: { hu: "100 könyv egy év alatt (így)", en: "I read 100 books this year (how)" } },
        { hobby: "style", title: { hu: "5 kabát amire mindenki megfordul", en: "5 coats people actually notice" } },
        { hobby: "fitness", title: { hu: "boulderezés kezdőknek 30 másodpercben", en: "bouldering starter guide in 30s" } },
        { hobby: "music", title: { hu: "analóg loop a konyhapulton", en: "analog loop on a kitchen table" } },
        { hobby: "organizing", title: { hu: "címkézzük fel az életünket ASMR", en: "label-making my entire flat ASMR" } },
        { hobby: "trading", title: { hu: "hajnali 5-ös grafikon rutin", en: "5am coffee + charts routine" } }
      ],
      jobs: [
        { id: "j_lib", title: { hu: "Irodavezető", en: "Office Manager" }, company: "City Library", pay: "€39k", line: { hu: "csendes. nagyon csendes.", en: "quiet. very quiet." } },
        { id: "j_civic", title: { hu: "Programmenedzser", en: "Programme Manager" }, company: "Civic Data Office", pay: "€55k", line: { hu: "35 óra. 6 után nincs üzenet.", en: "35 hours. no messages after six." } },
        { id: "j_vantage", title: { hu: "Product Owner", en: "Product Owner" }, company: "Vantage Loop", pay: "€60-68k", line: { hu: "korlátlan szabadság (senki nem veszi ki)", en: "unlimited holiday (nobody takes it)" } },
        { id: "j_north", title: { hu: "Belső eszközök vezetője", en: "Internal Tools Lead" }, company: "Northlight Freight", pay: "€58-64k", line: { hu: "kis csapat. tényleg az.", en: "a small team. they mean it." } }
      ],
      interviewQs: [
        {
          q: { hu: "mesélj egy esetről, amikor túl sok volt egyszerre.", en: "tell us about a time you had too much on at once." },
          own: { hu: "két átadás egy héten. megkérdeztem mi várhat, és működött.", en: "two handovers in one week. asked which could wait, and it worked." },
          pol: { hu: "nyomás alatt teljesítek a legjobban!", en: "I thrive under pressure and always deliver." }
        },
        {
          q: { hu: "miért váltanál?", en: "why are you leaving your current role?" },
          own: { hu: "olyan munkát akarok, amit be lehet fejezni.", en: "I want work I can finish. right now nothing finishes." },
          pol: { hu: "új kihívásokat és szinergiákat keresek.", en: "looking for new challenges and growth." }
        }
      ],
      threadbare: [
        { hu: "„négy óráig néztem a pöttyöt, hogy zöld-e. teljesen normális, ugye?” — 14 komment", en: "'watched a green dot for four hours. normal right?' — 14 replies" },
        { hu: "„azt mondta 'köszi' felkiáltójel nélkül. vége?” — 62 komment", en: "'they said thx without an exclamation mark. is it over?' — 62 replies" },
        { hu: "„vettem egy zöld felsőt a kedvenc színükből. sosem találkozunk élőben.” — 9 komment", en: "'bought a top in their colour. we work remote.' — 9 replies" },
        { hu: "„01:40. újraolvastam egy 2024-es emailt. még mindig meleg.” — 28 komment", en: "'01:40. reread a 2024 email. still warm.' — 28 replies" },
        { hu: "„ha ma se szólnak semmit, holnap törlöm a nevüket a fejemből. (nem fogom.)” — 44 komment", en: "'if nothing happens today I'll stop. (I won't.)' — 44 replies" }
      ],
      buyers: [
        {
          name: "boxlady88",
          q: { hu: "szia, megvan még a {item}? kicsit porosnak tűnik a képen.", en: "hi is the {item} still available? photo looks a bit dusty." },
          calm: { hu: "igen, tiszta. csak a fény szürkíti.", en: "yes, it's clean. the light just makes it grey." },
          fold: { hu: "bocsánat! letörlöm még egyszer és küldök új képet", en: "sorry! I'll wipe it again and send a new photo" },
          soldMsg: { hu: "oké, viszem €{price}-ért.", en: "fine. taking it for €{price}." },
          goneMsg: { hu: "hmm majd még meggondolom lol", en: "hmm no judgement, I'll think about it lol" }
        },
        {
          name: "tomas.k",
          q: { hu: "a háttérben kicsit kupi van, minden oké nálad? amúgy €{low}-ért?", en: "looks a bit cluttered behind it, everything ok? also €{low}?" },
          calm: { hu: "hirdetés, nem lakásbemutató. €{price} marad.", en: "it's a listing, not a house tour. €{price} stays." },
          fold: { hu: "bocs, épp pakolok… oké a €{low}", en: "sorry, mid-sort... ok €{low} is fine" },
          soldMsg: { hu: "korrekt, kifizettem.", en: "fair. paid." },
          goneMsg: { hu: "hát jó, azért kösz.", en: "alright then, thx anyway." }
        }
      ]
    },

    selfCare: [
      { id: "water", name: { hu: "egy pohár víz", en: "drink water" }, min: 2, lift: 1.5, price: 0, perDay: 3, lines: { hu: ["egy pohár víz. ennyi. kicsit segít.", "még egy pohár. hátrál a fejfájás.", "harmadik pohár. majdnem ember vagyok."], en: ["a glass of water. that's it. helps a bit.", "another glass. headache backs off.", "third glass. almost a person."] } },
      { id: "walk", name: { hu: "séta a háztömb körül", en: "walk outside" }, min: 20, lift: 4.5, price: 0, perDay: 1, lines: { hu: ["húsz perc. hideg levegő, senki nem akar tőlem semmit.", "elsétáltam a kirakat előtt és továbbmentem."], en: ["cold air, and nobody wants anything from me.", "walked past the shop window and kept walking."] } },
      { id: "cook", name: { hu: "főzök valamit", en: "cook a meal" }, min: 30, lift: 5.0, price: 3, perDay: 1, lines: { hu: ["tészta, fokhagyma, citrom vége. három euró.", "rizs és tojás. elég."], en: ["pasta, garlic, end of a lemon. three euros.", "rice and an egg. it's enough."] } },
      { id: "call", name: { hu: "felhívom anyát", en: "call mum" }, min: 15, lift: 0, price: 0, perDay: 1, calls: [
        { lift: 6.5, hu: "rólam kérdez, nem a munkáról. húsz perc elrepült.", en: "asks about me, not work. twenty minutes fly." },
        { lift: 2.5, hu: "„rendesen eszel?” ma igen.", en: "'are you eating properly?' today I am." },
        { lift: -1.5, hu: "„húsvét óta nem láttunk.” sajnos igaza van.", en: "'haven't seen you since Easter.' she isn't wrong." },
        { lift: 1.0, hu: "hangposta. rövidet hagytam. az is számít.", en: "voicemail. left a short one. still counts." }
      ] }
    ],

    sentimental: [
      { id: "plush", item: "plush", name: { hu: "az első plüss", en: "the first plush" }, text: { hu: "az első plüss, amit kaptam. egyik füle már lejár.", en: "the first plush he gave me. one ear is coming off." } },
      { id: "swan", item: "swan", name: { hu: "a kerámia hattyú", en: "the ceramic swan" }, text: { hu: "kerámia hattyú. 2021-ben sem tetszett.", en: "a ceramic swan from his mother. wasn't my taste in 2021 either." } },
      { id: "scarf", item: "scarf", name: { hu: "anya sálja", en: "mom's scarf" }, text: { hu: "a sál anyától. még rajta van az árcédula.", en: "the scarf from my mom. still has the tag on." } },
      { id: "perfumes", item: "perfume", name: { hu: "a három parfüm", en: "three perfumes" }, text: { hu: "három parfüm, majdnem tele. valamire tartogattam őket.", en: "three perfumes, mostly full. saving them for something." } },
      { id: "books", item: "book", name: { hu: "olvasatlan könyvek", en: "unread books" }, text: { hu: "könyvek, amiket el akartam kezdeni. egyiknek sem tört meg a gerince.", en: "books I meant to start. spines uncracked." } }
    ],

    errorPopups: [
      { kind: "blue", title: "ERROR", text: { hu: "NINCS MOSOLY", en: "NO SMILE" }, btnA: { hu: "ÚJRA", en: "RETRY" }, btnB: { hu: "MÉGSE", en: "CANCEL" } },
      { kind: "black", title: "ERROR", text: { hu: "KATTINTS A 'JAVÍTÁS'-RA", en: "CLICK 'FIX' TO FIX ERROR" }, btnA: { hu: "JAVÍTÁS", en: "FIX" }, cheeky: true },
      { kind: "black", title: "STATUS.EXE", text: { hu: "MARADJ", en: "STAY" }, btnA: { hu: "OK", en: "OK" } },
      { kind: "blue", title: "OVERTHINK.SYS", text: { hu: "LÁTTA. NEM ÍRT. LÁTTA.", en: "SEEN. NO REPLY. SEEN." }, btnA: { hu: "ÚJRA", en: "RETRY" }, btnB: { hu: "OK", en: "OK" } },
      { kind: "skull", title: "VIRUS DETECTED", text: { hu: "TÚL SOKÁIG OLVASTAD", en: "YOU READ IT TOO LONG" }, btnA: { hu: "BEZÁR", en: "CLOSE" } },
      { kind: "blue", title: "MEMORY.DLL", text: { hu: "01:42 — ÜRES BEÉRKEZŐ", en: "01:42 — INBOX EMPTY" }, btnA: { hu: "VÁR", en: "WAIT" }, btnB: { hu: "MÉGSE", en: "CANCEL" } }
    ],

    endings: {
      collapse_hot: {
        title: { hu: "ÖSSZEOMLÁS: KIÉGVE", en: "COLLAPSE: BURNT OUT" },
        image: { hu: "a kupac reflektorfényben áll, üres székekkel szemben.", en: "the heap lit like a stage, facing empty seats." },
        epilogue: { hu: "a képernyő még sokáig bekapcsolva maradt. minden kellék a helyén volt, csak néző nem jött.", en: "the screen stayed on for a while after. every prop in place, nobody in the seats." }
      },
      collapse_grey: {
        title: { hu: "ÖSSZEOMLÁS: ELSZÜRKÜLVE", en: "COLLAPSE: GONE GREY" },
        image: { hu: "a kupac a sötétben, minden doboz a fal felé fordítva.", en: "the heap in the dark, every prop facing the wall." },
        epilogue: { hu: "elfogyott a meleg, ami ellensúlyozta az irodát. a lámpa lekapcsolva maradt.", en: "the warmth ran out before the office did. the lamp stayed dark." }
      },
      they_leave: {
        title: { hu: "ELMENTEK", en: "THEY LEAVE" },
        image: { hu: "túl szépen írta alá a búcsúkártyát.", en: "she signed the farewell card too carefully." },
        epilogue: { hu: "Lisszabon, két kávé az erkélyen. itthon maradt egy cetli és egy doboz. a következő héten új nevet keres a rendszer.", en: "Lisbon, two coffees on a balcony. here, one post-it and a box. Monday starts quiet." }
      },
      new_job: {
        title: { hu: "AZ ÚJ MUNKA", en: "THE NEW JOB" },
        image: { hu: "ő ment el előbb. a kellékek dobozokban jönnek vele.", en: "she left them first; the props come with her in boxes." },
        epilogue: { hu: "hat óra után tényleg nincs üzenet. az első két nap furcsán csendes. a harmadikon már jó.", en: "no messages after six. the first two days feel suspiciously quiet. by the third, nice." }
      },
      enough: {
        title: { hu: "ELÉG", en: "ENOUGH" },
        image: { hu: "kicsi vízforraló gőzölög az ablakpárkányon, mellette egyetlen növény.", en: "a kettle steaming on the windowsill beside one small plant." },
        epilogue: { hu: "megint megcsináltam azt a kis dallamot. csak magamnak. még mindig jó. a kupac kisebb lett.", en: "I made the kettle loop again. just for me. it's still good. the heap is smaller." }
      }
    }
  };
})();
