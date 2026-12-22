/* PILE OF LIFE — Bilingual (HU / EN) Narrative & Content Vault
 * Inspired by kveleo-web/pile-of-life (M1-41 .. M1-48).
 * Strict tone rules: funny first, specific, lowercase first-person thoughts,
 * no clinical labels (only the Threadbare board name), invented brands/people only.
 */
(function () {
  window.POL = window.POL || {};

  POL.DATA = {
    kindWords: {
      hu: [
        "legenda", "csillag vagy", "tökéletes", "zseniális", "szuper", "köszi",
        "életmentő", "ott vagy", "király", "pont jó", "szép munka", "profi",
        "aranyos vagy", "nagyon jó", "tök jó", "figyelmes", "menő", "megnyugtató"
      ],
      en: [
        "legend", "you're a star", "perfect", "brilliant", "great", "thx",
        "lifesaver", "spot on", "amazing", "well done", "sharp", "pro",
        "kind of you", "so good", "nice catch", "thoughtful", "solid", "smooth"
      ]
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
          { hu: "új fejezet töltődik... Lisszabon, hamarosan találkozunk", en: "new chapter loading... Lisbon, see you soon", likes: 402, day: 10 },
          { hu: "ha nem fáradtál el péntekre, rosszul álmodtál.", en: "if you're not tired by Friday, dream bigger.", likes: 198, day: 12 }
        ],
        readings: [
          { hu: "05:12-kor lájkolt egy bringás posztot. ő sem alszik.", en: "he liked a cycling post at 05:12. he doesn't sleep either." },
          { hu: "„nehéz döntések”. vajon melyikek. vajon én voltam-e az egyik.", en: "'hard decisions.' I wonder which. I wonder if I was one." },
          { hu: "kicserélte a profilképét: ugyanaz a fekete garbó, új ablakfény.", en: "new headshot: exact same black turtleneck, different window light." },
          { hu: "a 'köszi' után nála mindig felkiáltójel van. nálam néha pont. elemezzük.", en: "he puts exclamation marks after 'thx'. mine had a full stop. analyzing." },
          { hu: "a stand-upon elmosolyodott, mikor beírtam a linket. egész héten meleg.", en: "smiled softly when I dropped the link. glowing till Friday." }
        ],
        reality: [
          { hu: "{first} az egész emeletet 'legendának' hívta az all-handsen. 212 ember.", en: "{first} called the whole floor 'legends' at the all-hands. 212 people." },
          { hu: "{first} kitett egy képet a lisszaboni irodából. erkély, két kávé. kettő.", en: "{first} posted a photo from the Lisbon office. a balcony, two coffees. two." },
          { hu: "{first} a liftben kérdezte: „te is a pénzügyön vagy?” három hete ugyanazon a meetingen ülünk.", en: "{first} asked in the lift: 'you're in finance, right?' we've been on calls for three weeks." },
          { hu: "{first} egy automata válasz-sablonból másolta ki a dicséretemet. láttam a szögletes zárójelet.", en: "{first} pasted my praise from a template. left the square brackets in." }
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
          { hu: "szombat: egy kissé ferde váza és nyugalom.", en: "Saturday: one slightly crooked vase and quiet.", likes: 168, day: 5 },
          { hu: "tipp: pénteken nézz ki az ablakon legalább 2 percig!", en: "tip: look out a window for 2 whole minutes on Friday!", likes: 121, day: 8 },
          { hu: "hoztam két régi bögrét a közös konyhába. vigyázzatok rájuk.", en: "left two thrifted mugs by the kettle. be gentle with them.", likes: 83, day: 11 }
        ],
        readings: [
          { hu: "kétszer is mosolygott a felmérés előtt. biztos emlékszik a nevemre.", en: "she smiled twice before the survey. she definitely remembers my name." },
          { hu: "egy kerámia bögre poszt alá azt írta: „az otthon a legjobb iroda”. vajon nekem üzente?", en: "under a mug photo she wrote 'home is the warmest room'. coded message?" },
          { hu: "lájkolt egy zöld gyapjúkabátot. pont ilyen van a kosaramban.", en: "she liked a green wool coat. exact same cut sitting in my cart." },
          { hu: "rákérdezett, milyen teát iszom délután. már megvettem a díszdobozt.", en: "asked what tea I drink at 3pm. already bought the fancy tin." }
        ],
        reality: [
          { hu: "{first} mindenkinek ugyanazt a két sárga szmájlit küldi. láttam a nyilvános csatornán.", en: "{first} sends the exact same two yellow smileys to everyone. saw it in #general." },
          { hu: "{first} a névtáblámról olvasta le a nevemet a konyhában. négy hónap után.", en: "{first} squinted at my lanyard to read my name in the kitchen. four months in." },
          { hu: "{first} meghívott egy „meghitt 1:1”-re. kiderült, hogy 14 emberes körkérdés.", en: "{first} booked a 'warm check-in'. turned out to be fourteen people." },
          { hu: "{first} egy HR hírlevélben is idézte ugyanazt a 'nyugodt kedd' mondatot.", en: "{first} recycled my 'cozy Tuesday' line straight into the HR newsletter." }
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
          { hu: "visszatértem a szabiról, 400 olvasatlan Ping.", en: "back from PTO to 400 unread Pings.", likes: 89, day: 6 },
          { hu: "jó spec = fél siker. jó kávé = a másik fél.", en: "clean spec = half the job. good coffee = the other half.", likes: 74, day: 9 },
          { hu: "esős péntek: csak én, egy termosz és egy tiszta roadmap.", en: "rainy Friday: just a thermos and one clean roadmap.", likes: 66, day: 12 }
        ],
        readings: [
          { hu: "ha egyszer megveszem azt a mászócipőt, esetleg összefutunk a liftben.", en: "if I buy the climbing shoes, maybe I mention it in the lift." },
          { hu: "krétás pólóban jött a stand-upra. mindenki más ingben. bájos.", en: "wore a chalk-dusted hoodie to stand-up. everyone else in shirts. charming." },
          { hu: "elkezdte gépelni, aztán törölte. három másodpercig élt a remény.", en: "typing indicator appeared, vanished, never returned. lived there three seconds." },
          { hu: "szépen kerekítette a jegyzeteimet egy kommentben. már nézem a terem bérletét.", en: "called my ticket notes 'crisp'. browsing gym passes now." }
        ],
        reality: [
          { hu: "{first} a barátnője nevét mondta a helyemre a stand-upon. kétszer.", en: "{first} accidentally called me his girlfriend's name on stand-up. twice." },
          { hu: "{first} azt hitte, én csak a külsős szövegíró vagyok. május óta ülök vele szemben.", en: "{first} thought I was the external contractor. I sit directly opposite him." },
          { hu: "{first} mindenkinek megmutatta a krétazsákját, csak én maradtam ki a körből.", en: "{first} invited the whole row to bouldering except me." }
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
          { hu: "elköltöztünk az új gépterembe. legalább ott nem fúj a klíma.", en: "moved desks near the server rack. at least nobody talks there.", likes: 43, day: 7 },
          { hu: "esik. jó nap a kábelrendezésre.", en: "raining. good day to coil cables quietly.", likes: 55, day: 10 },
          { hu: "három órája egyetlen Slack hang sem. ilyen a béke.", en: "three hours zero Slack chimes. museum-grade silence.", likes: 91, day: 13 }
        ],
        readings: [
          { hu: "a 'thx' post-itet pont úgy tette le, hogy nekem nézzen.", en: "he angled the 'thx' post-it slightly towards my chair." },
          { hu: "két másodperccel tovább tartotta meg a konyhaajtót, mint egy idegennek.", en: "held the kitchen door two seconds longer than polite. clearly meaningful." },
          { hu: "egy kazettás zene linket küldött a random csatornába. csak én értettem.", en: "dropped a tape-loop link in #random. pretty sure only I clicked." },
          { hu: "nézte a kis lámpámat, mikor elment mellette. biztos tetszett neki.", en: "glanced at my desk lamp walking past. huge subplot." }
        ],
        reality: [
          { hu: "{first} a saját jegyzetére írta a 'thx'-et, nem is az enyémre.", en: "{first} wrote the 'thx' for a courier. not even for my deck." },
          { hu: "{first} azért ment le a szerverhez, hogy ne kelljen ebédelnie velem.", en: "{first} went down to the server rack right when I asked about lunch." },
          { hu: "{first} fejhallgatóval sétált el, hogy ne kelljen köszönni a konyhában.", en: "{first} tapped both earcups passing the kettle. no talk zone." }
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
          { hu: "nyitott az új lehetőségekre. senkinek nem szólt az irodában.", en: "open to new opportunities. hasn't told anyone at work.", likes: 51, day: 4 },
          { hu: "aki három diánál többet használ, az nem tudja mit akar.", en: "if your deck has more than three slides you're guessing.", likes: 118, day: 7 },
          { hu: "hajnali hat: tükörsima víz, zéró PPT.", en: "6am: flat water, zero slide decks.", likes: 104, day: 11 }
        ],
        readings: [
          { hu: "megjegyezte, hogy a 4-es dia „tiszta volt”. három napig ebből élek.", en: "she said slide 4 was 'clean'. living on that for three days." },
          { hu: "egy régi cseh novellát ajánlott kommentben. máris megrendeltem keménytáblásan.", en: "recommended an obscure novella in comments. ordered the hardcover immediately." },
          { hu: "pénteken nézett rám a prezentáció alatt, mikor mindenki ásított.", en: "looked right at me during Friday's pitch while everyone else yawned." },
          { hu: "kisbetűvel válaszolt egy viccre. szerintem tiszteletbeli tag vagyok.", en: "sent a lowercase 'fair' to my joke. basically best friends." }
        ],
        reality: [
          { hu: "{first} beadta a felmondását péntek délután. egy körlevéllel.", en: "{first} handed in her notice on Friday. one blind-cc email." },
          { hu: "{first} már törölte is a közös jegyzeteket. nem búcsúzott külön.", en: "{first} already archived our shared doc. no goodbye ping." },
          { hu: "{first} áthúzta a nevem a prezentáció borítójáról. 'egyszerűsítés'.", en: "{first} trimmed my name off the cover slide. 'cleaner layout'." }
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
          { hu: "új 10 km-es egyéni csúcs esőben.", en: "new 10k PB in the rain.", likes: 132, day: 2 },
          { hu: "ha nincs mérve, meg sem történt.", en: "if it isn't in a chart, it didn't happen.", likes: 88, day: 6 },
          { hu: "szép grafikon = jobb alvás.", en: "clean trendline = deeper sleep.", likes: 71, day: 10 }
        ],
        readings: [
          { hu: "megnézte a futós profilomat? nem, de majdnem.", en: "did she check my running log? no, almost." },
          { hu: "két tizedesjegyig pontos választ adott. ez már-már intimitás.", en: "replied to two decimal places. practically intimacy." },
          { hu: "tegnap esőben futott, ma megjegyeztem hogy esik. látszólag értette.", en: "ran in the rain yesterday; I mentioned clouds today. subtle spark." },
          { hu: "egy zöld pipát tett a táblázatomra. három másodpercig néztem.", en: "dropped a crisp checkmark on row 14. stared three seconds." }
        ],
        reality: [
          { hu: "{first} más emeletre került a reorg után. sosem nézett rám a folyosón.", en: "{first} moved to another floor after the reorg. walked right past me." },
          { hu: "{first} megkért, hogy ne írjak neki délelőtt 11 előtt. 'mély fókusz'.", en: "{first} muted my chats until 11am. 'deep focus'." },
          { hu: "{first} átírt egy egész táblát megkérdezés nélkül. 'lassú volt'.", en: "{first} rebuilt my sheet overnight without a ping. 'cleaner'." }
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
          { hu: "új költségstop: 50 euró felett jóváhagyás kell.", en: "budget freeze: nothing over €50 without sign-off.", likes: 14, day: 3 },
          { hu: "a hétfői kórus megmenti a hetet. mindenki más vegyen példát.", en: "Monday choir keeps the week straight. highly recommend.", likes: 38, day: 8 },
          { hu: "végre egy doboz, aminek pontosan derékszögű a sarka.", en: "finally found bins with true 90-degree corners.", likes: 29, day: 12 }
        ],
        readings: [
          { hu: "ha felcímkézem az összes dobozomat, egyszer tán megkérdezi honnan vettem.", en: "if I label every box neatly, maybe she'll notice." },
          { hu: "nem húzta le a kávészámlám. ez már majdnem bizalom.", en: "she didn't reject my coffee receipt. practically trust." },
          { hu: "megjegyezte, hogy szép egyenes az irattartóm. elpirultam.", en: "said my binder spine was aligned. blushed at my desk." },
          { hu: "kérte a címkézőgépem linkjét. életem csúcsa.", en: "asked where my label maker came from. peaking." }
        ],
        reality: [
          { hu: "{first} rám se nézett a jóváhagyásnál. csak annyit mondott: „tétel 4-B”.", en: "{first} didn't even look up. just said 'line item 4-B'." },
          { hu: "{first} visszaadta a tollamat egy papírtörlőn át. tiszta távolság.", en: "{first} handed my pen back with a napkin. clinical." },
          { hu: "{first} két eurós kávét is visszaküldött hiánypótlásra.", en: "{first} bounced a €2 coffee receipt for missing stamp." }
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
          { hu: "három város, két nap, nulla kifogás.", en: "three cities, two days, zero excuses.", likes: 187, day: 1 },
          { hu: "reptéri kávé 06:10. ez az igazi szabadság.", en: "airport espresso 06:10. living the dream.", likes: 142, day: 5 },
          { hu: "a jó energia ragadós. szedd össze magad.", en: "momentum is contagious. stay sharp.", likes: 119, day: 11 }
        ],
        readings: [
          { hu: "négy másodpercig fogta a liftajtót. négy.", en: "he held the lift door for four seconds. four." },
          { hu: "továbbíthatott volna bárkinek egy ügyfél-emailt. nekem küldte.", en: "could've forwarded that client deck to anyone. sent it to me." },
          { hu: "a 'szia' után kétszer intett a folyosón. vagy a mögöttem állónak?", en: "waved twice in the corridor. or at the plant behind me?" },
          { hu: "megdicsérte a jegyzeteim színkódját. azonnal elkérem az ügyfél-linket.", en: "called my tab colors 'executive'. glowing." }
        ],
        reality: [
          { hu: "{first} a liftben mindenkinek azt mondja, hogy 'szuper a szetted'.", en: "{first} says 'great collar' to literally everyone in the lift." },
          { hu: "{first} elfelejtette a nevemet egy 3 fős hívásban. ő szervezte.", en: "{first} forgot my name on a three-person call. he booked it." },
          { hu: "{first} összekeverte a riportomat egy gyakornokéval a vezetőség előtt.", en: "{first} credited my slide deck to the summer intern live." }
        ],
        coffee: { hu: "espresso tonic, rohanva", en: "espresso tonic, walking" }
      }
    ],

    seedLines: [
      { hu: "„{word}.” még egyszer elolvastam.", en: "'{word}.' I read it again." },
      { hu: "„{word}.” egy kicsit túl sokáig néztem.", en: "'{word}.' I looked at it a while." },
      { hu: "„{word}.” hmm. visszapörgettem.", en: "'{word}.' huh. scrolled back up." },
      { hu: "„{word}.” és máris kevésbé szürke a monitor.", en: "'{word}.' and the monitor feels less grey." },
      { hu: "„{word}.” csak {first} ír így. valószínűleg.", en: "'{word}.' only {first} writes like that. probably." },
      { hu: "„{word}.” kábé három percre megálltam a gépeléssel.", en: "'{word}.' stopped typing for three full minutes." },
      { hu: "„{word}.” na jó, ezt most ne fújjuk fel. (felfújtam.)", en: "'{word}.' okay don't make it a thing. (made it a thing.)" },
      { hu: "„{word}.” pont akkor jött, mikor majdnem feladtam.", en: "'{word}.' landed right when I was about to log off." },
      { hu: "„{word}.” érdekes, hogy még mindig ezen jár a fejem.", en: "'{word}.' weird how I'm still chewing on it." },
      { hu: "„{word}.” {first} nevetni sem látszott, mégis meleg lett.", en: "'{word}.' flat text from {first}, somehow warm." },
      { hu: "„{word}.” mintha egy apró kályhát kapcsoltak volna be a sarokban.", en: "'{word}.' like someone clicked on a tiny space heater." },
      { hu: "„{word}.” lementettem a naplómba, hogy ne felejtsem el a pontos percet.", en: "'{word}.' mentally bookmarked the exact timestamp." },
      { hu: "„{word}.” csak három szótag, de egész délelőttre elég.", en: "'{word}.' tiny sentence, fuels the whole morning." },
      { hu: "„{word}.” visszapörgettem kétszer, biztosan nekem szólt-e.", en: "'{word}.' scrolled up twice to confirm my handle." }
    ],
    fedLines: [
      { hu: "„{word}.” négyszer olvastam el.", en: "'{word}.' I read it four times." },
      { hu: "„{word}.” képernyőfotó. csak úgy.", en: "'{word}.' screenshot. for no reason." },
      { hu: "„{word}.” ettől jobb lett a napom. nem kéne.", en: "'{word}.' the day is better now. it shouldn't be." },
      { hu: "„{word}.” 14:07-kor jött. jó perc.", en: "'{word}.' sent at 14:07. a good minute." },
      { hu: "„{word}.” ment a jegyzetappba. hosszú a lista.", en: "'{word}.' into the notes app. long list." },
      { hu: "„{word}.” ha ez nem jel, akkor mi? (ne válaszolj.)", en: "'{word}.' if that's not a sign, what is? (don't answer.)" },
      { hu: "„{word}.” feljebb csavartam a fényerőt, mintha segítene.", en: "'{word}.' turned the screen brighter for no reason." },
      { hu: "„{word}.” ma már kétszer voltam kedvenc ember.", en: "'{word}.' twice today I felt chosen." },
      { hu: "„{word}.” a kávé is finomabb lett ettől. komolyan.", en: "'{word}.' made the office coffee taste better. seriously." },
      { hu: "„{word}.” elindult a belső film. már a második felvonásnál járok.", en: "'{word}.' brain started casting the sequel." },
      { hu: "„{word}.” biztos csak udvarias. de miért pont velem?", en: "'{word}.' probably just polite. wait, why me though?" },
      { hu: "„{word}.” ez most kitart csütörtökig. tuti.", en: "'{word}.' this easily lasts till Thursday." },
      { hu: "„{word}.” {first} talán tényleg nézi, amit csinálok.", en: "'{word}.' maybe {first} actually reads my work." },
      { hu: "„{word}.” átnéztem a naptárat, hátha holnap is ír.", en: "'{word}.' checked tomorrow's calendar just in case." },
      { hu: "„{word}.” háromszor is visszahallottam a saját fejemben.", en: "'{word}.' echoed back in my head with better lighting." },
      { hu: "„{word}.” {first} tuti gondolkodott ezen öt másodpercet.", en: "'{word}.' surely {first} paused before hitting send." },
      { hu: "„{word}.” kiszúrtam egy rejtett mosolyt a szóközök között.", en: "'{word}.' definitely heard a smile behind the text." },
      { hu: "„{word}.” nem zárom be ezt a chatfület egész héten.", en: "'{word}.' pinning this thread to my brain all week." }
    ],
    coldLines: [
      { hu: "most nincs „{word}”. mit rontottam el?", en: "no '{word}' this time. what did I do?" },
      { hu: "csak ennyi. újraolvastam az üzenetem a pont miatt.", en: "just that. reread my message for the full stop." },
      { hu: "semmi melegség. három elmélet ebéd előtt.", en: "nothing warm. three theories before lunch." },
      { hu: "„ok”. olvasom az „ok”-ot, milyen hangszínben írhatta.", en: "'ok'. checking the 'ok' for a tone." },
      { hu: "se emoji, se semmi. lehet, hogy ideges?", en: "no emoji, nothing. are they annoyed?" },
      { hu: "a 'rendben.' végén az a pont elég hangos volt.", en: "the full stop at the end of 'noted.' was pretty loud." },
      { hu: "négy perc alatt válaszoltam, ő 42 perc múlva. ez matek.", en: "replied in four minutes, got one back in forty-two. math." },
      { hu: "talán túl hosszú volt, amit írtam. legközelebb rövidebb.", en: "maybe I wrote too much. shorter next time." },
      { hu: "másnál láttam felkiáltójelet ma. nálam csak egy 'k'.", en: "saw them give someone else an exclamation mark. I got 'k'." },
      { hu: "nem kell semmit belelátni. (beleláttam.)", en: "nothing to read into. (read everything into it.)" },
      { hu: "lekapcsolt a zöld pötty. hirtelen nagyon hangos a klíma.", en: "green dot went dark. air-con got loud." },
      { hu: "semmi baj. csak egy munkahelyi chat. ugye.", en: "totally fine. just a work chat. right." },
      { hu: "három órája 'látta'. lehet, hogy csak elsétált a kávéért. ugye?", en: "'seen' three hours ago. probably still brewing coffee. right?" },
      { hu: "kisbetűvel kezdte. biztos elfoglalt. vagy haragszik.", en: "started lowercase. either slammed or furious." },
      { hu: "eltűnt a gépelő buborék. úgy érzem, lekéstem a vonatot.", en: "typing bubble vanished. feels like missing the last tram." },
      { hu: "összehasonlítottam a múlt heti üzenettel. 14 százalékkal hűvösebb.", en: "compared against last Tuesday's chat. 14% colder." }
    ],

    morningLines: [
      { hu: "ugyanaz a bögre. egy hajszállal több por a monitoron. a város még félig alszik.", en: "same mug. millimeter more dust on the bezel. city still half-asleep." },
      { hu: "sziréna a körúton. a gép már búg, mintha nekem drukkolna.", en: "distant siren on the avenue. PC fan humming like it cares." },
      { hu: "megesküdtem, hogy ma nem nyitom meg a Cartgrave-et. (már pinelve van.)", en: "swore I'd skip Cartgrave today. (it's already pinned.)" },
      { hu: "három percet meredtem a kávégépre, mire rájöttem: csak gőzöl, nincs benne víz.", en: "stared at the espresso machine three minutes before noticing the empty tank." },
      { hu: "a liftben valaki azt mondta, 'lassan péntek'. még csak kedd 08:57 van.", en: "someone in the lift said 'almost Friday'. it is Tuesday 08:57." },
      { hu: "41 olvasatlan email. ebből 39 arra kér, hogy olvassam el a másik kettőt.", en: "41 unread mails. 39 reminding me to read the other two." },
      { hu: "a monstera kókad. én is. jó a csapatmunka.", en: "plant drooping. me too. synergy." },
      { hu: "tiszta az ég odakint. bent továbbra is kórházi neon 4000K.", en: "crisp blue sky outside. 4000K dental-clinic fluorescent inside." },
      { hu: "leszedtem a ragasztószalagot egy üres dobozról. ennyi elég is mára.", en: "peeled the tape off one empty box. peaking early." },
      { hu: "a székem megint nyikorog. két hangot már lejátszottam rajta.", en: "chair squeaks in D minor. rehearsing a set." },
      { hu: "a klíma 18 fokon süvít. senki nem vallja be, hol a távirányító.", en: "AC screaming at 18°C. nobody admits who holds the remote." },
      { hu: "szemközt huszonhat irodaablak. kettő ég. nem tudom melyikünk a furább.", en: "twenty-six windows across the street. two lit. unsure which of us is winning." },
      { hu: "a futár már a vezetéknevemen köszön. aggasztó.", en: "the courier greets me by first name now. concerning." },
      { hu: "reggeli zene a fülesben, irodai csönd a másik fülben.", en: "rainy synth in one earbud, calendar pings in the other." },
      { hu: "megint elfelejtettem kivinni a szelektív papírt. még egy hét karton.", en: "forgot recycling night again. another week of cardboard walls." },
      { hu: "egy galamb ül a szemközti tetőn. ő sem válaszol a levelekre.", en: "pigeon parked on the roof opposite. ignores email too." },
      { hu: "az asztali lámpa kicsit melegebb, mint a mai fogadtatás.", en: "desk lamp feels noticeably warmer than #general." },
      { hu: "bekapcsolt a monitor. mind a 19 megnyitott fül várt rám.", en: "monitor hums alive. all nineteen tabs waited patiently." }
    ],
    greyMorningLines: [
      { hu: "szürke reggel. semmi meleg nem jött még a csatornáról.", en: "grey morning. nothing warm on any channel yet." },
      { hu: "bekapcsoltam. csendes a chat. állítólag ez a béke.", en: "booted up. dead quiet chat. supposedly this is peace." },
      { hu: "a billentyűk nehezebbek ma. mint a nedves karton.", en: "keys feel heavier today, like damp cardboard." },
      { hu: "csak nézem a reflektor alatti dobozt. nem kért tőlem semmit.", en: "staring at the box under the lamp. asks nothing of me." },
      { hu: "a kávé ma simán melegvíz-ízű. mindegy is.", en: "coffee tastes like warm tap water. whatever." },
      { hu: "nevetés hallatszott a konyhából. maradtam a helyemen.", en: "laughter down by the kettle. stayed nailed to my chair." },
      { hu: "még a naptár emlékeztető is halkabbnak tűnik ma.", en: "even the calendar chimes sound muffled today." },
      { hu: "ablaküvegen pára, fejben ugyanaz.", en: "fog on the windowpane, same weather inside my head." },
      { hu: "felvettem a fejhallgatót zene nélkül is. jobb így.", en: "wearing headphones with no audio on. gentler." },
      { hu: "ma nem keresek jeleket a szóközökben.", en: "skipping the clue-hunting between words today." }
    ],

    memos: {
      calm: [
        { hu: "maradj nyugodt. ne rendelj ma semmit. (tényleg.)", en: "stay calm. don't order anything today. (seriously.)" },
        { hu: "víz. nem csak a negyedik eszpresszó.", en: "water. not just the fourth espresso." },
        { hu: "18:00 után halott az email. hagyd békén.", en: "email dies at 18:00. leave it buried." },
        { hu: "ha 'gyors kérdés' jön, sosem gyors.", en: "if it opens with 'quick one', it's a trap." },
        { hu: "a doboztorony nem terv. csak díszlet.", en: "the box tower isn't a strategy. just props." },
        { hu: "ne írj rá senkire 'csak úgy'. még ne.", en: "don't ping anyone 'just checking in'." },
        { hu: "a péntek is csak kedd, jobb marketinggel.", en: "Friday is just Tuesday with better PR." },
        { hu: "három bontatlan csomag elég egy életre.", en: "three unopened parcels is plenty for one week." },
        { hu: "ha nincs látható haszna, ne címkézd fel.", en: "if it isn't yours to carry, leave it unlabelled." },
        { hu: "az ablak kinyitása ingyen van.", en: "cracking a window costs zero euros." },
        { hu: "a 'köszi' utáni pont néha csak egy billentyű.", en: "sometimes a full stop is just a thumb slip." },
        { hu: "az ebédszünet nem luxus. vedd ki.", en: "lunch is not a stretch goal. eat it." }
      ],
      wired: [
        { hu: "ne nézd meg megint a zöld pöttyöt.", en: "stop refreshing the green dot." },
        { hu: "az a 'köszi.' csak egy 'köszi.' volt.", en: "that 'thx.' was just a 'thx.'" },
        { hu: "csukd be a Cartgrave fület. most.", en: "close the Cartgrave tab. now." },
        { hu: "vegyél levegőt. ma éjjel semmi nem dől el.", en: "breathe. nothing gets solved at 01:42." },
        { hu: "a kosárban lévő kabát nem oldja meg a hetet.", en: "that coat in the cart won't answer the chat." },
        { hu: "tedd le a telefont három percre. túléled.", en: "flip the phone face down for three minutes." },
        { hu: "ne elemezd a válaszidőt Excelben.", en: "do not chart their reply latency." },
        { hu: "az éjszakai rendelés mindig drágább reggel.", en: "2am checkouts always look heavier at 8am." }
      ],
      grey: [
        { hu: "csönd. a fény lekapcsolt. csak a dobozok maradtak.", en: "quiet. the light switched off. only the boxes stayed." },
        { hu: "holnap majd könnyebb lesz. vagy csak más.", en: "tomorrow might be lighter. or just quieter." },
        { hu: "egy pohár víz is érvényes ma.", en: "one glass of water counts today." },
        { hu: "nem kell semmit kidobni ma este.", en: "nothing has to go tonight." },
        { hu: "a lassú nap is nap. elég ennyi.", en: "a slow day still counts as a day." },
        { hu: "kapcsold ki a villogó értesítést egy órára.", en: "mute one flashing badge for an hour." },
        { hu: "elég, ha ma csak itt vagy.", en: "just showing up is already full marks." },
        { hu: "holnap reggel friss kávé és üres sorok.", en: "fresh coffee and quieter tabs tomorrow." }
      ]
    },

    stayLate: {
      asks: [
        { hu: "18:00 van. {first} talán még ír.", en: "it's 18:00. {first} might still write." },
        { hu: "mindenki hazament. {first} pöttye még zöld.", en: "everyone's gone. {first}'s dot is still green." },
        { hu: "18:02. {first} egy másik csatornán gépel.", en: "18:02. {first} is typing in another channel." },
        { hu: "kiléphetnék. {first} még nem lépett ki.", en: "I could log off. {first} hasn't." },
        { hu: "a takarító elindította a porszívót. de {first} még aktív.", en: "cleaner wheeled out the vacuum. {first} is still active." },
        { hu: "ha most becsukom, pont 18:04-kor fog kérni valamit {first}.", en: "if I shut the lid now, {first} will ping at 18:04." },
        { hu: "sötét a folyosó. csak az én monitorom meg {first} naptára világít.", en: "hallway dark. just my monitor and {first}'s green status." },
        { hu: "csak öt perc még. aztán biztosan indulok.", en: "five more minutes. definitely leaving after that." },
        { hu: "a villamos öt perc múlva megy. {first} státusza 'online'.", en: "tram in five minutes. {first} switched to 'available'." },
        { hu: "megcsináltam egy táblát, amit senki nem kért. hátha {first} meglátja.", en: "tidied a sheet nobody asked for. in case {first} opens it." },
        { hu: "kint esik. bent melegebb van, ha még maradok egy kicsit {first} miatt.", en: "raining outside. warmer in here if I linger for {first}." },
        { hu: "a telefonon már 18:01. de a böngészőben mintha {first} nézne egy dokumentumot.", en: "18:01 on my phone. {first}'s icon just appeared on the doc." }
      ],
      stayOutcomes: [
        { t: { hu: "{first} 18:04-kor kilépett. semmi üzenet.", en: "{first} logged off at 18:04. no message." }, m: -2, h: -1 },
        { t: { hu: "{first} bedobta a csapatba: „köszi mindenkinek!” benne vagyok a mindenkiben.", en: "{first} wrote in the channel: 'thanks all!' I count myself in." }, m: 2, h: 1 },
        { t: { hu: "{first} 19:12-kor lájkolta a reggeli üzenetem. végig azt néztem hazafelé.", en: "{first} reacted with a thumbs-up at 19:12. watched it the whole tram ride." }, m: 3, h: 2 },
        { t: { hu: "a takarító lekapcsolta a villanyt körülöttem. {first} egy órája offline volt.", en: "the cleaner switched the lights off around me. {first} had been offline an hour." }, m: -3, h: -1 },
        { t: { hu: "{first} a beszállító számát kérte. 9 mp alatt elküldtem. „köszi”.", en: "{first} asked for the vendor number. sent in nine seconds. 'thx'." }, m: 2, h: 2 },
        { t: { hu: "18:40-kor végre villant egy üzenet. HR-emlékeztető volt.", en: "18:40, a notification finally popped. it was an HR policy email." }, m: -3, h: 0 },
        { t: { hu: "{first} véletlenül rám nyomott egy 'szem' emojit, aztán levette. láttam.", en: "{first} accidentally reacted with eyes, then removed it. I saw it." }, m: 2, h: 2 },
        { t: { hu: "kihűlt a tea, elzsibbadt a lábam. {first} státusza sárga lett.", en: "tea cold, foot asleep. {first}'s dot turned amber." }, m: -2, h: -1 },
        { t: { hu: "{first} írt egy viccet a projektcsatornába. csak én reagáltam rá elsőként.", en: "{first} dropped a dry joke in the project chat. I reacted first." }, m: 3, h: 1 },
        { t: { hu: "megvártam a 19:00-t. semmi. a saját árnyékom is fáradtabb nálam.", en: "waited until 19:00. nothing. even my shadow looks tired." }, m: -3, h: -1 },
        { t: { hu: "{first} küldött egy GIF-et. három percig figyeltem, hogyan forog a kávéscsésze.", en: "{first} sent a GIF. watched the spinning mug for three minutes." }, m: 2, h: 2 },
        { t: { hu: "kiderült, hogy {first} otthonról nézte a focit. a pötty csak az egérmozgatótól élt.", en: "turns out {first} was watching the game. dot stayed green from a mouse jiggler." }, m: -4, h: -2 }
      ],
      leaveOutcomes: [
        { hu: "kiléptem. a villamoson azért ránéztem.", en: "I logged off. checked on the tram anyway." },
        { hu: "kiléptem. 11 percig lefelé fordítva maradt a telefonom. rekord.", en: "logged off. phone stayed face down eleven minutes. a record." },
        { hu: "hazamentem. {first} nem írt semmit. semmiről nem maradtam le.", en: "went home. {first} posted nothing. missed nothing." },
        { hu: "lecsaptam a laptopot 18:01-kor. egészen furcsa győzelem.", en: "shut the laptop at 18:01. weirdly exhilarating." },
        { hu: "friss levegő. senki nem hívta a nevemet egész hazaúton.", en: "cold air. nobody said my name the whole walk home." },
        { hu: "egy saroknyira az irodától már nem érdekelt {first} zöld pöttye.", en: "one block away and {first}'s green dot stopped glowing." },
        { hu: "megálltam a pékségnél. vettem egy kakaós csigát. sokkal jobb.", en: "stopped by the bakery. bought a cinnamon roll. much better." },
        { hu: "bezártam az összes fület. háromig visszamentem, de aztán mégis hazamentem.", en: "closed every tab. reopened two, then actually left." },
        { hu: "a portás köszönt előre. ma ez többet ért, mint egy 'legenda'.", en: "the guard nodded first. beat a 'legend' today." },
        { hu: "18:03. kint még világos volt. majdnem elfelejtettem, milyen az.", en: "18:03. still light outside. forgot what that looked like." }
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
      },
      {
        id: "coffee_pod_crime",
        day: 1,
        contact: "Teo Marchetti",
        role: { hu: "rendszermérnök", en: "systems engineer" },
        toast: { hu: "ki ette ki a zaccgyűjtőt?", en: "who left zero water in the machine?" },
        rounds: [
          {
            in: { hu: "valaki megint üres tartállyal hagyta a kávégépet és rányomott a gőzre. én már nem bírom.", en: "someone left the espresso tank bone dry and flipped the steam switch again. I'm losing it." },
            calm: { hu: "átérzem. tegyek ki egy kis cetlit a gép mellé?", en: "fair. want me to stick a dry note by the tank?" },
            fold: { hu: "máris kimegyek, feltöltöm és kitakarítom az egészet!", en: "heading out right now, I'll fill and wipe the whole thing!" },
            sharp: { hu: "igazából csak a kotyogósodat akartad reklámozni.", en: "pretty sure you just wanted to brag about your moka pot." },
            ai: { hu: "Sajnálom a kellemetlenséget! Támogatom a közös konyhai irányelvek frissítését.", en: "Sorry for the inconvenience! I support refreshing our kitchen etiquette." },
            after_calm: { hu: "igen, pont elég egy nyíl meg egy 'víz'. köszi.", en: "yes. one arrow and 'water'. thx." },
            after_fold: { hu: "úristen, aranyos vagy, de ne! csak hagyj nekik egy cetlit", en: "kind of you, seriously don't! just leave them a glare" },
            after_sharp: { hu: "…amúgy működik.", en: "...it does work though." },
            after_ai: { hu: "jaj ne.", en: "oh no." },
            kindOnFold: { hu: "aranyos vagy", en: "kind of you" },
            kindOnCalm: { hu: "köszi", en: "thx" }
          }
        ]
      },
      {
        id: "deck_font_panic",
        day: 1,
        contact: "Felix Brandt",
        role: { hu: "client partner", en: "client partner" },
        toast: { hu: "SÜRGŐS: ez Calibri?", en: "URGENT: is this Calibri?" },
        rounds: [
          {
            in: { hu: "szia!! 11-kor pitch és a 6-os dián valami furcsa betűtípus ugrott elő. át tudod nézni?", en: "hi!! pitch at 11 and slide 6 jumped to a weird font. can you save me?" },
            calm: { hu: "átnézem. küldd a linket, 10 perc múlva kész.", en: "sure. drop the link, ten minutes." },
            fold: { hu: "máris dobok mindent, újrarajzolom az egész decket!", en: "dropping everything, I'll rebuild the whole deck!" },
            sharp: { hu: "Felix, senki nem fogja észrevenni a fontot a számok mellett.", en: "Felix, nobody is reading the kerning over those numbers." },
            ai: { hu: "Máris rárepülök a tipográfiai konzisztencia biztosítására!", en: "Jumping on typography alignment right away!" },
            after_calm: { hu: "szép munka. itt a link!", en: "sharp. here's the link!" },
            after_fold: { hu: "legenda!! ezért imádunk!", en: "legend!! lifesaver!" },
            after_sharp: { hu: "a Synergo dizájnere észreveszi!!", en: "Synergo's designer will notice!!" },
            after_ai: { hu: "köszi szuper", en: "great thx" },
            kindOnCalm: { hu: "szép munka", en: "sharp" },
            kindOnFold: { hu: "legenda", en: "legend" }
          },
          {
            in: { hu: "és még egy apróság: a kék logó legyen 'kicsit energikusabb kék'. tudod mire gondolok.", en: "one tiny thing: make the blue logo 'slightly more energized blue'. you know the vibe." },
            calm: { hu: "a cég hivatalos #1B49D4 kódja marad, jó?", en: "sticking with the official #1B49D4 hex, alright?" },
            fold: { hu: "csinálok 5 kék árnyalatot, hogy választhass!", en: "sending five shades of blue to pick from!" },
            sharp: { hu: "nem tudok olyan színt, hogy 'energikusabb'.", en: "'more energized' isn't a hex code." },
            ai: { hu: "Örömmel készítek több dinamikus variációt!", en: "Happy to explore dynamic chromatic options!" },
            after_calm: { hu: "profi. jó lesz az.", en: "pro. works for me." },
            after_fold: { hu: "ott vagy! köszi!", en: "spot on! thx!" },
            after_sharp: { hu: "jó, akkor hagyjuk…", en: "fine, leave it then..." },
            after_ai: { hu: "oké", en: "ok" },
            kindOnCalm: { hu: "profi", en: "pro" },
            kindOnFold: { hu: "ott vagy", en: "spot on" }
          }
        ]
      },
      {
        id: "birthday_envelope",
        day: 2,
        contact: "Mara Lind",
        role: { hu: "people & culture", en: "people & culture" },
        toast: { hu: "csendes gyűjtés Gabor születésnapjára", en: "quiet envelope for Gabor's birthday" },
        rounds: [
          {
            in: { hu: "szia! titkos gyűjtés Gabor szülinapjára. 10 eurót gyűjtünk egy szép növényre. benne vagy? :)", en: "hi! secret collection for Gabor's birthday. €10 for a nice plant. in? :)" },
            calm: { hu: "igen, holnap odaviszem a 10 eurót.", en: "sure, I'll drop €10 tomorrow." },
            fold: { hu: "rakok 20-at és megírom a versikét is a kártyára!", en: "putting in €20 and I'll write the card too!" },
            sharp: { hu: "nem is tudom, ki az a Gabor. melyik sorban ül?", en: "I honestly don't know which desk Gabor sits at." },
            ai: { hu: "Csodás kezdeményezés! Örömmel hozzájárulok a csapatkultúrához.", en: "Wonderful initiative! Happy to contribute to team spirit." },
            after_calm: { hu: "tök jó, köszi!", en: "nice catch, thx!" },
            after_fold: { hu: "figyelmes vagy, tényleg köszi!!", en: "so thoughtful, thank you!!" },
            after_sharp: { hu: "…szemben veled. két hónapja.", en: "...directly across from you. two months." },
            after_ai: { hu: "szuper! :)", en: "great! :)" },
            kindOnCalm: { hu: "tök jó", en: "nice catch" },
            kindOnFold: { hu: "figyelmes", en: "thoughtful" }
          }
        ]
      },
      {
        id: "calendar_tetris",
        day: 2,
        contact: "Hendrik Vos",
        role: { hu: "csoportvezető", en: "team lead" },
        toast: { hu: "dupla meeting 14:00-kor", en: "double-booked at 14:00" },
        rounds: [
          {
            in: { hu: "szia! látom 14:00-kor egyszerre két hívásod van. átveszed a klienst, amíg én az igazgatóval beszélek?", en: "hey! you're double-booked at 14:00. mind taking the client while I talk to the board?" },
            calm: { hu: "a klienst viszem, de akkor a belső sync-ből kimaradok.", en: "I'll take the client, but I'm skipping the internal sync." },
            fold: { hu: "beülök mindkettőbe két fülessel!", en: "I'll join both with two earbuds!" },
            sharp: { hu: "ez nem naptár-ütközés, ez kettő az egyben munka.", en: "that's not a clash, that's just two jobs at 2pm." },
            ai: { hu: "Rugalmasan kezelem a párhuzamos egyeztetéseket!", en: "Happy to flex across parallel streams!" },
            after_calm: { hu: "pont jó. köszi.", en: "spot on. thx." },
            after_fold: { hu: "zseniális vagy. küldöm a linket.", en: "brilliant. sending link." },
            after_sharp: { hu: "beszéljük át hétfőn.", en: "let's revisit Monday." },
            after_ai: { hu: "k", en: "k" },
            kindOnCalm: { hu: "pont jó", en: "spot on" },
            kindOnFold: { hu: "zseniális", en: "brilliant" }
          },
          {
            in: { hu: "ja és írnál utána 3 pontos összefoglalót? csak olyan Hendrik-stílusban, tömören.", en: "oh and drop a 3-bullet recap after? crisp, you know my style." },
            calm: { hu: "három sor, fél órával a hívás után.", en: "three lines, half an hour after." },
            fold: { hu: "kész lesz még mielőtt letesszük a telefont!", en: "done before the call even ends!" },
            sharp: { hu: "írni tudok, de nem tudom mi az a 'Hendrik-stílus'.", en: "I can write bullets. not sure what 'your style' means." },
            ai: { hu: "Szívesen összegzem a fő tanulságokat!", en: "Delighted to synthesize key takeaways!" },
            after_calm: { hu: "tökéletes!", en: "perfect!" },
            after_fold: { hu: "legenda!", en: "legend!" },
            after_sharp: { hu: "mindegy, simán csak rövidet.", en: "nvm just keep it short." },
            after_ai: { hu: "ok", en: "ok" },
            kindOnCalm: { hu: "tökéletes", en: "perfect" },
            kindOnFold: { hu: "legenda", en: "legend" }
          }
        ]
      },
      {
        id: "slack_emoji_audit",
        day: 3,
        contact: "Dana Okafor",
        role: { hu: "stratégiai tanácsadó", en: "strategy lead" },
        toast: { hu: "valami szörnyűség a #general-ban", en: "small crisis in #general" },
        rounds: [
          {
            in: { hu: "szia, légyszi mondd, hogy csak én érzem kínosnak a negyvennégy taps-emojit a pénteki bejelentés alatt.", en: "please tell me it's not just me cringing at forty-four clapping emojis under Friday's announcement." },
            calm: { hu: "én csak egy semleges pipát tettem. az biztonságos.", en: "I just dropped a plain checkmark. safe." },
            fold: { hu: "jaj nekem is furcsa volt! azonnal leszedem a sajátomat!", en: "oh me too! removing mine right now!" },
            sharp: { hu: "taps-emoji vagy kirúgás. az emberek választanak.", en: "clap emoji or quiet layoffs. people pick." },
            ai: { hu: "Mindig inspiráló látni a csapat lelkesedését!", en: "Always inspiring to see team engagement!" },
            after_calm: { hu: "nagyon jó. maradjunk annál.", en: "so good. staying sane." },
            after_fold: { hu: "ne, hagyd fent, vicces volt!", en: "no leave it, kind of funny!" },
            after_sharp: { hu: "…igen. azért ne írd le így chatbe.", en: "...yeah. don't type that again though." },
            after_ai: { hu: "te jó ég, ez bot volt?", en: "wait did a bot hijack you?" },
            kindOnCalm: { hu: "nagyon jó", en: "so good" }
          }
        ]
      },
      {
        id: "chair_squeak",
        day: 3,
        contact: "Ruth Adeyemi",
        role: { hu: "pénzügy & rend", en: "operations & finance" },
        toast: { hu: "székleltár kérdés", en: "chair inventory ping" },
        rounds: [
          {
            in: { hu: "szia, érkezett két bejelentés, hogy a te széked nyikorog a legjobban a 3. emeleten. cseréljük le egy sámlira vagy javítsuk?", en: "got two reports your chair squeaks loudest on floor 3. stool swap or ticket?" },
            calm: { hu: "egy WD-40 fújás megoldja. nem kell új szék.", en: "one spray of oil fixes it. no new chair needed." },
            fold: { hu: "jaj bocsánat! mától mozdulatlanul ülök!", en: "so sorry! I'll just sit completely still!" },
            sharp: { hu: "ha nem lenne költségstop, nem nyikorogna.", en: "maybe unfreeze the budget for one bolt." },
            ai: { hu: "Köszönöm a jelzést! Együttműködöm a munkakörnyezet optimalizálásában.", en: "Thanks for flagging! Happy to optimize workplace acoustics." },
            after_calm: { hu: "profi megoldás. köszi.", en: "solid. appreciate it." },
            after_fold: { hu: "azt nem kértem. hozok olajat.", en: "didn't ask for a statue. bringing oil." },
            after_sharp: { hu: "költségstop van. én se örülök.", en: "freeze stands. I didn't pick it." },
            after_ai: { hu: "rendben.", en: "noted." },
            kindOnCalm: { hu: "profi", en: "solid" }
          }
        ]
      },
      {
        id: "mystery_tupperware",
        day: 4,
        contact: "Jonas Beck",
        role: { hu: "senior termékmenedzser", en: "senior product manager" },
        toast: { hu: "a kék doboz a hűtőben", en: "the blue tupperware in the fridge" },
        rounds: [
          {
            in: { hu: "csak én félek kinyitni a hűtő felső polcán lévő kék ételhordót? októberi címke van rajta.", en: "just me or is the blue container on the top shelf legally its own ecosystem? label says October." },
            calm: { hu: "én nem érek hozzá. hagyjuk a takarítónak péntekre.", en: "not touching it. Friday clean-out problem." },
            fold: { hu: "kihozom, kimosom és eldobom helyetted!", en: "I'll grab a bag and bin it for everyone!" },
            sharp: { hu: "szerintem a te borsófőzeléked volt.", en: "pretty sure that was your lunch, Jonas." },
            ai: { hu: "Biztonságos konyhahasználatért küldök egy barátságos emlékeztetőt.", en: "Drafting a gentle reminder on fridge hygiene." },
            after_calm: { hu: "jó döntés. én se.", en: "smart. same." },
            after_fold: { hu: "te vagy a legbátrabb itt. köszi!", en: "lifesaver. genuinely brave." },
            after_sharp: { hu: "hazugság, én csak zöld dobozt hordok!", en: "lies, I only own green lids!" },
            after_ai: { hu: "jaj ne küldj még egy körlevelet.", en: "please don't send another email." },
            kindOnFold: { hu: "életmentő", en: "lifesaver" }
          }
        ]
      },
      {
        id: "kpi_color_war",
        day: 4,
        contact: "Lotte Smit",
        role: { hu: "analitikai vezető", en: "analytics lead" },
        toast: { hu: "piros helyett narancssárga oszlop?", en: "orange bar instead of red?" },
        rounds: [
          {
            in: { hu: "szia, Hendrik megkért, hogy a csökkenő számok ne pirosak legyenek, hanem 'meleg narancssárgák'. vélemény?", en: "hey, Hendrik asked to change the dropping bars from red to 'warm amber'. thoughts?" },
            calm: { hu: "a szám ettől nem lesz több. de ha kéri, állítsd át és írj lábjegyzetet.", en: "the number stays the same. swap it and add a footnote." },
            fold: { hu: "átfestem neked mind a tizenkét táblát most rögtön!", en: "I'll recolor all twelve tabs right now!" },
            sharp: { hu: "fessük zöldre is, akkor mindenki boldog.", en: "just paint it green and call it a day." },
            ai: { hu: "Támogatom a vizuálisan konstruktív adatkommunikációt!", en: "Supporting constructive data storytelling!" },
            after_calm: { hu: "megnyugtató válasz. úgy teszem.", en: "smooth. doing that." },
            after_fold: { hu: "nagyon jó, köszi!", en: "so good, thx!" },
            after_sharp: { hu: "kísértés…", en: "tempting..." },
            after_ai: { hu: "oké.", en: "ok." },
            kindOnCalm: { hu: "megnyugtató", en: "smooth" },
            kindOnFold: { hu: "nagyon jó", en: "so good" }
          },
          {
            in: { hu: "és tényleg: szerinted észreveszik a vezetők?", en: "honestly: do you think leadership even notices?" },
            calm: { hu: "csak akkor, ha a prezentációban valami más is sárga.", en: "only if it matches someone's mug." },
            fold: { hu: "tuti nézik, mert nagyon precízen csinálod!", en: "definitely! they notice how clean your charts are!" },
            sharp: { hu: "ha nem piros, három percig se nézik.", en: "if it's not red they stop looking after ten seconds." },
            ai: { hu: "A stakeholder-bevonódás kulcsfontosságú.", en: "Stakeholder resonance is paramount." },
            after_calm: { hu: "haha fair.", en: "haha fair." },
            after_fold: { hu: "köszi… kicsit jólesett.", en: "thx... actually nice to hear." },
            after_sharp: { hu: "igaz.", en: "fair point." },
            after_ai: { hu: "…", en: "..." },
            kindOnFold: { hu: "köszi", en: "thx" }
          }
        ]
      },
      {
        id: "printer_jam_diplomacy",
        day: 5,
        contact: "Teo Marchetti",
        role: { hu: "rendszermérnök", en: "systems engineer" },
        toast: { hu: "a 2-es nyomtató megint sír", en: "printer #2 is crying again" },
        rounds: [
          {
            in: { hu: "szia, a nyomtatóban benne ragadt egy 40 oldalas PDF. valaki pénteken nyilván kézzel akarja olvasni.", en: "hey, 40-page PDF jammed in printer #2. someone's reading paper on a Friday." },
            calm: { hu: "szólok az irodavezetőnek, hagyom nyitva a tálcát.", en: "I'll ping facilities and pop the tray open." },
            fold: { hu: "megyek, kiszedem az összes lapot és újraindítom!", en: "on my way to wrestle every sheet out!" },
            sharp: { hu: "húzzuk ki a konnektorból. béke lesz.", en: "unplug it. instant silence." },
            ai: { hu: "Eszkalálom a hardver-incidenst az IT támogatás felé.", en: "Escalating the print-queue incident to IT." },
            after_calm: { hu: "köszi. igazi felnőtt.", en: "thx. adult energy." },
            after_fold: { hu: "ó, életmentő, de ne vágd meg az ujjad.", en: "lifesaver, watch out for paper cuts." },
            after_sharp: { hu: "ne kísérts.", en: "don't tempt me." },
            after_ai: { hu: "én vagyok az IT támogatás.", en: "I am IT support." },
            kindOnFold: { hu: "életmentő", en: "lifesaver" }
          }
        ]
      },
      {
        id: "friday_team_drink",
        day: 5,
        contact: "Felix Brandt",
        role: { hu: "client partner", en: "client partner" },
        toast: { hu: "gyors pénteki ital 18:15?", en: "quick Friday drink at 18:15?" },
        crushVariant: {
          hu: "(megkérdeztem magamban, hogy {first} is ott lesz-e. csak ezért néztem rá a naptárra.)",
          en: "(silently checked if {first} clicked 'going'. opened the invite three times.)"
        },
        rounds: [
          {
            in: { hu: "hé! pár ember lemegy a sarkiba egy italra 18:15-kor. csak egy gyors kör, gyere!", en: "hey! a few of us are heading to the corner bar at 18:15. one quick round, come!" },
            calm: { hu: "benézek egy teára, de hétkor indulok.", en: "I'll stop by for one drink, leaving at seven." },
            fold: { hu: "persze! tuti ott leszek! viszek még pogácsát is!", en: "definitely! I'll stay late and hold a table!" },
            sharp: { hu: "szeretem a csapatot, de pénteken este inkább nem.", en: "nice thought, keeping Friday night mine." },
            ai: { hu: "Köszönöm a meghívást! Még egyeztetem az esti ütemtervemet.", en: "Thanks for the invite! Checking my evening schedule." },
            after_calm: { hu: "menő, akkor lenn találkozunk!", en: "solid, see you downstairs!" },
            after_fold: { hu: "király!! ez az!", en: "amazing!! yes!" },
            after_sharp: { hu: "oké, legközelebb!", en: "all good, next time!" },
            after_ai: { hu: "lol oké", en: "lol ok" },
            kindOnCalm: { hu: "menő", en: "solid" },
            kindOnFold: { hu: "király", en: "amazing" }
          }
        ]
      },
      {
        id: "sunday_thought",
        day: 6,
        contact: "Hendrik Vos",
        role: { hu: "csoportvezető", en: "team lead" },
        toast: { hu: "egy gyors gondolat hétfő előtt", en: "quick thought before Monday" },
        rounds: [
          {
            in: { hu: "szia, csak leírtam még ne menjen el a fejemből: hétfőn kezdjük a Q4 draftot teljesen tiszta lappal!", en: "just dropping this so I don't forget: Monday let's rethink Q4 from a blank page!" },
            calm: { hu: "oké. hétfő reggel 9-kor ránézek a briefre.", en: "got it. I'll look at it Monday 9am." },
            fold: { hu: "már ma este összedobok 3 verziót, hogy nyugodt legyél!", en: "I'll draft 3 options tonight so you can rest!" },
            sharp: { hu: "múlt héten már háromszor kezdtük tiszta lappal.", en: "we started from a blank page twice last week." },
            ai: { hu: "Nagyszerű vízió! Izgatottan várom a hétfői szinergiát.", en: "Great vision! Excited for Monday's alignment." },
            after_calm: { hu: "profi. szép hétvégét.", en: "pro. enjoy the weekend." },
            after_fold: { hu: "zseniális vagy, de tényleg ne… na jó egy vázlatot.", en: "brilliant, no need... ok maybe one sketch." },
            after_sharp: { hu: "haladjunk előre, köszi.", en: "let's keep momentum, thx." },
            after_ai: { hu: "szuper", en: "great" },
            kindOnCalm: { hu: "profi", en: "pro" },
            kindOnFold: { hu: "zseniális", en: "brilliant" }
          },
          {
            in: { hu: "ja és ne érezd úgy, hogy most kell válaszolnod. (látom hogy olvastad.)", en: "no pressure to reply right now obviously. (saw the read receipt.)" },
            calm: { hu: "köszi. hétfőn beszélünk.", en: "thanks. Monday morning." },
            fold: { hu: "semmi gond, amúgy is fent voltam!", en: "no worries at all, I was awake anyway!" },
            sharp: { hu: "kikapcsolom az olvasási visszaigazolást.", en: "turning off read receipts now." },
            ai: { hu: "Köszönöm a rugalmasságot!", en: "Thank you for the flexibility!" },
            after_calm: { hu: "ok.", en: "ok." },
            after_fold: { hu: "csillag vagy!", en: "you're a star!" },
            after_sharp: { hu: "fair.", en: "fair." },
            after_ai: { hu: "k", en: "k" },
            kindOnFold: { hu: "csillag vagy", en: "you're a star" }
          }
        ]
      },
      {
        id: "plant_funeral",
        day: 7,
        contact: "Mara Lind",
        role: { hu: "people & culture", en: "people & culture" },
        toast: { hu: "a recepciós fikusz állapota", en: "the lobby ficus situation" },
        rounds: [
          {
            in: { hu: "szia! észrevetted, hogy a bejáratnál lévő növény egy kicsit… feladta? keressünk neki új helyet?", en: "hi! noticed the ficus by reception kind of... gave up? should we move it somewhere brighter?" },
            calm: { hu: "három hete nem öntözték, inkább csak az ablak mellé kéne.", en: "probably just water and window light. I can move the pot." },
            fold: { hu: "rendelek hozzá tápoldatot és új kaspót ma délután!", en: "I'll order fresh soil and a ceramic pot this afternoon!" },
            sharp: { hu: "a fikusz is kiégett. legalább ő kimutatja.", en: "even the ficus burnt out. at least it's honest." },
            ai: { hu: "Szívesen részt veszek a biofil irodakörnyezet revitalizálásában!", en: "Happy to help revitalize our biophilic workspace!" },
            after_calm: { hu: "tök jó, köszi!", en: "nice catch, thx!" },
            after_fold: { hu: "ú, aranyos vagy, de kérdezzük meg előbb Rutht.", en: "kind of you! maybe check with Ruth first." },
            after_sharp: { hu: "jaj ne… ne mondj ilyet ebéd előtt.", en: "oh no... not before lunch." },
            after_ai: { hu: "wow.", en: "wow." },
            kindOnCalm: { hu: "tök jó", en: "nice catch" },
            kindOnFold: { hu: "aranyos vagy", en: "kind of you" }
          }
        ]
      },
      {
        id: "ghost_ticket",
        day: 7,
        contact: "Jonas Beck",
        role: { hu: "senior termékmenedzser", en: "senior product manager" },
        toast: { hu: "találtam egy 2023-as ticketet", en: "found a ticket from 2023" },
        rounds: [
          {
            in: { hu: "találtam egy nyitott feladatot 2023 májusából: 'két kattintással szebb fejléc'. a neved alatt áll.", en: "found an open ticket from May 2023: 'nicer header in 2 clicks'. assigned to you." },
            calm: { hu: "zárd le nyugodtan. ha nem sürgős két éve, már nem is az.", en: "close it. if it survived two years it isn't urgent." },
            fold: { hu: "bocsánat! ma este mindenképp megcsinálom!", en: "sorry! I'll knock it out tonight for sure!" },
            sharp: { hu: "2023-ban még nem is itt dolgoztam, Jonas.", en: "I didn't even work here in 2023, Jonas." },
            ai: { hu: "Áttekintem a backlog prioritásait és frissítem a státuszt.", en: "Reviewing backlog priorities and updating status." },
            after_calm: { hu: "pont jó. katt.", en: "spot on. closed." },
            after_fold: { hu: "úgy értettem poénból! ne csináld meg!", en: "it was a joke! please don't touch it!" },
            after_sharp: { hu: "…ó. bocs. tényleg.", en: "...oh. my bad." },
            after_ai: { hu: "kösz", en: "thx" },
            kindOnCalm: { hu: "pont jó", en: "spot on" }
          }
        ]
      },
      {
        id: "expense_oatmilk",
        day: 8,
        contact: "Ruth Adeyemi",
        role: { hu: "pénzügy & rend", en: "operations & finance" },
        toast: { hu: "nyugta #4821 — kérdés", en: "receipt #4821 — question" },
        rounds: [
          {
            in: { hu: "szia! a könyvelésen van egy €14-es tétel 'vészhelyzeti zabtej' megjegyzéssel. az mi?", en: "hi! accounting has a €14 claim labeled 'emergency oat milk'. care to explain?" },
            calm: { hu: "elfogyott a konyhában a pitch előtt. kifizetem én, ha nem fér bele.", en: "kitchen ran dry before the pitch. happy to cancel it if needed." },
            fold: { hu: "ne haragudj! azonnal visszautalom duplán!", en: "so sorry! I'll pay it back right now twice!" },
            sharp: { hu: "a cég túl fogja élni a 14 eurót.", en: "I think the company will survive €14." },
            ai: { hu: "Csatolom a részletes üzleti indoklást a kiadási tételhez.", en: "Attaching a business justification for this line item." },
            after_calm: { hu: "elfogadom egyszer. de 'vészhelyzeti' ne legyen többet.", en: "approved once. drop the word 'emergency' next time." },
            after_fold: { hu: "nem kell duplán, csak egy számla.", en: "not twice, just normal math." },
            after_sharp: { hu: "ha mindenki így gondolkodna, elfogyna a papír is.", en: "if everyone did that we'd run out of toner." },
            after_ai: { hu: "elég egy 'kávéhoz'.", en: "just write 'coffee'." },
            kindOnCalm: { hu: "köszi", en: "thx" }
          }
        ]
      },
      {
        id: "secret_cv_printer",
        day: 10,
        contact: "Dana Okafor",
        role: { hu: "stratégiai tanácsadó", en: "strategy lead" },
        toast: { hu: "a nyomtató tálcáján hagytál valamit?", en: "did you leave something on the printer?" },
        crushVariant: {
          hu: "(egy pillanatra megijedtem, hogy {first} is látta a lapot.)",
          en: "(panicked for a second wondering if {first} saw the sheet too.)"
        },
        rounds: [
          {
            in: { hu: "szia, halkan kérdezem: van két példány 'CV_final_v3.pdf' a hátsó tálcán. ne mondd el, ha a tiéd, csak elteszem neked.", en: "quietly asking: two copies of 'CV_final_v3.pdf' in the back tray. don't explain, I'm tucking them away." },
            calm: { hu: "köszi Dana. tényleg köszönöm. nem mondom el senkinek.", en: "thanks Dana. genuinely. quiet week ahead." },
            fold: { hu: "jaj nem az enyém esküszöm! nagyon szeretek itt lenni!", en: "oh not mine I swear! I love it here so much!" },
            sharp: { hu: "itt már mindenkinek van egy PDF-je valahol.", en: "everyone here has a PDF somewhere, Dana." },
            ai: { hu: "Köszönöm a diszkréciót! Mindig értékelem a karrierfejlődési támogatást.", en: "Thank you for your discretion! Always valuing growth." },
            after_calm: { hu: "ügyes vagy. sok sikert bárhol.", en: "sharp. good luck wherever." },
            after_fold: { hu: "jó, akkor kidobom.", en: "okay, binning it then." },
            after_sharp: { hu: "az igaz. az enyém otthon van.", en: "true. mine's printed at home." },
            after_ai: { hu: "oké, elfelejtettem.", en: "ok never asked." },
            kindOnCalm: { hu: "figyelmes", en: "thoughtful" }
          }
        ]
      },
      {
        id: "exit_interview_draft",
        day: 12,
        contact: "Lotte Smit",
        role: { hu: "analitikai vezető", en: "analytics lead" },
        toast: { hu: "csak én számolom a napokat?", en: "just me counting days?" },
        crushVariant: {
          hu: "(mindegy ki megy el. már csak {first} asztalára nézek, ott van-e még.)",
          en: "(doesn't matter who leaves. I still check {first}'s desk first.)"
        },
        rounds: [
          {
            in: { hu: "őszintén: te látod még értelmét a hétfői riportoknak? egyedül csinálom őket, és senki nem nyitja meg.", en: "honestly: do you think anyone opens the Monday reports? tracking the views — literally zero." },
            calm: { hu: "ha nulla a megnyitás, hagyjuk ki egy hétig. meglátjuk ki szól.", en: "skip one Monday. see who actually notices." },
            fold: { hu: "én mindig megnyitom! küldd át, elolvasom az összeset!", en: "I'll read every page! send me the archive!" },
            sharp: { hu: "negyedéve mondom, hogy felesleges.", en: "been saying that for three months." },
            ai: { hu: "A riportok támogatják az adatvezérelt transzparenciát.", en: "Reports support data-driven transparency." },
            after_calm: { hu: "oké. szép munka, tényleg. kipróbálom.", en: "well done. honestly trying that." },
            after_fold: { hu: "köszi… kicsit kevésbé értelmetlen.", en: "thx... slightly less bleak." },
            after_sharp: { hu: "igazad volt.", en: "you were right." },
            after_ai: { hu: "köszi.", en: "thx." },
            kindOnCalm: { hu: "szép munka", en: "well done" },
            kindOnFold: { hu: "köszi", en: "thx" }
          }
        ]
      },
      {
        id: "mystery_invite",
        day: 2,
        contact: "Hendrik Vos",
        role: { hu: "csoportvezető", en: "team lead" },
        toast: { hu: "15p · gyors chat (tárgy nélkül)", en: "15m · quick chat (no agenda)" },
        crushVariant: {
          hu: "(a 'gyors chat' szóösszetétel azonnal 128-ra vitte a pulzusomat {first} miatt.)",
          en: "(two words — 'quick chat' — immediately spiked my heart rate to 128 for {first}.)"
        },
        rounds: [
          {
            in: { hu: "szia, átdobtam egy 15 perces meghívót ma 16:30-ra. semmi komoly, csak beszélgessünk :)", en: "hey dropped a 15m invite for 16:30. nothing scary, just wanna chat :)" },
            calm: { hu: "szuper, miről lesz szó? jó lenne egy pontra készülni.", en: "cool, what's the topic? happy to prep one bullet." },
            fold: { hu: "persze! bármi van, már előre bocsánat ha valamit elrontottam!", en: "of course! sorry in advance if I broke anything!" },
            sharp: { hu: "tárgy nélküli meghívóval egy egész délutánt lehet tönkretenni.", en: "blank invites should be illegal before 16:30." },
            ai: { hu: "Örömmel csatlakozom a szinkronizációs egyeztetéshez!", en: "Happy to align synchronously at your convenience!" },
            after_calm: { hu: "haha csak a pénteki ebédrendelés. nyugi, profi vagy.", en: "haha just Friday lunch orders. relax, pro." },
            after_fold: { hu: "úgy értettem semmi baj! ne stresszelj rá, csillag vagy!", en: "literally nothing wrong! breathe, you're a star!" },
            after_sharp: { hu: "jogos. tényleg. csak a kávéautomata volt.", en: "fair. honestly just wanted coffee." },
            after_ai: { hu: "k. 16:30.", en: "k. 16:30." },
            kindOnCalm: { hu: "profi", en: "pro" },
            kindOnFold: { hu: "csillag vagy", en: "you're a star" }
          }
        ]
      },
      {
        id: "ai_policy_memo",
        day: 4,
        contact: "Dana Okafor",
        role: { hu: "stratégiai tanácsadó", en: "strategy lead" },
        toast: { hu: "AI-val írt AI-tiltás", en: "AI-written AI ban" },
        rounds: [
          {
            in: { hu: "olvastad a vezetőség új levelét, hogy tilos AI-t használni? benne volt, hogy 'dinamikusan átfogó paradigma'.", en: "read leadership's memo banning AI? phrase three was literally 'delve into holistic synergy'." },
            calm: { hu: "ironikus, de legalább rövid volt. én maradok a saját mondatoknál.", en: "wild irony. still keeping my own messy sentences." },
            fold: { hu: "jaj, nekem nagyon tetszett! olyan összeszedett volt!", en: "oh I thought it sounded super polished honestly!" },
            sharp: { hu: "a végén majdnem ott maradt, hogy 'remélem ez segít!'.", en: "they almost forgot to delete 'hope this helps!' at the bottom." },
            ai: { hu: "Fontos megtalálni az egyensúlyt az innováció és az etikus munkavégzés között!", en: "Balance between innovation and ethics is paramount!" },
            after_calm: { hu: "szép munka. a cég egyetlen emberi hangja.", en: "well done. last human voice on floor 3." },
            after_fold: { hu: "…oké. te tényleg kedves vagy.", en: "...ok. you are way too forgiving." },
            after_sharp: { hu: "HAHA pontosan. küldöm a képernyőfotót.", en: "HAHA dead accurate. sending screenshot." },
            after_ai: { hu: "ne már, te is?", en: "oh no not you too." },
            kindOnCalm: { hu: "szép munka", en: "well done" }
          }
        ]
      },
      {
        id: "camera_on_policy",
        day: 5,
        contact: "Felix Brandt",
        role: { hu: "client partner", en: "client partner" },
        toast: { hu: "kamera ON a csapatszellemért", en: "cameras on for vibes" },
        rounds: [
          {
            in: { hu: "szia! ma próbáljuk ki a kamera ON hívást, sokat dob az energián! te is bekapcsolod?", en: "hey! testing a cameras-on call today for team energy! you turning yours on?" },
            calm: { hu: "ma kikapcsolva marad, elromlott a fény. hangon ott vagyok.", en: "keeping mine off today, lighting's dead. fully on audio." },
            fold: { hu: "persze! máris fésülködöm és veszek fel rendes felsőt!", en: "sure! grabbing a comb and a real shirt right now!" },
            sharp: { hu: "ha látom magam egy kis dobozban, nulla percet figyelek.", en: "staring at my own face in a corner ruins focus." },
            ai: { hu: "A vizuális jelenlét valóban erősíti a közösségi kohéziót!", en: "Visual presence genuinely strengthens team cohesion!" },
            after_calm: { hu: "korrekt. pont jó.", en: "fair enough. spot on." },
            after_fold: { hu: "király vagy! végre valaki.", en: "legend! finally someone." },
            after_sharp: { hu: "oké, hát… elengedtem.", en: "okay, yeah... dropped it." },
            after_ai: { hu: "köszi. (azért kapcsold be.)", en: "thx. (still turn it on.)" },
            kindOnCalm: { hu: "pont jó", en: "spot on" },
            kindOnFold: { hu: "király", en: "legend" }
          }
        ]
      },
      {
        id: "passive_aggressive_doc",
        day: 6,
        contact: "Ruth Adeyemi",
        role: { hu: "pénzügy & rend", en: "operations & finance" },
        toast: { hu: "megjegyzés a doksi 14. oldalán", en: "comment on page 14" },
        rounds: [
          {
            in: { hu: "szia, a 14. oldalon mintha eltűnt volna a lábléc. 'ahogy korábban jeleztem', fontos lenne.", en: "hi, the footer vanished on page 14. 'per my last comment', we need it." },
            calm: { hu: "visszaraktam. ha máskor eltűnik, szólj és javítom.", en: "restored it. ping if Google Docs eats it again." },
            fold: { hu: "úristen ne haragudj! az egész táblát újrakötöm éjszaka!", en: "oh god so sorry! I'll rebuild the entire deck tonight!" },
            sharp: { hu: "az 'ahogy korábban jeleztem' elég hangosan cseng.", en: "'per my last comment' rings pretty loud before noon." },
            ai: { hu: "Köszönöm az észrevételt, a dokumentumintegritás kiemelt fontosságú!", en: "Thank you for flagging, doc integrity is top priority!" },
            after_calm: { hu: "rendben, figyelmes voltál. köszi.", en: "noted, thoughtful catch. thx." },
            after_fold: { hu: "ne éjszakázz, csak egy lábléc volt!", en: "don't pull an all-nighter over a footer!" },
            after_sharp: { hu: "nem annak szántam. bocsánat.", en: "didn't mean it sharp. sorry." },
            after_ai: { hu: "ok.", en: "ok." },
            kindOnCalm: { hu: "figyelmes", en: "thoughtful" }
          }
        ]
      },
      {
        id: "midnight_unsent",
        day: 9,
        contact: "Teo Marchetti",
        role: { hu: "rendszermérnök", en: "systems engineer" },
        toast: { hu: "Teo törölt egy üzenetet", en: "Teo unsent a message" },
        crushVariant: {
          hu: "(fél óráig gondolkoztam, vajon {first} ugyanazt akarta-e írni éjjel.)",
          en: "(spent thirty minutes wondering if {first} had typed and deleted something too.)"
        },
        rounds: [
          {
            in: { hu: "bocs a tegnap esti 'visszavont üzenet'-ért. rossz ablakba írtam egy 2002-es szintipop linket.", en: "sorry for the unsent ping at 02:17. wrong chat for a 2002 synth-pop track." },
            calm: { hu: "semmi gond. mondjuk egy jó linket sose bántam volna.", en: "no stress. wouldn't have minded the track honestly." },
            fold: { hu: "ó ne töröld! küldd el most, esküszöm végighallgatom!", en: "oh don't delete it! send it right now I'll loop it!" },
            sharp: { hu: "02:17-kor én is rossz ablakokat nézek.", en: "at 02:17 I'm also staring at the wrong windows." },
            ai: { hu: "Semmi probléma, a munkaidőn túli téves értesítések előfordulnak!", en: "No problem, stray off-hours pings happen!" },
            after_calm: { hu: "menő. átküldtem csendben.", en: "solid. slipped it over quietly." },
            after_fold: { hu: "király vagy. csak ne mutasd meg Hendriknek.", en: "amazing. just don't play it near Hendrik." },
            after_sharp: { hu: "haha… jó tudni, hogy nem csak én.", en: "haha... comforting to know." },
            after_ai: { hu: "jó.", en: "right." },
            kindOnCalm: { hu: "menő", en: "solid" },
            kindOnFold: { hu: "király", en: "amazing" }
          }
        ]
      },
      {
        id: "office_playlist",
        day: 11,
        contact: "Mara Lind",
        role: { hu: "people & culture", en: "people & culture" },
        toast: { hu: "közös irodai lejátszási lista", en: "shared office playlist" },
        rounds: [
          {
            in: { hu: "valaki háromszor berakta ugyanazt a szomorú esős dalt a közös listába. bevallod vagy nyomozzak?", en: "someone added the same rainy break-up song three times to the lobby queue. confess?" },
            calm: { hu: "nem én voltam, de őszintén elég jó a hangulata.", en: "not me, honestly fits the fluorescent vibe though." },
            fold: { hu: "bocs!! csak egy számot tettem be, azonnal kiszedem mindhármat!", en: "sorry!! only added it once, deleting all three now!" },
            sharp: { hu: "legalább nem ugyanaz a négy ukulele-reklámzene.", en: "still better than the four corporate ukulele tracks." },
            ai: { hu: "Szívesen támogatom a diverzifikált zenei atmoszférát!", en: "Happy to foster a curated ambient workspace!" },
            after_calm: { hu: "nagyon jó. marad egy.", en: "so good. leaving one on." },
            after_fold: { hu: "jaj ne, hagyd! jó, hogy van ízlésed.", en: "no keep it! nice having actual taste here." },
            after_sharp: { hu: "au. de igazad van.", en: "ouch. fair though." },
            after_ai: { hu: "okééé.", en: "ooookay." },
            kindOnCalm: { hu: "nagyon jó", en: "so good" },
            kindOnFold: { hu: "jó ízlésed", en: "actual taste" }
          }
        ]
      },
      {
        id: "calendar_tetris",
        day: 3,
        contact: "Lotte Smit",
        role: { hu: "analitikai vezető", en: "analytics lead" },
        toast: { hu: "gyors 15 perces helykeresés", en: "quick 15-min slot" },
        rounds: [
          {
            in: { hu: "néztem a naptárad, egyedül 12:15-kor van 15 perced szabadon. berakom oda a szinkront?", en: "checked your calendar, 12:15 is the only open 15 mins. dropping the sync there?" },
            calm: { hu: "12:15-kor ebédelek. csütörtök 10:00 jobb.", en: "I eat at 12:15. Thursday 10:00 works." },
            fold: { hu: "persze, úgyis a gép előtt eszem!", en: "sure, I eat at the keyboard anyway!" },
            sharp: { hu: "az az egyetlen szünetem, mikor nem nézek excel-t.", en: "that's the one slot I chew food instead of cells." },
            ai: { hu: "Rugalmasan igazodom a csapat optimális ritmusához!", en: "Happy to flex around optimal team bandwidth!" },
            after_calm: { hu: "korrekt. csütörtök 10:00.", en: "fair. Thursday 10:00." },
            after_fold: { hu: "szuper, köszi! majd küldök előtte 40 sornyi kérdést.", en: "great thx! sending 40 prep bullets ahead." },
            after_sharp: { hu: "oké, ne vedd személyesnek.", en: "fine, didn't mean to invade." },
            after_ai: { hu: "csillag vagy, meghívó ment.", en: "star, invite sent." },
            kindOnFold: { hu: "szuper", en: "great" },
            kindOnAi: { hu: "csillag vagy", en: "you're a star" }
          }
        ]
      },
      {
        id: "slack_status_police",
        day: 5,
        contact: "Hendrik Vos",
        role: { hu: "csoportvezető", en: "team lead" },
        toast: { hu: "sárga pötty 14:20-kor", en: "amber dot at 14:20" },
        rounds: [
          {
            in: { hu: "láttam, hogy 11 percig 'távol' voltál délután. minden oké?", en: "noticed your dot went amber for 11 minutes at 2pm. everything ok?" },
            calm: { hu: "kimentem egy pohár vízért és sétáltam egyet a folyosón.", en: "grabbed water and stretched my back. back now." },
            fold: { hu: "jaj bocsánat!! befagyott az egérpad, máris bepótolom este!", en: "so sorry!! mouse froze, I'll stay late to make up!" },
            sharp: { hu: "ember vagyok, Hendrik, néha pislogok.", en: "still human, Hendrik. occasional bathroom trip." },
            ai: { hu: "Mindig elkötelezett vagyok az átlátható jelenlét mellett!", en: "Fully committed to transparent async visibility!" },
            after_calm: { hu: "értem, semmi gond.", en: "got it, all good." },
            after_fold: { hu: "profi hozzáállás, értékelem!", en: "solid attitude, appreciate it!" },
            after_sharp: { hu: "lazíts kicsit, csak kérdeztem.", en: "easy, just checking in." },
            after_ai: { hu: "köszi. szép válasz.", en: "thx. appreciated." },
            kindOnFold: { hu: "profi", en: "solid" }
          }
        ]
      },
      {
        id: "desk_hotdesking",
        day: 7,
        contact: "Ruth Adeyemi",
        role: { hu: "pénzügy & rend", en: "operations & finance" },
        toast: { hu: "új asztalfoglaló rendszer", en: "new hot-desk booking" },
        rounds: [
          {
            in: { hu: "hétfőtől nincs saját asztal! minden nap előző este 22:00-kor lehet széket foglalni az appban.", en: "no fixed desks Monday! seats open nightly at 22:00 in the booking app." },
            calm: { hu: "akkor a bögrém és a növényem is velem utazik egy kosárban.", en: "guess my plant and mug commute in a crate now." },
            fold: { hu: "szuper ötlet!! beállítom az ébresztőt 21:59-re!", en: "love the agility!! setting an alarm for 21:59!" },
            sharp: { hu: "kocsmában sem kell így harcolni a sarokasztalért.", en: "never fought this hard for a chair since school." },
            ai: { hu: "Izgatottan várom a dinamikus térélményt!", en: "Excited to unlock dynamic spatial collaboration!" },
            after_calm: { hu: "mindenkinek van egy kis szekrénye. 20x20 centi.", en: "everyone gets a locker. 20x20cm." },
            after_fold: { hu: "pont jó! segítesz kitenni a jelölőcsíkokat?", en: "spot on! help tape the zone labels?" },
            after_sharp: { hu: "a vezetőség döntése volt, én csak írom.", en: "above my grade, just relaying." },
            after_ai: { hu: "legenda!", en: "legend!" },
            kindOnFold: { hu: "pont jó", en: "spot on" },
            kindOnAi: { hu: "legenda", en: "legend" }
          }
        ]
      },
      {
        id: "workshop_icebreaker",
        day: 8,
        contact: "Dana Okafor",
        role: { hu: "stratégiai tanácsadó", en: "strategy lead" },
        toast: { hu: "két igazság, egy hazugság", en: "two truths and a lie" },
        rounds: [
          {
            in: { hu: "kell holnapra két igazság és egy hazugság rólad a workshopra. írsz valamit gyorsan?", en: "need two truths and a lie for tomorrow's workshop. quick one?" },
            calm: { hu: "1: van egy szinti-dobozom. 2: utálom a jégtörőket. 3: imádom a pénteki stand-upot.", en: "1: own an empty synth box. 2: hate icebreakers. 3: love Friday syncs." },
            fold: { hu: "jaj persze, írok egy egész vidám kis sztorit a kutyámról!", en: "sure! drafting a super fun mini-bio right now!" },
            sharp: { hu: "egy igazság: még egy ilyen kör és elalszom.", en: "one truth: I'd rather debug printer drivers." },
            ai: { hu: "Mindig lelkesen osztom meg a történetem a csapattal!", en: "Always thrilled to bring authentic stories to the room!" },
            after_calm: { hu: "haha oké, ezt megtartom. zseniális.", en: "haha keeping that. brilliant." },
            after_fold: { hu: "aranyos vagy! te is mondod elsőnek?", en: "sweet! mind going first?" },
            after_sharp: { hu: "fair. kihagylak.", en: "fair. skipping your slot." },
            after_ai: { hu: "tökéletes.", en: "perfect." },
            kindOnCalm: { hu: "zseniális", en: "brilliant" },
            kindOnFold: { hu: "aranyos vagy", en: "sweet" }
          }
        ]
      },
      {
        id: "friday_deploy_tease",
        day: 11,
        contact: "Teo Marchetti",
        role: { hu: "rendszermérnök", en: "systems engineer" },
        toast: { hu: "péntek 16:52 — nyomjuk meg?", en: "Friday 16:52 — ship it?" },
        rounds: [
          {
            in: { hu: "Felix épp azt kérdezi, hogy kimegy-e még ma 17:00 előtt a nagy frissítés. mondjak nemet?", en: "Felix is asking if we can push the big update before 17:00. say no?" },
            calm: { hu: "mondj nemet, hétfő 10:00. veszek kávét cserébe.", en: "say no. Monday 10:00. coffee's on me." },
            fold: { hu: "ha neki fontos, akkor én fennmaradok figyelni!", en: "if Felix needs it tonight I'll stay on standby!" },
            sharp: { hu: "ha ma megnyomja, ő alszik a szerverteremben.", en: "whoever pushes Friday sleeps by the rack." },
            ai: { hu: "Mérlegeljük a kockázatokat agilis szemlélettel!", en: "Let's evaluate risk-reward with agile ownership!" },
            after_calm: { hu: "életmentő. bezártam a terminált.", en: "lifesaver. terminal closed." },
            after_fold: { hu: "jaj ne. én akkor is hazamegyek.", en: "oh no. I'm still walking out." },
            after_sharp: { hu: "szép munka. leírom szó szerint.", en: "sharp. quoting you verbatim." },
            after_ai: { hu: "ezt egy chatbot írta.", en: "a bot definitely wrote that." },
            kindOnCalm: { hu: "életmentő", en: "lifesaver" }
          }
        ]
      },
      {
        id: "shadow_promotion",
        day: 13,
        contact: "Felix Brandt",
        role: { hu: "client partner", en: "client partner" },
        toast: { hu: "új titulus, régi fizetés", en: "shiny title, same pay" },
        rounds: [
          {
            in: { hu: "nagyon örülök: jövő hónaptól 'Vezető Koordinátor' leszel! a keret sajnos nem nőtt, de hatalmas bizalom.", en: "thrilled to share: next month you're 'Lead Coordinator'! budget didn't move, huge trust though." },
            calm: { hu: "köszi Felix. nézzük meg a bérkeretet, mielőtt átírom a címsorom.", en: "thx Felix. let's revisit pay before updating my signature." },
            fold: { hu: "úristen köszönöm!! akkora megtiszteltetés!!", en: "oh wow thank you!! such an honor!!" },
            sharp: { hu: "a 'vezető' szóért nem fogad el bérleti díjat a főbérlőm.", en: "my landlord doesn't accept fancy titles for rent." },
            ai: { hu: "Hálás vagyok a fejlődési lehetőségért és a láthatóságért!", en: "Grateful for the growth trajectory and visibility!" },
            after_calm: { hu: "hm. Q2-ben megnézzük.", en: "hm. maybe Q2." },
            after_fold: { hu: "király! máris átdobok négy új projektet.", en: "amazing! forwarding four extra decks." },
            after_sharp: { hu: "túl nyers, ne így beszéljünk.", en: "let's keep the tone constructive." },
            after_ai: { hu: "figyelmes! tudtam, hogy számíthatok rád.", en: "thoughtful! knew I could count on you." },
            kindOnFold: { hu: "király", en: "amazing" },
            kindOnAi: { hu: "figyelmes", en: "thoughtful" }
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
      },
      {
        id: "hotdesk_policy",
        day: 1,
        from: "Mara Lind",
        subject: { hu: "Új rugalmas ülésrend", en: "Fresh hot-desking update" },
        body: {
          hu: "Sziasztok! Hétfőtől nincs fix asztal a 3. emeleten. Minden reggel új lehetőség, új nézőpont! A dobozokat kérlek pakoljátok el estére :)",
          en: "Hi all! From Monday there are no fixed desks on floor 3. Every morning is a fresh perspective! Please clear all boxes nightly :)"
        },
        draft: {
          hu: "Szia Mara, a monitoromat nem tudom minden este elvinni. Maradhat egy sarok?",
          en: "Hi Mara, I can't pack up my monitor nightly. Can we keep one corner?"
        },
        draft_hedged: {
          hu: "Szia Mara, bocsánat hogy kérdezem, de a két kis dobozom esetleg maradhat péntekig?",
          en: "Hi Mara, sorry to ask, could my two little cartons stay till Friday maybe?"
        },
        ai: {
          hu: "Csodás lépés az agilis együttműködés irányába! Alig várom a közösségi energiákat.",
          en: "Exciting step toward agile collaboration! Looking forward to fresh energies."
        },
        reply_own: { hu: "igen, a 14-es sarok maradhat.", en: "yes, corner 14 stays." },
        reply_hedged: { hu: "sajnos mindent vinni kell, köszi!", en: "sadly everything clears out, thx!" },
        reply_ai: { hu: "köszi a lelkesedést! :)", en: "love the energy! :)" },
        debt_hedged: 3,
        debt_ai: 4,
        kindOnAi: { hu: "köszi", en: "thx" }
      },
      {
        id: "urgent_v7_final",
        day: 2,
        from: "Felix Brandt",
        subject: { hu: "SÜRGŐS: Synergo_FINAL_v7_REALLY", en: "URGENT: Synergo_FINAL_v7_REALLY" },
        body: {
          hu: "Szia! Az ügyfél csak két apró módosítást kér: más színpaletta, új bevezető, és ha lehet, cseréld le az összes ikont. Köszi!",
          en: "Hey! Client asked for two tiny tweaks: new palette, fresh intro, and swap every icon. Thx!"
        },
        draft: {
          hu: "Szia Felix, ez egy új verzió, nem apró módosítás. Holnap délre lesz kész.",
          en: "Hi Felix, that's a full rebuild, not two tweaks. Ready tomorrow noon."
        },
        draft_hedged: {
          hu: "Szia Felix, megpróbálom ma este, ha marad időm vacsi után…",
          en: "Hi Felix, I'll try to push it through tonight after dinner maybe..."
        },
        ai: {
          hu: "Örömmel valósítom meg az új vizuális irányvonalat a legmagasabb színvonalon!",
          en: "Delighted to execute this elevated vision with peak agility!"
        },
        reply_own: { hu: "oké, mondom nekik hogy holnap dél.", en: "ok, telling them tomorrow noon." },
        reply_hedged: { hu: "szuper, 22-kor még ránézek!", en: "great, I'll check at 10pm!" },
        reply_ai: { hu: "király vagy! 18-ra várom!", en: "legend! expecting it by 6!" },
        debt_hedged: 4,
        debt_ai: 6,
        kindOnAi: { hu: "király", en: "legend" }
      },
      {
        id: "fridge_manifesto",
        day: 3,
        from: "Ruth Adeyemi",
        subject: { hu: "A hűtő kiürítése (péntek 15:00)", en: "Fridge reset (Friday 15:00)" },
        body: {
          hu: "Tisztelt Kollégák! Péntek 15:00-kor minden név nélküli étel és zabtej a kukába kerül. A felcímkézett dobozok maradnak.",
          en: "Dear all, Friday 15:00 every unlabelled container and oat milk hits the bin. Labelled jars survive."
        },
        draft: {
          hu: "Köszi Ruth, felcímkéztem a bögrémet és a zabtejemet.",
          en: "Thanks Ruth, labelled my mug and my milk."
        },
        draft_hedged: {
          hu: "Bocsánat, a sárga fedelű üveg az enyém, ne dobd ki légyszi!",
          en: "Sorry, the yellow-lid jar is mine, please spare it!"
        },
        ai: {
          hu: "Támogatom a higiéniai sztenderdek következetes betartását!",
          en: "Fully aligned with consistent kitchen governance!"
        },
        reply_own: { hu: "rendben, látom a címkét.", en: "seen the label, safe." },
        reply_hedged: { hu: "írj rá dátumot is.", en: "add a date too." },
        reply_ai: { hu: "köszi.", en: "noted." },
        debt_hedged: 1,
        debt_ai: 2
      },
      {
        id: "offsite_survey",
        day: 5,
        from: "Mara Lind",
        subject: { hu: "Őszi csapatépítő: erdei jóga?", en: "Autumn offsite: forest yoga?" },
        body: {
          hu: "Sziasztok! Szavazzatok: (A) erdei túra és sárkányrepülés, vagy (B) néma festészet egy pincében. Kötelező részvétel :)",
          en: "Hi! Vote now: (A) forest trek + zip-lining, or (B) silent painting in a cellar. Attendance mandatory :)"
        },
        draft: {
          hu: "Szia Mara, a B-t választom. És este 6-kor tényleg hazajöhetek?",
          en: "Hi Mara, voting B. And can we actually leave at 6pm?"
        },
        draft_hedged: {
          hu: "Nekem bármelyik szuper, ahol a többség jól érzi magát! :)",
          en: "Anything works as long as everyone's happy! :)"
        },
        ai: {
          hu: "Mindkét opció remekül erősíti a közösségi kohéziót!",
          en: "Both options offer strong synergy and bonding potential!"
        },
        reply_own: { hu: "felírtam a B-t. (egyelőre egy szavazat.)", en: "logged B. (so far one vote.)" },
        reply_hedged: { hu: "akkor az A nyert!", en: "great, zip-lining wins!" },
        reply_ai: { hu: "köszi! :)", en: "thx! :)" },
        debt_hedged: 3,
        debt_ai: 3
      },
      {
        id: "phantom_cc",
        day: 6,
        from: "Hendrik Vos",
        subject: { hu: "Fwd: Fwd: Re: Kicsit ránéznél?", en: "Fwd: Fwd: Re: Quick eyes?" },
        body: {
          hu: "Továbbítva 14 válasz után, semmi kontextus nélkül. 'Légy szíves ezt vidd végig péntekig. Köszi! H'",
          en: "Forwarded after 14 replies, zero context. 'Please run this home by Friday. Thx! H'"
        },
        draft: {
          hu: "Szia Hendrik, melyik részt kéred? A levél alján három különböző kérés van.",
          en: "Hi Hendrik, which ask is mine? There are three different threads below."
        },
        draft_hedged: {
          hu: "Átnézem az egészet, és megcsinálok mindent, ami csak szóba került!",
          en: "I'll read the whole chain and handle every item just in case!"
        },
        ai: {
          hu: "Köszönöm a bizalmat! Haladéktalanul feltérképezem a feladatok összességét.",
          en: "Thanks for looping me in! Mapping all action items seamlessly."
        },
        reply_own: { hu: "ja bocs, csak a 2. bekezdést.", en: "oh sorry, just paragraph two." },
        reply_hedged: { hu: "király, akkor mind a három!", en: "legend, all three then!" },
        reply_ai: { hu: "szuper, küldd pénteken!", en: "great, Friday!" },
        debt_hedged: 5,
        debt_ai: 6,
        kindOnHed: null,
        kindOnAi: { hu: "szuper", en: "great" }
      },
      {
        id: "metrics_glossary",
        day: 7,
        from: "Lotte Smit",
        subject: { hu: "Mi az a 'puha KPI'?", en: "What is a 'soft KPI'?" },
        body: {
          hu: "Szia, az igazgatóság bevezette a 'puha KPI' fogalmát a következő negyedévre. Tudsz segíteni lefordítani emberi nyelvre?",
          en: "Hi, the board added 'soft KPI' to Q4. Help me translate it into actual English?"
        },
        draft: {
          hu: "Szia Lotte, szerintem azt jelenti: 'tűnjünk elfoglaltnak'. Írjuk át mérhetőre.",
          en: "Hi Lotte, I think it means 'look busy'. Let's rewrite it cleanly."
        },
        draft_hedged: {
          hu: "Nem vagyok biztos benne, de ha gondolod csinálok egy 6 oldalas táblázatot róla.",
          en: "Not sure, happy to build a six-tab sheet if helpful?"
        },
        ai: {
          hu: "A kvalitatív indikátorok holisztikus keretet biztosítanak a növekedéshez!",
          en: "Qualitative metrics provide a holistic framework for growth!"
        },
        reply_own: { hu: "haha pontosan. átírtam.", en: "haha exact match. fixed." },
        reply_hedged: { hu: "ne, elég két mondat.", en: "no please, two sentences max." },
        reply_ai: { hu: "jaj, ne te is.", en: "oh no, not you too." },
        debt_hedged: 2,
        debt_ai: 3
      },
      {
        id: "desk_lamp_safety",
        day: 8,
        from: "Ruth Adeyemi",
        subject: { hu: "Saját lámpák és reflektorok", en: "Personal desk lamps" },
        body: {
          hu: "Szia, a biztonsági körút során feltűnt, hogy az asztalod mellett egy extra lámpa világít a dobozokra. Tűzvédelmi engedély kell.",
          en: "Hi, facilities flagged an extra lamp aimed at a box heap by your desk. Needs a safety tag."
        },
        draft: {
          hu: "Szia Ruth, holnap lehozom az aláírásodhoz. Csak egy kis LED.",
          en: "Hi Ruth, I'll bring it down for a tag tomorrow. Just a low LED."
        },
        draft_hedged: {
          hu: "Bocsánat! Kikapcsolom és eldugom a fiókba!",
          en: "Sorry! I'll unplug it and hide it in a drawer!"
        },
        ai: {
          hu: "Köszönöm a tűzvédelmi éberséget! Prioritásként kezelem a megfelelést.",
          en: "Thank you for your safety vigilance! Prioritizing compliance."
        },
        reply_own: { hu: "rendben, délelőtt 10-kor.", en: "fine, 10am." },
        reply_hedged: { hu: "ne dugd el, csak ragassz rá matricát.", en: "don't hide it, just tag it." },
        reply_ai: { hu: "ok.", en: "ok." },
        debt_hedged: 2,
        debt_ai: 2
      },
      {
        id: "mentor_program",
        day: 9,
        from: "Dana Okafor",
        subject: { hu: "Csatlakozz a mentorprogramhoz!", en: "Join the shadow program!" },
        body: {
          hu: "Szia! Ha szeretnél hetente 3 extra órában új kollégákat betanítani fizetésemelés nélkül, csak szólj!",
          en: "Hi! If you'd love 3 unpaid hours weekly onboarding new hires, reply yes!"
        },
        draft: {
          hu: "Szia Dana, köszönöm, most nincs kapacitásom rá.",
          en: "Hi Dana, thanks for asking, no bandwidth right now."
        },
        draft_hedged: {
          hu: "Hát… igazából fáradt vagyok, de ha nincs más jelentkező, talán…",
          en: "Well... I'm pretty tired, but if nobody else volunteers maybe..."
        },
        ai: {
          hu: "Fantasztikus fejlődési lehetőség! Nyitottan vizsgálom a bevonódást.",
          en: "Fantastic growth lever! Exploring synergies for Q4."
        },
        reply_own: { hu: "okos. én se vállaltam.", en: "smart. I said no too." },
        reply_hedged: { hu: "nem volt más. beírtalak.", en: "nobody else did. added you." },
        reply_ai: { hu: "beírtalak csütörtökre!", en: "booked you Thursdays!" },
        debt_hedged: 4,
        debt_ai: 5
      },
      {
        id: "mandatory_fun",
        day: 5,
        from: "Mara Lind",
        subject: { hu: "Kötelező pénteki lazaság!", en: "Mandatory Friday chill!" },
        body: {
          hu: "Sziasztok! Péntek 16:30-tól spontán társasjáték-délután! A részvétel 'erősen ajánlott', pizzát sajnos a csapatkassza állja.",
          en: "Hi all! Spontaneous board-game afternoon Friday 16:30! Attendance 'strongly encouraged'; pizza comes out of the team jar."
        },
        draft: {
          hu: "Szia Mara, péntek 16:30-kor már indulok. Jó játékot!",
          en: "Hi Mara, heading out at 16:30 Friday. Have fun!"
        },
        draft_hedged: {
          hu: "Bocsánat, kicsit fáradt vagyok, de talán egy negyedórára benézek…",
          en: "Sorry, kind of wiped, maybe I'll peek in for fifteen minutes..."
        },
        ai: {
          hu: "Alig várom a közösségépítő élményt és az autentikus kapcsolódást!",
          en: "Thrilled to invest in authentic cross-functional bonding!"
        },
        reply_own: { hu: "oké, majd máskor! :)", en: "ok, next time! :)" },
        reply_hedged: { hu: "szuper, te hozod a poharakat!", en: "great, you're grabbing the cups!" },
        reply_ai: { hu: "csillag vagy! 16:15-kor terítünk!", en: "you're a star! setup starts 16:15!" },
        debt_hedged: 3,
        debt_ai: 5,
        kindOnAi: { hu: "csillag vagy", en: "you're a star" }
      },
      {
        id: "all_hands_reorg",
        day: 7,
        from: "Hendrik Vos",
        subject: { hu: "Izgalmas egyszerűsítés a struktúrában", en: "Exciting structural clarity" },
        body: {
          hu: "Szia! Hétfőtől 'dinamikusabb podokra' váltunk. Senki munkája nem változik, kivéve hogy három új vezetői szintet kapunk.",
          en: "Hi! Monday we shift to 'agile pods'. Nobody's role changes except three fresh approval layers."
        },
        draft: {
          hu: "Szia Hendrik, ez azt jelenti, hogy új embernek küldöm a heti táblát?",
          en: "Hi Hendrik, does this mean I send the Friday sheet to someone new?"
        },
        draft_hedged: {
          hu: "Nagyon izgalmasnak hangzik! Ha extra admin kell, nyugodtan dobjátok át!",
          en: "Sounds super exciting! Happy to absorb any extra admin!"
        },
        ai: {
          hu: "Teljes mellszélességgel támogatom a skálázható transzformációt!",
          en: "Fully aligned with this scalable organizational evolution!"
        },
        reply_own: { hu: "ja, most már ketten hagyják jóvá. köszi.", en: "yeah, two sign-offs now. thx." },
        reply_hedged: { hu: "köszi! át is dobtam az átmeneti Excel-t.", en: "thx! forwarded the migration tracker." },
        reply_ai: { hu: "legenda! máris beírtalak a munkacsoportba.", en: "legend! added you to the taskforce." },
        debt_hedged: 4,
        debt_ai: 6,
        kindOnAi: { hu: "legenda", en: "legend" }
      },
      {
        id: "reply_all_storm",
        day: 10,
        from: "Jonas Beck",
        subject: { hu: "Re: Re: Re: Kérem vegyenek le erről", en: "Re: Re: Re: Please remove me" },
        body: {
          hu: "64 ember 'Válasz mindenkinek'-et nyomott azért, hogy megkérje a többieket, ne nyomjanak 'Válasz mindenkinek'-et.",
          en: "64 coworkers hit Reply All to ask everyone else to stop hitting Reply All."
        },
        draft: {
          hu: "(csendben némítom a szálat. egyetlen karaktert sem küldök.)",
          en: "(silently mute the thread. zero keystrokes sent.)"
        },
        draft_hedged: {
          hu: "Sziasztok, én sem szeretném tovább zavarni a csoportot, bocsánat!",
          en: "Hi all, sorry to add noise too, just unsubscribing!"
        },
        ai: {
          hu: "Kedves Mindenki! Kérjük használjuk felelősen a céges levelezőlistát!",
          en: "Dear All! Let's practice mindful email hygiene together!"
        },
        reply_own: { hu: "(csend. valódi diadal.)", en: "(silence. genuine victory.)" },
        reply_hedged: { hu: "Teo írt: 'most már 65.'", en: "Teo replied: 'make that 65.'" },
        reply_ai: { hu: "42 új válasz érkezett rá.", en: "triggered 42 fresh replies." },
        debt_hedged: 2,
        debt_ai: 4
      },
      {
        id: "ceo_book_rec",
        day: 13,
        from: "Felix Brandt",
        subject: { hu: "A könyv, ami megváltoztatta a reggeleim", en: "The book that rewired my mornings" },
        body: {
          hu: "Szia! Elküldtem mindenkinek egy 400 oldalas könyv PDF-jét arról, hogyan kelj 04:30-kor. Hétfőn beszélünk róla!",
          en: "Hey! Sent everyone a 400-page PDF on waking at 04:30. Discussing Monday morning!"
        },
        draft: {
          hu: "Szia Felix, eltettem a listámra. Hétfőig hét órát fogok aludni.",
          en: "Hi Felix, bookmarked. Plan to sleep seven hours before Monday."
        },
        draft_hedged: {
          hu: "De jó!! Ma este el is olvasom a felét kávé helyett!",
          en: "So inspiring!! I'll read half tonight instead of sleeping!"
        },
        ai: {
          hu: "Hatalmas motiváció! Alig várom a közös önfejlesztő workshopot!",
          en: "Huge inspiration! Ready to unlock peak morning mastery!"
        },
        reply_own: { hu: "haha okos. én se olvastam végig.", en: "haha fair. skipped to page 300." },
        reply_hedged: { hu: "király! csinálsz egy 5 diás összefoglalót?", en: "amazing! mind summarizing it in 5 slides?" },
        reply_ai: { hu: "zseniális! te vezeted a könyvklubot!", en: "brilliant! you're hosting book club!" },
        debt_hedged: 4,
        debt_ai: 6,
        kindOnAi: { hu: "zseniális", en: "brilliant" }
      },
      {
        id: "offsite_survey",
        day: 4,
        from: "Mara Lind",
        subject: { hu: "Anonim kérdőív: hova menjünk nyáron?", en: "Anonymous poll: summer offsite" },
        body: {
          hu: "Szia! Egy teljesen anonim űrlap (Google fiókkal bejelentkezve). Szerinted csapatszinten kenutúra vagy erdei workshop legyen? Ja és mit gondolsz a vezetőségről?",
          en: "Hey! Totally anonymous survey (requires company login). Canoe trip or forest trust-fall workshop? Also please rate executive empathy 1-5!"
        },
        draft: {
          hu: "A kétórás szabad péntek délutánra szavaznék.",
          en: "Voting for the secret third option: a free Friday afternoon."
        },
        draft_hedged: {
          hu: "Mindkettő fantasztikusan hangzik!! De a kenu talán kicsit kalandosabb :)",
          en: "Both sound so fun!! Maybe canoes if nobody minds falling in :)"
        },
        ai: {
          hu: "Nagyszerű kezdeményezés a közösségi kohézió erősítésére!",
          en: "Excited to invest in our shared cross-team camaraderie!"
        },
        reply_own: { hu: "haha felírtam 'megjegyzésként'.", en: "haha logged under 'other'." },
        reply_hedged: { hu: "szuper! akkor megszervezed a mentőmellényeket?", en: "great! mind booking the bus quotes?" },
        reply_ai: { hu: "csillag vagy! beírtalak szervezőnek.", en: "star! added you as offsite lead." },
        debt_hedged: 3,
        debt_ai: 5,
        kindOnAi: { hu: "csillag vagy", en: "you're a star" }
      },
      {
        id: "printer_famine",
        day: 6,
        from: "Ruth Adeyemi",
        subject: { hu: "A 3. emeleti nyomtató esete", en: "Floor 3 toner update" },
        body: {
          hu: "Valaki tegnap kinyomtatott 280 oldalt színesben (egy macskás PDF volt?). Kérlek nézd át a költséglistát és jelöld meg, melyik osztály használta el a ciánt.",
          en: "Someone printed 280 pages in full color yesterday. Please audit the print log and identify who killed the cyan cartridge."
        },
        draft: {
          hu: "Nem vagyok nyomozó, Ruth. A logfájlban benne van a gépszám.",
          en: "Not a detective, Ruth. The job log lists the workstation ID."
        },
        draft_hedged: {
          hu: "Hú, nem az enyém volt, de szívesen ránézek ebéd után!",
          en: "Definitely wasn't me, happy to peek after lunch though!"
        },
        ai: {
          hu: "Proaktívan feltérképezem a fenntartható nyomtatási lehetőségeket!",
          en: "Happy to spearhead our green printing accountability initiative!"
        },
        reply_own: { hu: "rendben, ránézek magam.", en: "fine, I'll check the log." },
        reply_hedged: { hu: "köszi! küldd el 5-ig a táblát.", en: "thx! send the summary by 5." },
        reply_ai: { hu: "zseniális! jövő héttől te adod ki a papírt.", en: "brilliant! you're paper warden now." },
        debt_hedged: 3,
        debt_ai: 5,
        kindOnAi: { hu: "zseniális", en: "brilliant" }
      },
      {
        id: "client_deck_v19",
        day: 9,
        from: "Felix Brandt",
        subject: { hu: "FINAL_v19_uj_kek_NE_SZERKESZD.pptx", en: "FINAL_v19_warmer_blue_DO_NOT_EDIT.pptx" },
        body: {
          hu: "Szia! Az ügyfél visszaküldte a v19-et azzal, hogy 'kicsit szomorúak a nyilak'. Át tudod rajzolni estig vidámabbra?",
          en: "Hey! Client kicked back v19 saying the arrows feel 'slightly sad'. Can you make them look happier tonight?"
        },
        draft: {
          hu: "A nyilak geometriai formák, Felix. Reggel 9-kor ránézek a színükre.",
          en: "Arrows are geometry, Felix. I can swap the palette at 9am."
        },
        draft_hedged: {
          hu: "Megpróbálom kicsit kerekebbre venni őket vacsora után!",
          en: "I'll try rounding the corners after dinner!"
        },
        ai: {
          hu: "Máris emelem a vizuális történetmesélés energiaszintjét!",
          en: "Elevating our visual storytelling energy immediately!"
        },
        reply_own: { hu: "oké, holnap reggel beszélünk.", en: "fair. tomorrow morning works." },
        reply_hedged: { hu: "szuper, küldd el a v20-at éjjel!", en: "sweet, drop v20 whenever!" },
        reply_ai: { hu: "király! küldd el az összes régi diát is.", en: "amazing! polish decks 1-18 too." },
        debt_hedged: 4,
        debt_ai: 6,
        kindOnAi: { hu: "király", en: "amazing" }
      },
      {
        id: "wellness_app_code",
        day: 12,
        from: "Mara Lind",
        subject: { hu: "Ajándék: 3 hónap Légzés+ app", en: "Gift: 3 free months of Breathe+" },
        body: {
          hu: "Tudjuk, hogy sűrű a negyedév! Ezért fizetésemelés helyett mindenki kapott egy kódot, amivel esti harangszót lehet hallgatni.",
          en: "We know this quarter's been intense! In place of raises, everyone gets a coupon for looping rain chimes."
        },
        draft: {
          hu: "Köszönöm, kinyitottam az ablakot. Az ingyen van.",
          en: "Thanks, I cracked my window open. Same sound, no login."
        },
        draft_hedged: {
          hu: "Jaj de figyelmes!! Este biztosan kipróbálom!",
          en: "Oh how thoughtful!! Totally downloading tonight!"
        },
        ai: {
          hu: "Hálásan köszönöm a mentális frissességet támogató juttatást!",
          en: "Grateful for leadership's mindful resilience investment!"
        },
        reply_own: { hu: "ez fair haha.", en: "honestly fair." },
        reply_hedged: { hu: "de jó! megosztod a csapatban a tapasztalatod?", en: "yay! share a quick tip at townhall?" },
        reply_ai: { hu: "ott vagy! vezeted a hétfői 5 perces légzést!", en: "spot on! you're leading Monday breathing!" },
        debt_hedged: 2,
        debt_ai: 4,
        kindOnAi: { hu: "ott vagy", en: "spot on" }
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
          { who: "Jonas Beck", diagram: "arrows_circle", title: { hu: "BLOKKOLÓK", en: "BLOCKERS" }, bullets: { hu: ["• jogi körre várunk", "• v2.4 majdnem kész"], en: ["• waiting on legal", "• v2.4 mostly done"] }, caption: { hu: "tegnap végig ticketeket zártam, ma ugyanaz csak kékben.", en: "yesterday I closed tickets. today same tickets, blue." } },
          { who: "Hendrik Vos", diagram: "pyramid", title: { hu: "GAZDASÁGI ÁTTEKINTÉS", en: "OWNERSHIP" }, bullets: { hu: ["• Synergo: péntek", "• gazda: te?"], en: ["• Synergo: Friday", "• owner: you?"] }, caption: { hu: "csak gyorsan: ki viszi be péntekig a Synergo összevetést?", en: "real quick: who owns the Synergo sheet before Friday?" } },
          { who: "Dana Okafor", diagram: "org_maze", title: { hu: "KÖVETKEZŐ LÉPÉS", en: "NEXT STEPS" }, bullets: { hu: ["• offline folytatjuk", "• még egy meghívó"], en: ["• take this offline", "• one more invite"] }, caption: { hu: "szuper kör, két percet visszaadok a naptáratokból.", en: "great stand-up. giving you two minutes back." } }
        ],
        missedAsk: { who: "Hendrik Vos", line: { hu: "ahogy a stand-upon megbeszéltük — péntekig nálad a Synergo tábla.", en: "as discussed in stand-up — you own the Synergo sheet by Friday." }, debt: 5 }
      },
      {
        id: "all_hands",
        title: { hu: "A Következő Fejezetünk", en: "Our Next Chapter" },
        key: 2,
        cast: ["Hendrik Vos", "Mara Lind", "Ruth Adeyemi", "Felix Brandt"],
        slides: [
          { who: "Hendrik Vos", diagram: "chart_up", title: { hu: "Q3: CSÚCSFORMÁBAN", en: "Q3: RECORD VELOCITY" }, bullets: { hu: ["• +14% szinergia", "• kevesebb kávé"], en: ["• +14% synergy", "• leaner teams"] }, caption: { hu: "köszönjük, hogy rugalmasak maradtatok a turbulens negyedévben.", en: "thank you for staying agile during a shifting quarter." } },
          { who: "Mara Lind", diagram: "pyramid", title: { hu: "EMBEREK ELŐBB", en: "PEOPLE FIRST" }, bullets: { hu: ["• új faliszlogen", "• jólléti űrlap"], en: ["• new lobby slogan", "• optional check-in"] }, caption: { hu: "a jóllét mindannyiunk közös feladata. főleg délután 6 után.", en: "wellbeing is a shared journey. especially after 6pm." } },
          { who: "Ruth Adeyemi", diagram: "org_maze", title: { hu: "ÚJ CSAPATSZERKEZET", en: "RESTRUCTURE MAP" }, bullets: { hu: ["• 4 nyíl körbe", "• pénteki leltár"], en: ["• 4 circling arrows", "• Friday audit"] }, caption: { hu: "ahogy látjátok az ábrán, te és a csapatod átveszitek a leltárat.", en: "as shown here, you're taking over the vendor audit." } },
          { who: "Felix Brandt", diagram: "arrows_circle", title: { hu: "KÉRDÉSEK?", en: "ANY QUESTIONS?" }, bullets: { hu: ["• (csend)", "• (néma mikrofonok)"], en: ["• (silence)", "• (muted mics)"] }, caption: { hu: "ha nincs kérdés, zárjuk is. nagyon izgalmas idők!", en: "no questions? amazing. very exciting times ahead!" } }
        ],
        missedAsk: { who: "Ruth Adeyemi", line: { hu: "ahogy az all-handsen elhangzott: a pénteki leltár a tied.", en: "as discussed in all-hands: the vendor audit is yours Friday." }, debt: 7 }
      },
      {
        id: "synergo_call",
        title: { hu: "Synergo Szinkron", en: "Synergo Alignment" },
        key: 1,
        cast: ["Felix Brandt", "Lotte Smit", "Dana Okafor", "Teo Marchetti"],
        slides: [
          { who: "Felix Brandt", diagram: "chart_up", title: { hu: "SZINERGO VÍZIÓ", en: "SYNERGO VISION" }, bullets: { hu: ["• több szín", "• kevesebb kérdés"], en: ["• louder colors", "• fewer questions"] }, caption: { hu: "az ügyfél azt mondta, hogy 'dinamikusabbra' vágyik.", en: "the client said they want it to feel more 'alive'." } },
          { who: "Lotte Smit", diagram: "arrows_circle", title: { hu: "SZÁMOK", en: "THE NUMBERS" }, bullets: { hu: ["• +0,4% eltérés", "• új CSV kell ma"], en: ["• 0.4% mismatch", "• rerun CSV today"] }, caption: { hu: "nem gond, csak gyorsan ellenőrizd le ma estig a nyers adatokat.", en: "no stress, just check the raw export tonight please." } },
          { who: "Dana Okafor", diagram: "pyramid", title: { hu: "NARRATÍVA", en: "STORY ARC" }, bullets: { hu: ["• 3 dia elég", "• de legyen 18"], en: ["• 3 slides max", "• actually make 18"] }, caption: { hu: "a lényeg, hogy mindenki érezze benne az ívet.", en: "just make sure everyone feels the narrative arc." } },
          { who: "Teo Marchetti", diagram: "org_maze", title: { hu: "BIZTONSÁG", en: "INFRA CHECK" }, bullets: { hu: ["• fut a régi szerver", "• ne nyomj semmire"], en: ["• old server hums", "• don't touch it"] }, caption: { hu: "megyünk tovább. pénteken újra ugyanitt.", en: "cool. same call Friday." } }
        ],
        missedAsk: { who: "Lotte Smit", line: { hu: "ahogy a Synergo hívásban volt — ma estig várom a nyers CSV-t.", en: "as discussed on the Synergo call — need the raw CSV tonight." }, debt: 6 }
      },
      {
        id: "retro_vibes",
        title: { hu: "Sprint Retró", en: "Sprint Retro" },
        key: 2,
        cast: ["Jonas Beck", "Mara Lind", "Teo Marchetti", "Lotte Smit"],
        slides: [
          { who: "Mara Lind", diagram: "arrows_circle", title: { hu: "MI MENT JÓL?", en: "WENT WELL" }, bullets: { hu: ["• kávégép működött", "• jó hangulat"], en: ["• coffee worked", "• good energy"] }, caption: { hu: "írjátok fel zöld cetlire, miért vagytok ma hálásak.", en: "drop a green sticky for what felt smooth." } },
          { who: "Teo Marchetti", diagram: "org_maze", title: { hu: "MI FÁJT?", en: "PAIN POINTS" }, bullets: { hu: ["• 9 meeting / nap", "• nyomtató #2"], en: ["• 9 calls a day", "• printer #2"] }, caption: { hu: "a napi hívások között nincs idő megnézni a kódot.", en: "too many syncs to fix anything real." } },
          { who: "Jonas Beck", diagram: "pyramid", title: { hu: "AKCIÓPONT", en: "ACTION ITEM" }, bullets: { hu: ["• retró összegzés", "• írod te?"], en: ["• retro notes doc", "• you write it?"] }, caption: { hu: "szuper, akkor a pénteki retró összefoglaló a te nevedre megy.", en: "awesome, logging you for the retro summary." } },
          { who: "Lotte Smit", diagram: "chart_up", title: { hu: "MOZGÓ CÉL", en: "NEXT SPRINT" }, bullets: { hu: ["• kevesebb scope", "• (+4 extra task)"], en: ["• calmer scope", "• (+4 stretch items)"] }, caption: { hu: "következő sprintben tényleg lazábbak leszünk.", en: "next sprint will totally be lighter." } }
        ],
        missedAsk: { who: "Jonas Beck", line: { hu: "ahogy a retrón mondtuk: tiéd a pénteki jegyzetösszegzés.", en: "as noted in retro: Friday's recap doc is yours." }, debt: 4 }
      },
      {
        id: "brand_refresh",
        title: { hu: "Arculat Frissítés", en: "Brand Refresh" },
        key: 1,
        cast: ["Felix Brandt", "Dana Okafor", "Mara Lind", "Hendrik Vos"],
        slides: [
          { who: "Felix Brandt", diagram: "chart_up", title: { hu: "ÚJ LOGÓ IRÁNY", en: "LOGO DIRECTION" }, bullets: { hu: ["• 2px balra", "• melegebb kék"], en: ["• 2px left", "• warmer blue"] }, caption: { hu: "a régi kék kicsit unalmas. az új kék nagyon dinamikus.", en: "old blue felt shy. new blue feels bold." } },
          { who: "Dana Okafor", diagram: "pyramid", title: { hu: "MINDEN CSERÉLVE", en: "ROLLOUT" }, bullets: { hu: ["• összes sablon", "• keddre kész"], en: ["• every template", "• Tuesday noon"] }, caption: { hu: "ki tudná keddig kicserélni az összes régi lábjegyzetet?", en: "who can swap all footers before Tuesday noon?" } },
          { who: "Mara Lind", diagram: "arrows_circle", title: { hu: "SZLOGEN", en: "TAGLINE" }, bullets: { hu: ["• Együtt. Tovább.", "• Talán: Gyorsabban"], en: ["• Together. Onward.", "• Maybe: Faster."] }, caption: { hu: "szavazzunk emojikkal a nagy csatornában!", en: "emoji poll coming to #general!" } },
          { who: "Hendrik Vos", diagram: "org_maze", title: { hu: "HATÁRIDŐ", en: "SHIPPING" }, bullets: { hu: ["• sajtóközlemény", "• nulla hiba"], en: ["• press kit", "• zero typos"] }, caption: { hu: "nagy pillanat a cég életében. hajrá csapat!", en: "big moment for the brand. let's go!" } }
        ],
        missedAsk: { who: "Dana Okafor", line: { hu: "a brand hívásban mondtuk: keddig cseréld az összes sablont.", en: "brand call note: all template footers due Tuesday." }, debt: 6 }
      },
      {
        id: "wellness_townhall",
        title: { hu: "Jólléti Fórum", en: "Wellbeing Townhall" },
        key: 2,
        cast: ["Mara Lind", "Ruth Adeyemi", "Hendrik Vos", "Teo Marchetti"],
        slides: [
          { who: "Mara Lind", diagram: "chart_up", title: { hu: "EGYENSÚLY", en: "BALANCE" }, bullets: { hu: ["• esti csönd", "• 17:59-ig válasz"], en: ["• quiet evenings", "• reply by 17:59"] }, caption: { hu: "mindannyiunknak jár a pihenés. főleg hétvégén egyszer.", en: "everyone deserves rest. maybe once on Sunday." } },
          { who: "Ruth Adeyemi", diagram: "pyramid", title: { hu: "KERETEK", en: "BENEFITS" }, bullets: { hu: ["• gyümölcs: kedd", "• alma: 1 db/fő"], en: ["• fruit: Tuesday", "• 1 apple each"] }, caption: { hu: "a csütörtöki jóga sajnos átmenetileg szünetel.", en: "Thursday stretch paused for Q3 savings." } },
          { who: "Hendrik Vos", diagram: "org_maze", title: { hu: "KAPACITÁS", en: "BANDWIDTH" }, bullets: { hu: ["• írj bátran!", "• esti audit: te"], en: ["• speak up anytime", "• night audit: you"] }, caption: { hu: "közben ha még marad öt perced, ránézel ma este a listára?", en: "also quick thing: check the audit list tonight?" } },
          { who: "Teo Marchetti", diagram: "arrows_circle", title: { hu: "TIPP", en: "TIP" }, bullets: { hu: ["• igyál vizet", "• hunyd le a szemed"], en: ["• drink water", "• blink twice"] }, caption: { hu: "köszönjük a nyitottságot! szép napot!", en: "thanks for being open! great session!" } }
        ],
        missedAsk: { who: "Hendrik Vos", line: { hu: "ahogy a jólléti híváson kértem: ma este nézd át az auditot.", en: "quick follow-up from townhall: audit list tonight." }, debt: 5 }
      },
      {
        id: "q4_roadmap",
        title: { hu: "Q4 Útvonalterv", en: "Q4 Roadmap" },
        key: 1,
        cast: ["Hendrik Vos", "Lotte Smit", "Jonas Beck", "Dana Okafor"],
        slides: [
          { who: "Hendrik Vos", diagram: "pyramid", title: { hu: "NAGY KÉP", en: "BIG PICTURE" }, bullets: { hu: ["• 3 pillér", "• 0 új ember"], en: ["• 3 pillars", "• 0 new hires"] }, caption: { hu: "kevesebből csinálunk többet. ez az igazi kreativitás.", en: "doing more with less. pure craft." } },
          { who: "Lotte Smit", diagram: "chart_up", title: { hu: "ELŐREJELZÉS", en: "FORECAST" }, bullets: { hu: ["• +40% cél", "• új tábla: te"], en: ["• +40% target", "• forecast: you"] }, caption: { hu: "csak gyorsan összerakod szerdára a forgatókönyveket?", en: "can you pull the Q4 scenarios by Wednesday?" } },
          { who: "Jonas Beck", diagram: "org_maze", title: { hu: "FÜGGŐSÉGEK", en: "DEPENDENCIES" }, bullets: { hu: ["• minden mindennel", "• senki sem tudja"], en: ["• all linked", "• nobody knows"] }, caption: { hu: "kicsit sűrű a naptár, majd menet közben finomítjuk.", en: "tight calendar, we'll iterate live." } },
          { who: "Dana Okafor", diagram: "arrows_circle", title: { hu: "ZÁRÁS", en: "WRAP UP" }, bullets: { hu: ["• vázlat jön", "• ne felejtsük"], en: ["• draft incoming", "• stay aligned"] }, caption: { hu: "kösz mindenkinek. megyek a következő hívásra.", en: "thanks all. jumping to the next call." } }
        ],
        missedAsk: { who: "Lotte Smit", line: { hu: "a Q4 hívásban megbeszéltük: szerdáig várom a táblát.", en: "per Q4 roadmap call: scenarios due Wednesday." }, debt: 6 }
      },
      {
        id: "vendor_pitch",
        title: { hu: "Beszállítói Demo", en: "Vendor Demo" },
        key: 3,
        cast: ["Ruth Adeyemi", "Felix Brandt", "Teo Marchetti", "Jonas Beck"],
        slides: [
          { who: "Felix Brandt", diagram: "chart_up", title: { hu: "AI VARÁZSLAT", en: "AI MAGIC" }, bullets: { hu: ["• mindent automatizál", "• 1 kattintás"], en: ["• automates all", "• 1 magic click"] }, caption: { hu: "elvileg egy gomb megoldja az összes jelentésünket.", en: "supposedly one button writes every report." } },
          { who: "Teo Marchetti", diagram: "org_maze", title: { hu: "VALÓSÁG", en: "REALITY" }, bullets: { hu: ["• nem indul a demo", "• töltsük újra"], en: ["• demo froze", "• refreshing page"] }, caption: { hu: "a böngészőben csak egy szürke pörgettyű látszik.", en: "all I see is a grey spinner." } },
          { who: "Jonas Beck", diagram: "arrows_circle", title: { hu: "ÁR-ÉRTÉK", en: "PRICING" }, bullets: { hu: ["• €990 / hó", "• megéri? talán"], en: ["• €990 / month", "• maybe worth it"] }, caption: { hu: "elég sok, de nagyon szép a sötét módjuk.", en: "steep, though the dark mode is crisp." } },
          { who: "Ruth Adeyemi", diagram: "pyramid", title: { hu: "ÖSSZEHASONLÍTÁS", en: "EVALUATION" }, bullets: { hu: ["• 5 oldalas doksi", "• készítő: te"], en: ["• 5-page matrix", "• owner: you"] }, caption: { hu: "írj légyszi egy rövid összevetést péntekig, jó?", en: "write a quick vendor comparison by Friday, ok?" } }
        ],
        missedAsk: { who: "Ruth Adeyemi", line: { hu: "a vendor demón mondtuk: péntekre kell az összevetés.", en: "vendor demo recap: comparison matrix due Friday." }, debt: 5 }
      },
      {
        id: "townhall_ai",
        title: { hu: "AI Stratégia", en: "AI Strategy Sync" },
        key: 2,
        cast: ["Felix Brandt", "Hendrik Vos", "Lotte Smit", "Teo Marchetti"],
        slides: [
          { who: "Felix Brandt", diagram: "chart_up", title: { hu: "JÖVŐKÉP 2027", en: "VISION 2027" }, bullets: { hu: ["• 10x sebesség", "• 0 új kérdés"], en: ["• 10x velocity", "• 0 real specs"] }, caption: { hu: "a versenytársaink már mindent robottal írnak. mi is fogunk.", en: "everyone else automated their excuses. our turn." } },
          { who: "Hendrik Vos", diagram: "pyramid", title: { hu: "PILOT CSAPAT", en: "PILOT GROUP" }, bullets: { hu: ["• önkéntes: te", "• határidő: ma"], en: ["• volunteer: you", "• draft: today"] }, caption: { hu: "te vagy a legrugalmasabb, csinálsz egy prompt-kalauzt?", en: "you are agile, mind drafting the prompt guide?" } },
          { who: "Lotte Smit", diagram: "arrows_circle", title: { hu: "MÉRÉSEK", en: "METRICS" }, bullets: { hu: ["• mennyi időt spórol", "• hány hiba jött"], en: ["• hours saved", "• new bugs added"] }, caption: { hu: "a spórolt időt arra használjuk, hogy még több diát írjunk.", en: "time saved goes straight into writing more decks." } },
          { who: "Teo Marchetti", diagram: "org_maze", title: { hu: "SZERVER", en: "INFRA" }, bullets: { hu: ["• még mindig búg", "• ne frissítsd"], en: ["• still humming", "• do not touch"] }, caption: { hu: "ha leáll, majd megírjuk chatben, hogy 'kreatív szünet'.", en: "if it crashes we call it an async pause." } }
        ],
        missedAsk: { who: "Hendrik Vos", line: { hu: "ahogy az AI híváson volt: ma estig dobd át a Kalauzt.", en: "from the AI sync: prompt guide draft tonight." }, debt: 6 }
      },
      {
        id: "q_retro_culture",
        title: { hu: "Kultúra & Értékek", en: "Culture Check-In" },
        key: 1,
        cast: ["Mara Lind", "Dana Okafor", "Jonas Beck", "Ruth Adeyemi"],
        slides: [
          { who: "Mara Lind", diagram: "arrows_circle", title: { hu: "KÖZÖS ÉRTÉKEK", en: "SHARED VALUES" }, bullets: { hu: ["• bizalom: magas", "• őszinteség: 6%"], en: ["• trust: high", "• candor: maybe"] }, caption: { hu: "mindenkit arra kérek, hogy legyen bátran sebezhető. röviden.", en: "please be boldly authentic in under two minutes." } },
          { who: "Dana Okafor", diagram: "pyramid", title: { hu: "ÚJ KÁVÉKULTÚRA", en: "COFFEE POLICY" }, bullets: { hu: ["• zabtej: kedd", "• bögre: saját"], en: ["• oat: Tuesday", "• mug: bring own"] }, caption: { hu: "a szép kerámiabögréket sajnos a múltkor elvitték.", en: "someone walked off with the good mugs again." } },
          { who: "Jonas Beck", diagram: "chart_up", title: { hu: "CSAPATNAPI TERV", en: "OFFSITE DRAFT" }, bullets: { hu: ["• falmászás?", "• szabadulószoba?"], en: ["• climbing wall?", "• escape room?"] }, caption: { hu: "legyen olyan hely, ahol nem kell beszélni a munkáról. szóval pénteken.", en: "somewhere non-work, ideally on a Saturday." } },
          { who: "Ruth Adeyemi", diagram: "org_maze", title: { hu: "KÖLTSÉGEK", en: "BUDGET" }, bullets: { hu: ["• fejenként 12 EUR", "• számlát: te"], en: ["• EUR 12 cap", "• receipts: you"] }, caption: { hu: "te szeded össze a negyedéves blokkokat, ugye?", en: "you are collecting the team receipts, right?" } }
        ],
        missedAsk: { who: "Ruth Adeyemi", line: { hu: "a kultúra híváson mondtuk: péntekig gyűjtsd a blokkokat.", en: "per culture call: team receipts due Friday." }, debt: 5 }
      }
    ],

    meetingCueLines: [
      { hu: "várj... most {who} mondta ki a nevem?", en: "wait... did {who} just say my name?" },
      { hu: "hoppá — mintha az én nevem hangzott volna el.", en: "oh — pretty sure that was my name." },
      { hu: "\"és akkor...\" — ez rám vonatkozott?", en: "'and so...' — was that aimed at me?" },
      { hu: "{who} most pont felém nézett a kamerában?", en: "did {who} just look at my tile?" },
      { hu: "megakadt a mondat. várnak rám?", en: "silence on the call. waiting for me?" },
      { hu: "te jó ég, be van kapcsolva a mikrofonom?", en: "wait — is my mic unmuted?" },
      { hu: "{who}: \"szerintem ez jó lesz neki.\" nekem?", en: "{who}: 'great fit for them.' wait, me?" },
      { hu: "egy 'péntekig' elhangzott. és a nevem utána.", en: "heard 'Friday' right before my name." },
      { hu: "valaki megköszörülte a torkát. visszajöttem?", en: "someone cleared their throat. my turn?" },
      { hu: "elment a fonal. miről volt szó az előbb?", en: "lost the thread. what did we agree to?" },
      { hu: "{who} pont most osztott meg egy üres táblát.", en: "{who} just shared a blank sheet." },
      { hu: "hallom a nevem a visszhangból. ébren vagyok!", en: "heard my name echo. totally awake!" },
      { hu: "valaki beírta a chatbe: 'te jössz'. én?", en: "someone typed 'your turn' in chat. me?" },
      { hu: "egy 'gyors önkéntes' hangzott el. bújjak el?", en: "heard 'quick volunteer'. hiding behind plant." }
    ],

    meetingGlimmers: [
      { hu: "mosolygott a poénomon a kis ablakban. elmentettem.", en: "they smiled at my joke in the tiny tile. saved it." },
      { hu: "bólintott, amikor hozzászóltam. egész nap erre gondolok.", en: "they nodded when I spoke. living off that all afternoon." },
      { hu: "egy pillanatra kinézett a kamerából, és mintha rám figyelt volna.", en: "they paused typing while I talked. felt like a scene." },
      { hu: "pont ugyanazt a színt vette fel ma, mint én múlt héten.", en: "wore the exact same colour I wore last week." },
      { hu: "pont egyszerre ittunk bele a bögrénkbe. nyilván szinkron.", en: "took a sip from their mug at the exact same second." },
      { hu: "a chatben a nevem mellé tettek egy plusz szóköz nélküli mosolyt.", en: "dropped a quick smile right under my bullet in chat." },
      { hu: "mindenki más közben e-mailt írt, csak ő nézte a képernyőt.", en: "everyone else kept typing; only they watched the screen." },
      { hu: "halkan felnevetett, mikor kinyomtam a mikrofont.", en: "quiet laugh right after I cracked one line and muted." },
      { hu: "visszaadta a szót: 'hallgassuk meg mit gondolsz'. még visszhangzik.", en: "tossed the mic: 'let's hear what you think'. still echoing." },
      { hu: "három másodperccel tovább maradt a hívásban a többieknél.", en: "hung on the call three seconds after everyone dropped." },
      { hu: "egy csomóan elköszöntek, de ő külön mondta a nevemet.", en: "everyone said 'bye all' except them. used my name." },
      { hu: "igazított a haján, amikor megjelent a képernyőmegosztásom.", en: "fixed their hair right as my slide popped up. surely nothing." },
      { hu: "pont akkor nézett bele a kamerába, mikor a diámra kattintottam.", en: "locked eyes with the webcam right on my slide transition." },
      { hu: "ő volt az egyetlen, aki lájkolta a száraz viccem a chatben.", en: "only person who reacted to my dry joke in the chat." },
      { hu: "kijavította a többieket: 'hagyd, hadd fejezze be'. elolvadtam.", en: "cut in softly: 'let them finish.' fully ruined." },
      { hu: "egy másodperccel a kilépés előtt még visszaintegetett.", en: "gave one extra wave a beat before clicking leave." }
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
            outcome: { hu: "„köszi” — és négy másodpercig nézzük a gőzt. elég szép csend.", en: "'thanks' — and for four seconds we watch the steam. quiet feels huge." },
            mood: 6, heat: 1
          },
          {
            label: { hu: "viccelek a meetinggel", en: "make a dry joke about the slide" },
            outcome: { hu: "nevet. olyan nevetés, amiből én még két hétig élek. a kávé kifut.", en: "they laugh. the kind I live off for two weeks. the coffee overflows." },
            mood: 8, heat: 2
          },
          {
            label: { hu: "csendben kiveszem a fülest és csak őt hallgatom", en: "pull out the earbud and actually stay" },
            outcome: { hu: "két percig senki nem mondja, hogy 'synergy'. aztán bejön Ruth a tejért.", en: "two whole minutes with zero corporate jargon. then Ruth walks in for milk." },
            mood: 5, heat: 1
          }
        ]
      },
      {
        id: "awning",
        minHeat: 1,
        title: { hu: "2. zápor a bejáratnál", en: "2. sudden rain under the awning" },
        setup: {
          hu: "17:45. leszakad az ég az irodaház előtt. egyikőtöknél sincs ernyő. túl keskeny a tető.",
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
          },
          {
            label: { hu: "nézzük a pocsolyákat és hallgatunk", en: "watch the gutters flood in silence" },
            outcome: { hu: "nem kell semmit mondani. közben a Slack 14-szer rezeg a zsebemben.", en: "nothing needs saying. Slack vibrates fourteen times in my coat anyway." },
            mood: 6, heat: 0
          }
        ]
      },
      {
        id: "tram",
        minHeat: 2,
        title: { hu: "3. éjszakai villamos", en: "3. night tram #4" },
        setup: {
          hu: "kettős ülés hátul. sárga neon, párás ablak. egy fülhallgatót kettéosztunk. elsuhan a körút.",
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
          },
          {
            label: { hu: "lerajzolom a párás üvegre a főnök diagramját", en: "sketch the Q3 chart in condensation" },
            outcome: { hu: "egy mosoly. egy kicsi, valódi nevetés. aztán kiszáll a Moszkvánál.", en: "one tiny real laugh. then they hop off three stops before mine." },
            mood: 7, heat: 1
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
            label: { hu: "kérek még egy kört", en: "order one more round" },
            outcome: { hu: "túl jó este. a csengő közben a fülhallgatómban pörög.", en: "too good an evening. meanwhile my boss says my name twice on the call." },
            mood: 11, heat: 3
          },
          {
            label: { hu: "fizetek és megegyezünk: holnap kinyomjuk a telefont", en: "make a pact to mute Slack tomorrow" },
            outcome: { hu: "a legszebb hazugság, amit ma hallottam. koccintunk rá.", en: "sweetest lie I've heard all week. we clink glasses to it anyway." },
            mood: 9, heat: 1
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
          },
          {
            label: { hu: "csak én eszem meg, és elnézem az ablakot", en: "remember I actually like cooking alone" },
            outcome: { hu: "furcsa gondolat egy ábránd közepén. kicsit hűvös, de nyugodt.", en: "weird thought inside a daydream. slightly cool, oddly calm." },
            mood: 6, heat: -1
          }
        ]
      },
      {
        id: "balcony",
        minHeat: 5,
        title: { hu: "6. lisszaboni erkély", en: "6. the Lisbon balcony" },
        setup: {
          hu: "két kávé a vaskorláton. narancssárga naplemente a tenger felett. itt nincs Synergo.",
          en: "two coffees on the iron rail. orange sunset over the bay. nobody here has ever said 'synergy'."
        },
        choices: [
          {
            label: { hu: "megnézem a telefont", en: "glimpse at my phone" },
            outcome: { hu: "nem, ezt a jelenetet elrontja a Slack hangja. lefelé fordítom.", en: "no. the ping ruins the sea. I drop it face down." },
            mood: 10, heat: 2
          },
          {
            label: { hu: "csak itt maradok", en: "just stay right there" },
            outcome: { hu: "maradtam két egész percig egy olyan városban, ahol nem is vagyok.", en: "I stayed two whole minutes in a city I've never visited." },
            mood: 13, heat: 3
          },
          {
            label: { hu: "megkérdezem, miért csak egy repjegyre gondolok", en: "ask myself who booked the second mug" },
            outcome: { hu: "a korláton két csésze van. az egyiknek már kihűlt a pereme.", en: "two mugs on the iron rail. one rim already went cold." },
            mood: 5, heat: -1
          }
        ]
      },
      {
        id: "toast",
        minHeat: 6,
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
          },
          {
            label: { hu: "megiszom a pezsgőt és kisétálok az udvarra", en: "slip out to the quiet courtyard" },
            outcome: { hu: "kint jobb a zene. bent még mindig mindenki ugyanazon nevet.", en: "better air outside. inside everyone's still laughing at the same slide." },
            mood: 7, heat: 0
          }
        ]
      },
      {
        id: "flat",
        minHeat: 7,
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
            outcome: { hu: "még mindig a szürke monitor előtt ülök. a lámpa még mindig dobozban van.", en: "still at the grey monitor. the lamp is still inside its box." },
            mood: 4, heat: -1
          },
          {
            label: { hu: "elképzelem a saját polcom, csak egy név nélkül", en: "keep the sunlit room, drop the second name" },
            outcome: { hu: "meglepően tágas így is. befér egy növény és egy tiszta asztal.", en: "surprisingly roomy without anyone watching. fits one plant and a clean desk." },
            mood: 9, heat: -1
          }
        ]
      },
      {
        id: "rooftop",
        minHeat: 1,
        title: { hu: "9. tetőterasz naplemente után", en: "9. rooftop after dusk" },
        setup: {
          hu: "a betonpárkány még langyos. két üveg hideg üdítő, lent villognak az irodaablakok. egyikőtök se néz le.",
          en: "concrete parapet still warm. two cold bottles, office windows blinking below. neither of us looks down."
        },
        choices: [
          {
            label: { hu: "odatolom mellé a másik üveget", en: "slide the other bottle closer" },
            outcome: { hu: "csörren az üveg. apró hang, de órákig visszhangzik.", en: "glass clinks softly. tiny sound, rings in my head all evening." },
            mood: 9, heat: 2
          },
          {
            label: { hu: "megszámoljuk, hány neon ég még", en: "count how many desks are still lit" },
            outcome: { hu: "hét emelettel lejjebb valaki még mindig Excel-t színez. kicsit sajnálom.", en: "seven floors down someone is still shading cells. glad it isn't me — for five seconds." },
            mood: 7, heat: 1
          },
          {
            label: { hu: "elmegyek előbb, mielőtt lehűl a szél", en: "head down before the wind turns" },
            outcome: { hu: "egész felnőtt döntés volt. kár, hogy csak képzeltem.", en: "suspiciously healthy exit. shame it happened inside a spreadsheet tab." },
            mood: 5, heat: -1
          }
        ]
      },
      {
        id: "bookstore",
        minHeat: 2,
        title: { hu: "10. szűk antikvárium, esőben", en: "10. narrow bookshop in the rain" },
        setup: {
          hu: "párás ablak, mennyezetig érő polcok, egy meleg villanykörte. ugyanannál a sorozatnál állunk meg.",
          en: "fogged glass, ceiling-high shelves, one warm bulb. both of us stop in front of the exact same spine."
        },
        choices: [
          {
            label: { hu: "megemlítem a kedvenc fejezetem", en: "mention my favourite chapter" },
            outcome: { hu: "„komolyan? nekem is.” — és máris megvettem három könyvet, amit sose olvasok ki.", en: "'wait, same.' — instantly buying three hardcovers I'll leave unopened." },
            mood: 10, heat: 3
          },
          {
            label: { hu: "hagynám, hogy ő vegye le előbb", en: "step back and let them grab it" },
            outcome: { hu: "elmosolyodik, de a kezemben marad a csend. szép, kesernyés kép.", en: "they smile, take the book, leave me the quiet aisle. neat." },
            mood: 6, heat: 1
          },
          {
            label: { hu: "leveszek egy teljesen mást magamnak", en: "pick a weird paperback just for me" },
            outcome: { hu: "valami szürreális képregény. senkinek nem kell róla beszámolni.", en: "some odd sci-fi paperback. zero audience required." },
            mood: 8, heat: 0
          }
        ]
      },
      {
        id: "airport",
        minHeat: 4,
        title: { hu: "11. indulási terminál, 05:20", en: "11. departure gate, 05:20" },
        setup: {
          hu: "kattog a járat-tábla. kint kék kifutófények. két bőrönd áll a pad mellett, és nincs határidő.",
          en: "split-flap board clicks overhead. blue runway lights outside. two carry-ons beside the bench, zero deadlines."
        },
        choices: [
          {
            label: { hu: "fogok két papírpoharas kávét", en: "grab two airport coffees" },
            outcome: { hu: "túlárazott, keserű, tökéletes. csak ne kérdezd, hova repülünk.", en: "overpriced, burnt, immaculate. just don't ask which city is on the ticket." },
            mood: 11, heat: 3
          },
          {
            label: { hu: "kitörlöm fejben a céges naptárt", en: "mentally clear the whole calendar" },
            outcome: { hu: "tizenhat üres négyzet. még a hívás is halkabb lesz tőle.", en: "sixteen empty squares. even the live stand-up fades out." },
            mood: 9, heat: 1
          },
          {
            label: { hu: "csak nézem a kifutót egyedül", en: "watch the runway lights alone" },
            outcome: { hu: "szép az is, ha csak én vagyok a táskával. egyszer tényleg.", en: "turns out one suitcase looks clean enough too. someday." },
            mood: 7, heat: -1
          }
        ]
      },
      {
        id: "elevator",
        minHeat: 3,
        title: { hu: "12. elakadt lift a hatodikon", en: "12. stalled lift on floor 6" },
        setup: {
          hu: "kattanás, aztán piros vészfény. a '6' világít. mindkettőnk telefonján nincs térerő.",
          en: "metallic clunk, then dim red strip light. '6' glows on the panel. zero bars on either phone."
        },
        choices: [
          {
            label: { hu: "megnyomom a csengőt és viccelek a helyzettel", en: "hit the bell and crack a deadpan joke" },
            outcome: { hu: "„na végre egy meeting agenda nélkül” — mondja. élek.", en: "'finally a meeting with no deck' — they grin. I evaporate." },
            mood: 10, heat: 3
          },
          {
            label: { hu: "nekidőlök a falnak és lelassulok", en: "lean back and enjoy the zero bars" },
            outcome: { hu: "furcsán biztonságos, amikor senki nem tud elérni.", en: "strangely peaceful when nobody on earth can ping you." },
            mood: 8, heat: 1
          },
          {
            label: { hu: "figyelem a csöndet, míg elindul újra", en: "wait quietly till the motor hums" },
            outcome: { hu: "öt másodperc múlva nyílik az ajtó. mindenki visszaveszi a maszkját.", en: "doors slide open in five seconds. everyone puts their office face back on." },
            mood: 5, heat: 0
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
        { hu: "nem mintha számítana. de {first} miatt vettem.", en: "not that it matters. bought it for {first}'s eyes." },
        { hu: "képzeld el, hogy {first} rákérdez a konyhában.", en: "picturing {first} mentioning it by the kettle." },
        { hu: "pont passzolna {first} egyik régi kommentjéhez.", en: "matches something {first} liked two months ago." },
        { hu: "majd úgy teszek, mintha véletlenül lenne nálam {first} előtt.", en: "I'll act casual if {first} glances over." },
        { hu: "csak akkor használom először, amikor {first} is bent van.", en: "saving the first wear for a day {first} is in." },
        { hu: "ha elég jól néz ki az asztalon, {first} megáll két szóra.", en: "maybe {first} slows down walking past." },
        { hu: "egy csendes befektetés egy olyan mondatba, amit {first} tán kimond.", en: "small deposit on a sentence {first} might never say." },
        { hu: "amúgy is kellett volna. (jó, főleg {first} miatt.)", en: "I needed one anyway. (mostly for {first}.)" },
        { hu: "szép dobozban jött. majdnem olyan jó, mint ha {first} írt volna.", en: "came in a crisp box. almost as warm as a ping from {first}." }
      ],
      reveals: {
        nothing: [
          { hu: "senki nem szólt semmit {prop} kapcsán. én szóltam. magamban.", en: "nobody said anything about {prop}. I said something. to myself." },
          { hu: "{prop}. bent voltam egész nap. semmi.", en: "{prop}. wore it all day. nothing." },
          { hu: "elmentem {first} mellett. {prop} rajtam volt. nem nézett oda.", en: "walked past {first}. {prop} right there. didn't glance." },
          { hu: "kíváncsi voltam, feltűnik-e {prop}. nem tűnt fel.", en: "wondered if {prop} would register. nope." },
          { hu: "{prop} egész délelőtt a lámpa alatt ült. még én is untam.", en: "{prop} sat right under the lamp all morning. nothing." },
          { hu: "{first} a szemembe nézett, megkérdezte megvan-e a tábla. {prop} láthatatlan volt.", en: "{first} looked right at me and asked for the deck. {prop} was invisible." },
          { hu: "kétszer is elsétáltam a konyhába {prop} miatt. egyetlen reakció sem.", en: "walked past the kitchen twice with {prop}. zero flicker." },
          { hu: "a futár mondta, hogy szép doboz. {first} nem szólt.", en: "the courier liked the box. {first} didn't blink." },
          { hu: "17:58. lassan elpakolom. {prop} hiába készült egész héten.", en: "17:58. packing up. {prop} rehearsed all week for nothing." },
          { hu: "lehet, hogy csak a monitor fényében tűnt jónak. {first} észre sem vette.", en: "maybe it only glowed on screen. {first} missed it completely." },
          { hu: "megint én voltam az egyetlen közönség. {prop} jól bírta.", en: "audience of one again. {prop} took it politely." },
          { hu: "semmi. a post-it is több figyelmet kapott.", en: "nothing. even the sticky note got more eye contact." },
          { hu: "{prop} végig ott ült a fényben. még a nyomtató is érdekesebb volt.", en: "{prop} sat right in the beam. printer jam won the room." },
          { hu: "kétszer megköszörültem a torkom {prop} közelében. {first} csak a laptopját nézte.", en: "cleared my throat near {prop} twice. {first} never looked up." },
          { hu: "talán {first} szemüvege párás volt. igen, biztos az.", en: "maybe {first}'s glasses were fogged. definitely that." },
          { hu: "hazavittem {prop}-t ugyanúgy, ahogy hoztam. csendben.", en: "carried {prop} back home exactly as quiet as morning." }
        ],
        crumb: [
          { hu: "{first} azt mondta a liftben: „szép {prop}!” tizenegyszer visszajátszottam.", en: "{first} said 'nice' about {prop} in the lift. replayed it eleven times." },
          { hu: "{first} ránézett {prop}-ra és bólintott. egész nap melegem van.", en: "{first} looked right at {prop} and nodded. glowing all afternoon." },
          { hu: "„új?” — kérdezte {first}. csak két szó. egy hétig elég.", en: "'new?' asked {first}. two syllables. lasts a week." },
          { hu: "{first} megkérdezte honnan van {prop}. két másodpercen belül elküldtem a linket.", en: "{first} asked where {prop} was from. link sent in two seconds flat." },
          { hu: "„jól áll ma valami” — mondta {first}. azonnal {prop}-ra gondoltam.", en: "'something looks nice today' said {first}. obviously meant {prop}." },
          { hu: "{first} odahajolt a hívásban: „az {prop} a háttérben?” igen. az.", en: "{first} squinted on the call: 'is that {prop} behind you?' yes. yes it is." },
          { hu: "a konyhában {first} rám mutatott: „jó ízlésed van”. {prop} megtérült.", en: "{first} said 'good taste' over the kettle. {prop} paid for itself." },
          { hu: "{first} megkérdezte, mehet-e még egyszer megnézni {prop}-t. szürreális.", en: "{first} actually paused beside {prop} for a second. surreal." },
          { hu: "„pont ilyet néztem múltkor!” — mondta {first}. egy percre megszűnt az iroda.", en: "'been eyeing one of those!' said {first}. the office vanished for a minute." },
          { hu: "egy rövid félmosoly {prop} felé. ennyi. megvettem a következő hetet is.", en: "half a smile in the direction of {prop}. bought me another week." },
          { hu: "„ilyen {prop}-t akartam én is.” — {first} odavetette. három hétig élek belőle.", en: "'been meaning to get {prop}' said {first}. surviving on that till May." },
          { hu: "a kamerában megállt a szeme {prop}-n. biztosan látta.", en: "their eyes flicked right to {prop} on the call. definitely clocked it." },
          { hu: "{first} rákérdezett a márkára ({prop}). mintha könyvet írnánk együtt.", en: "{first} asked what brand {prop} is. basically co-authoring a novel." },
          { hu: "két másodperc csend, aztán: „tök jó az a {prop}”. kész, ennyi.", en: "two-second pause, then: 'nice {prop}'. completely undone." }
        ],
        blow: [
          { hu: "{first} megdicsérte Sabine-nál ugyanezt ({prop}). pont ugyanazt.", en: "{first} complimented Sabine's version of {prop}. exact same one." },
          { hu: "{first} nevetve kérdezte, ki hord még ilyet. {prop} éppen rajtam volt.", en: "{first} joked about who even buys {prop} anymore. right in front of me." },
          { hu: "kiderült, hogy {first} allergiás pont arra, ami {prop}-ban van.", en: "turns out {first} hates the exact thing {prop} is made of." },
          { hu: "{first} azt mondta, hogy {prop} 'nagyon 2021-es vibe'. eltettem a fiókba.", en: "{first} called {prop} 'very 2021'. slid it straight under the desk." },
          { hu: "mindenki nevetett {prop} hasonmásán a reklámban. én halkan bólogattam.", en: "everyone laughed at an ad for {prop}. I nodded quietly." },
          { hu: "{first} félreértette: „jaj, azt hittem a cég osztotta”.", en: "{first} squinted: 'oh, thought that was free swag from HR'." },
          { hu: "Sabine is pont ma hozott egyet. {first} kettőjük közül az övét vette észre.", en: "Sabine brought one today too. {first} only noticed hers." },
          { hu: "{first} ránézett {prop}-ra és annyit mondott: „érdekes választás”. hideg lett.", en: "{first} looked at {prop} and said 'bold choice'. room went cold." },
          { hu: "{first} azt mondta, {prop} olyan, mint egy 'podcast-reklám'. sajnos igaza van.", en: "{first} said {prop} looks like a podcast ad. painfully accurate." },
          { hu: "a recepciósnál két ugyanolyan {prop} várt visszaküldésre. leült a kedvem.", en: "two identical {prop} sitting at reception waiting for return labels." },
          { hu: "{first} átlépett {prop} fölött, és egy kávésbögrét dicsért meg helyette.", en: "{first} stepped past {prop} and complimented a free tote bag instead." },
          { hu: "„jaj, az enyémet pont tegnap dobtam ki” — {first}, {prop}-ra mutatva.", en: "'funny, I donated mine yesterday' — {first}, pointing at {prop}." }
        ]
      },
      keepsakes: [
        { item: "coffee_lid", name: { hu: "{first} kávéfedője", en: "{first}'s coffee lid" } },
        { item: "postit", name: { hu: "a 'thx' post-it", en: "the 'thx' post-it" } },
        { item: "bottle", name: { hu: "üres tollkupak", en: "a spare pen cap" } },
        { item: "mail", name: { hu: "összegyűrt szalvéta", en: "a folded napkin" } },
        { item: "bag", name: { hu: "{first} pékséges zacskója", en: "{first}'s bakery bag" } },
        { item: "book", name: { hu: "kölcsönadott könyvjelző", en: "a bent bookmark" } },
        { item: "scarf", name: { hu: "elszakadt nyakpánt", en: "a spare lanyard" } },
        { item: "carton", name: { hu: "a futárkartondarab", en: "a ripped box corner" } },
        { item: "labelmaker", name: { hu: "egy 'OK' feliratú matrica", en: "a crooked 'OK' sticker" } },
        { item: "lamp", name: { hu: "kiégett izzó a konyhából", en: "the lobby tea tin" } }
      ],
      backstage: {
        waiting: {
          memory: [
            { hu: "{prop} ment a dobozba. majd máskor fellép.", en: "{prop} into the box. the show can wait." },
            { hu: "{prop} elrakva 'különleges napokra'. mintha lenne olyan.", en: "{prop} filed under 'special occasions'. sure." },
            { hu: "{prop} lekerült a fényből. kicsit fellélegzett az asztal.", en: "{prop} out of the lamp. desk breathes a bit." }
          ],
          door: [
            { hu: "{prop} elment mielőtt látta volna {first}. mindig is ez volt a sorsa.", en: "{prop}, gone before it went on. {first} will never know." },
            { hu: "{prop} kikerült a lakásból. furán könnyű lett a kezem.", en: "{prop} out the door. hands feel oddly light." },
            { hu: "{prop} — bontatlanul elment. talán ez a legtisztább.", en: "{prop} — left unopened. cleanest ending." }
          ],
          resell: [
            { hu: "{prop} kikerült Secondly-re. másnak hátha jó lesz.", en: "{prop} on Secondly. a stranger can wear it." },
            { hu: "{prop} feltöltve: 'szép állapotban'. (sosem használtam.)", en: "{prop} listed: 'like new.' (never touched.)" },
            { hu: "{prop} — hirdetés feladva. 200 Ft-os kedvezményt nem ígértem.", en: "{prop} — posted. no lowballs today." }
          ],
          stay: [
            { hu: "{prop}: marad. hátha holnap.", en: "{prop}: staying. any day now." },
            { hu: "{prop}: még egy hét. aztán tényleg.", en: "{prop}: one more week. seriously." },
            { hu: "{prop}: visszatettem. még nem tudom mit érzek.", en: "{prop}: stays on the chair. still deciding." }
          ]
        },
        gone: {
          memory: [
            { hu: "{prop} az emlékdobozba. {for} sose tudta, hogy létezett.", en: "{prop} into the box, for {for}, who never knew it existed." },
            { hu: "{prop} becsukva a sötétbe. már nem kérdez semmit.", en: "{prop} shut inside the cardboard. asks nothing now." },
            { hu: "{prop} eltéve. {for} már biztos más kávézóból ír.", en: "{prop} boxed up. {for} is already on another coffee." }
          ],
          door: [
            { hu: "{prop} az ajtón ki. végre fellélegzik a szoba.", en: "{prop}, out the door. the room breathes." },
            { hu: "{prop} elment. mintha valaki kinyitott volna egy ablakot.", en: "{prop} gone. feels like cracking a window." },
            { hu: "doboz lezárva, {prop} kint. {for} nem is hiányzott ma.", en: "box taped, {prop} out. didn't miss {for} once today." }
          ],
          resell: [
            { hu: "{prop} Secondly-re. „alig használt”. igaz.", en: "{prop} on Secondly. 'barely worn.' true." },
            { hu: "{prop} eladó. a leírásba nem írtam bele {for} nevét.", en: "{prop} listed. left {for}'s name out of the bio." },
            { hu: "{prop} kint van. vigye valaki, akinek nincs róla története.", en: "{prop} posted. let a stranger own it cleanly." }
          ],
          stay: [
            { hu: "{prop}: marad. még nem állok készen.", en: "{prop}: staying. not ready." },
            { hu: "{prop}: visszatettem. fáj, pedig csak egy tárgy.", en: "{prop}: put back. weird how cardboard hurts." },
            { hu: "{prop}: majd holnap. ma már elég volt.", en: "{prop}: tomorrow. tonight is full." }
          ]
        },
        shown: {
          memory: [
            { hu: "{prop} a dobozba. üres nézőtér előtt ment le.", en: "{prop} into the box. played to an empty room." },
            { hu: "{prop} eltéve. csendes kis darab volt.", en: "{prop} tucked away. a quiet little run." },
            { hu: "{prop} bekerült a többi közé. nem haragszom rá.", en: "{prop} joins the others. no hard feelings." }
          ],
          door: [
            { hu: "{prop} kiment. megtette amit tudott. én is.", en: "{prop}, out the door. did its best. so did I." },
            { hu: "{prop} elment. nagyobb lett a padló egy tenyérnyivel.", en: "{prop} out. gained a hand-span of floor." },
            { hu: "{prop} leadva az adománypontban. szebb életet neki.", en: "{prop} donated. hoping someone wears it gladly." }
          ],
          resell: [
            { hu: "{prop} Secondly-re. „egyszer viselve”. senkinek.", en: "{prop} on Secondly. 'worn once.' to nobody." },
            { hu: "{prop} fent van. hátha visszajön egy ebéd ára.", en: "{prop} listed. maybe buys one lunch back." },
            { hu: "{prop} — lefotóztam a szék mellett. kész.", en: "{prop} — snapped a quick photo. posted." }
          ],
          stay: [
            { hu: "{prop}: marad. hátha második kör.", en: "{prop}: staying. maybe a rerun." },
            { hu: "{prop}: ma még nem. nem sürgős.", en: "{prop}: not tonight. no rush." },
            { hu: "{prop}: áttettem a másik kupac tetejére. úgy tűnik rendezett.", en: "{prop}: moved to the other pile. looks tidy." }
          ]
        },
        crumb: {
          memory: [
            { hu: "{prop} a dobozba. egyszer kapott egy mondatot. karrier.", en: "{prop} into the box. got one line once. a career." },
            { hu: "{prop} megkapta a díszhelyet a doboz alján.", en: "{prop} gets the velvet corner of the carton." },
            { hu: "{prop} — eltéve a jó keddi emlékkel együtt.", en: "{prop} — saved beside one good Tuesday." }
          ],
          door: [
            { hu: "{prop} elment. elvégezte a dolgát. egyszer.", en: "{prop}, out the door. did its job. once." },
            { hu: "{prop} kint. én meg itt vagyok mégis.", en: "{prop} gone. turns out I'm still here." },
            { hu: "{prop} — szép volt az a két másodperc. elég.", en: "{prop} — nice two seconds. enough." }
          ],
          resell: [
            { hu: "{prop} Secondly-re. szerencsés. nem írom bele a hirdetésbe.", en: "{prop} on Secondly. lucky. left that out of the listing." },
            { hu: "{prop} eladó. 'jó hangulatú darab'.", en: "{prop} listed. 'good vibes included.'" },
            { hu: "{prop} fent van. már nem kell őriznem.", en: "{prop} posted. don't have to guard it anymore." }
          ],
          stay: [
            { hu: "{prop}: marad. a szerencsedarabom.", en: "{prop}: staying. my lucky one." },
            { hu: "{prop}: nem adom el. még jó lehet egyszer.", en: "{prop}: keeping it. just in case." },
            { hu: "{prop}: marad a szék támláján.", en: "{prop}: staying on the chair back." }
          ]
        },
        keepsake: {
          memory: [
            { hu: "{prop} az emlékdobozba. oda készült.", en: "{prop} into the memory box, where it was always going." },
            { hu: "{prop} elrejtve a jegyzetek mögé. csendes kis relikvia.", en: "{prop} tucked behind old notes. tiny relic." },
            { hu: "{prop}: maradt belőle egy centiméternyi kedv.", en: "{prop}: still holds a millimeter of warmth." }
          ],
          door: [
            { hu: "{prop} a kukába. szemét volt. {for} szemete volt. most már csak szemét.", en: "{prop} in the bin. rubbish. {for}'s rubbish. now just rubbish." },
            { hu: "{prop} kidobva. két másodpercig néztem a fedelét, aztán kész.", en: "{prop} binned. stared at the lid two seconds, done." },
            { hu: "{prop} elment. {for} sosem kérte vissza.", en: "{prop} gone. {for} never asked for it back." }
          ],
          resell: [
            { hu: "{prop} odaadva a többivel.", en: "{prop}, passed along with the rest." },
            { hu: "{prop} — nyilván senki nem venné meg, de kikerült.", en: "{prop} — listed anyway. funny enough." },
            { hu: "{prop} összecsomagolva. mehet.", en: "{prop} wrapped up. off it goes." }
          ],
          stay: [
            { hu: "{prop}: marad. nyilván.", en: "{prop}: staying. obviously." },
            { hu: "{prop}: ma még nem bírom kidobni.", en: "{prop}: can't bin it tonight." },
            { hu: "{prop}: visszakerült a zsebembe.", en: "{prop}: slipped back into my pocket." }
          ]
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
        { id: "oat_pack", item: "bag", name: { hu: "negyedik zabtej pakk", en: "fourth oat-milk pack" }, price: 14, inCase: false },
        { id: "mech_keys", item: "keyboard", name: { hu: "csendes mechanikus billentyűzet", en: "quiet mechanical keyboard" }, price: 68, inCase: false },
        { id: "desk_fan", item: "lamp", name: { hu: "retro krém asztali ventilátor", en: "retro cream desk fan" }, price: 29, inCase: false },
        { id: "stone_mug", item: "coffee_lid", name: { hu: "kézzel dobott kőbögre (van öt)", en: "wheel-thrown mug (I own five)" }, price: 24, inCase: true },
        { id: "analog_journal", item: "book", name: { hu: "pontozott notesz (nem fogom megírni)", en: "dot-grid notebook (won't use it)" }, price: 16, inCase: false }
      ],
      scentvault: [
        { id: "sc_linen", item: "perfume", name: { hu: "Clean Linen No. 2", en: "Clean Linen No. 2" }, price: 46, isIt: false },
        { id: "sc_cedar", item: "perfume", name: { hu: "Quiet Cedar", en: "Quiet Cedar" }, price: 52, isIt: false },
        { id: "sc_rain", item: "perfume", name: { hu: "Tram Rain 04", en: "Tram Rain 04" }, price: 49, isIt: false },
        { id: "sc_concrete", item: "perfume", name: { hu: "Concrete & Regret 07", en: "Concrete & Regret 07" }, price: 58, isIt: false },
        { id: "sc_lounge", item: "perfume", name: { hu: "Airport Lounge 06:10", en: "Airport Lounge 06:10" }, price: 64, isIt: false },
        { id: "sc_static", item: "perfume", name: { hu: "Sunday Static", en: "Sunday Static" }, price: 55, isIt: false },
        { id: "sc_vespera", item: "perfume", name: { hu: "Vespera No. 9 (mindenki ezt fújja)", en: "Vespera No. 9 (everyone wears it)" }, price: 88, isIt: true }
      ],
      cliptok: [
        { hobby: "reading", title: { hu: "100 könyv egy év alatt (így)", en: "I read 100 books this year (how)" } },
        { hobby: "reading", title: { hu: "a 3 polc, amitől okosabbnak tűnsz", en: "3 bookshelves that fix your personality" } },
        { hobby: "style", title: { hu: "5 kabát amire mindenki megfordul", en: "5 coats people actually notice" } },
        { hobby: "style", title: { hu: "kapszula gardrób 14 perc alatt", en: "capsule wardrobe in 14 minutes" } },
        { hobby: "fitness", title: { hu: "boulderezés kezdőknek 30 másodpercben", en: "bouldering starter guide in 30s" } },
        { hobby: "fitness", title: { hu: "5:00-ös reggeli séta — életváltás", en: "5am walk that changed my brain" } },
        { hobby: "music", title: { hu: "analóg loop a konyhapulton", en: "analog loop on a kitchen table" } },
        { hobby: "music", title: { hu: "esős szinti 2 percben (olcsón)", en: "rainy synth chords in 2 minutes" } },
        { hobby: "organizing", title: { hu: "címkézzük fel az életünket ASMR", en: "label-making my entire flat ASMR" } },
        { hobby: "organizing", title: { hu: "hogyan dobd ki a dobozaid (nem dobtam)", en: "decluttering my flat (I bought bins)" } },
        { hobby: "trading", title: { hu: "hajnali 5-ös grafikon rutin", en: "5am coffee + charts routine" } },
        { hobby: "trading", title: { hu: "zöld gyertyák nyugodt embereknek", en: "calm charts for quiet mornings" } },
        { hobby: "reading", title: { hu: "miért veszek 6 könyvet mielőtt egyet befejeznék", en: "buying 6 hardcovers before finishing one" } },
        { hobby: "style", title: { hu: "a tökéletes szürke kabát (hátha észreveszik)", en: "the exact trench coat everyone notices" } },
        { hobby: "fitness", title: { hu: "5 perces nyújtás ha fáj a monitor-nyakad", en: "5-min stretch for laptop neck" } },
        { hobby: "music", title: { hu: "kazettazaj és két szomorú akkord", en: "tape hiss and two rainy chords" } },
        { hobby: "organizing", title: { hu: "vettem egy címkézőt a címkézőnek", en: "bought a label maker for my label maker" } },
        { hobby: "trading", title: { hu: "hogyan ne nézd a piros csíkot ebédnél", en: "stop checking red bars at lunch" } }
      ],
      jobs: [
        { id: "j_lib", title: { hu: "Irodavezető", en: "Office Manager" }, company: "City Library", pay: "€39k", line: { hu: "csendes. nagyon csendes.", en: "quiet. very quiet." } },
        { id: "j_civic", title: { hu: "Programmenedzser", en: "Programme Manager" }, company: "Civic Data Office", pay: "€55k", line: { hu: "35 óra. 6 után nincs üzenet.", en: "35 hours. no messages after six." } },
        { id: "j_vantage", title: { hu: "Product Owner", en: "Product Owner" }, company: "Vantage Loop", pay: "€60-68k", line: { hu: "korlátlan szabadság (senki nem veszi ki)", en: "unlimited holiday (nobody takes it)" } },
        { id: "j_north", title: { hu: "Belső eszközök vezetője", en: "Internal Tools Lead" }, company: "Northlight Freight", pay: "€58-64k", line: { hu: "kis csapat. tényleg az.", en: "a small team. they mean it." } },
        { id: "j_press", title: { hu: "Gyártásszervező", en: "Production Coordinator" }, company: "Paperworks Press", pay: "€43-47k", line: { hu: "nyomdaszag. két kávé. senki nem mondja, hogy szinergia.", en: "ink smell. two coffees. nobody says synergy." } },
        { id: "j_archive", title: { hu: "Gyűjteményi rendszerező", en: "Archive Registrar" }, company: "Körút Archive", pay: "€41-46k", line: { hu: "mások dobozait rendezed. fizetésért.", en: "organising other people's boxes. for pay." } }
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
        },
        {
          q: { hu: "milyen egy jó péntek délután nálad?", en: "what does a good Friday afternoon look like?" },
          own: { hu: "hatkor lecsukom a gépet és nincs bennem bűntudat.", en: "shutting the lid at six with zero guilt." },
          pol: { hu: "minden projektet proaktívan előkészítek hétfőre!", en: "proactively prepping Monday sprints!" }
        },
        {
          q: { hu: "mi a legnagyobb gyengeséged?", en: "what's your biggest weakness?" },
          own: { hu: "túl gyorsan mondok igent, aztán éjjel bánom.", en: "saying yes in four seconds and regretting it by 8pm." },
          pol: { hu: "néha túl maximalista vagyok.", en: "I care too much about excellence." }
        },
        {
          q: { hu: "mit csinálsz, ha valaki este 8-kor rád ír?", en: "someone pings you at 8pm. what do you do?" },
          own: { hu: "ha nem ég semmi, reggel 9-kor válaszolok.", en: "unless it's on fire, 9am tomorrow." },
          pol: { hu: "mindig elérhető vagyok a csapat számára!", en: "always happy to stay connected!" }
        },
        {
          q: { hu: "miért pont mi?", en: "why this company?" },
          own: { hu: "azt írtátok a hirdetésbe, hogy unalmas és kiszámítható.", en: "your listing sounded boring and predictable. huge fan." },
          pol: { hu: "lenyűgöz az innovatív küldetésetek!", en: "inspired by your disruptive mission!" }
        },
        {
          q: { hu: "hol látod magad öt év múlva?", en: "where do you see yourself in five years?" },
          own: { hu: "egy olyan asztalnál, ahol csak egy bögre van és nincs doboztorony.", en: "at a desk with one mug and zero shipping cartons." },
          pol: { hu: "dinamikus vezetői szerepben, skálázható hatással!", en: "scaling cross-functional impact at the next level!" }
        },
        {
          q: { hu: "hogyan kezeled a sürgős, utolsó perces kéréseket?", en: "how do you handle urgent last-minute requests?" },
          own: { hu: "megnézem, tényleg ég-e valami, vagy csak valaki elfelejtette pénteken.", en: "I check if it's actually on fire or just someone's Friday slip." },
          pol: { hu: "imádom a gyors, agilis sprinteket!", en: "I love rolling up my sleeves in high-velocity sprints!" }
        },
        {
          q: { hu: "mit szeretsz csinálni munka után?", en: "what do you do outside work?" },
          own: { hu: "sétálok és nem frissítek chatet. próbálom.", en: "walk outside without refreshing chat. practicing." },
          pol: { hu: "önfejlesztő podcastokat hallgatok hajnali futás közben!", en: "optimizing mornings with leadership podcasts!" }
        },
        {
          q: { hu: "van bármi kérdésed hozzánk?", en: "do you have any questions for us?" },
          own: { hu: "hány ember küld péntek este 7-kor 'gyors kérdést'?", en: "how many 'quick ones' get sent after 6pm?" },
          pol: { hu: "milyen a negyedéves kultúra-növekedési ütemterv?", en: "what excites leadership most about Q4 synergy?" }
        }
      ],
      threadbare: [
        { hu: "„négy óráig néztem a pöttyöt, hogy zöld-e. teljesen normális, ugye?” — 14 komment", en: "'watched a green dot for four hours. normal right?' — 14 replies" },
        { hu: "„azt mondta 'köszi' felkiáltójel nélkül. vége?” — 62 komment", en: "'they said thx without an exclamation mark. is it over?' — 62 replies" },
        { hu: "„vettem egy zöld felsőt a kedvenc színükből. sosem találkozunk élőben.” — 9 komment", en: "'bought a top in their colour. we work remote.' — 9 replies" },
        { hu: "„01:40. újraolvastam egy 2024-es emailt. még mindig meleg.” — 28 komment", en: "'01:40. reread a 2024 email. still warm.' — 28 replies" },
        { hu: "„ha ma se szólnak semmit, holnap törlöm a nevüket a fejemből. (nem fogom.)” — 44 komment", en: "'if nothing happens today I'll stop. (I won't.)' — 44 replies" },
        { hu: "„képernyőfotóztam a gépelő három pöttyöt. aztán eltűnt.” — 37 komment", en: "'screenshotted the three typing dots. then they vanished.' — 37 replies" },
        { hu: "„megkérdeztem a konyhában, esik-e. azt mondta igen. jó beszélgetés volt.” — 88 komment", en: "'asked if it was raining. they said yes. best talk this week.' — 88 replies" },
        { hu: "„felvettem egy mászós podcastot, pedig tériszonyom van.” — 19 komment", en: "'started a climbing podcast. I am scared of ladders.' — 19 replies" },
        { hu: "„a 'mindenki szuper volt' levélben szerepel a nevem a címsorban. többes szám, de azért.” — 51 komment", en: "'I'm in the CC of 'great job everyone'. technically included.' — 51 replies" },
        { hu: "„02:15. megnéztem a 2019-es profilképét. nem kellett volna.” — 23 komment", en: "'02:15. scrolled back to their 2019 avatar. mistake.' — 23 replies" },
        { hu: "„búcsúkártyát kellett aláírnom. négy sort írtam, aztán áthúztam kettőt.” — 64 komment", en: "'signed a farewell card. wrote four lines, crossed out two.' — 64 replies" },
        { hu: "„egyszer tartotta nekem a liftet. négy hónapja emlékszem a cipőjére.” — 33 komment", en: "'held the lift once. still remember their boots four months later.' — 33 replies" },
        { hu: "„nyugtázzuk: a saját fejemben már közös könyvespolcunk van.” — 77 komment", en: "'admitting it: we already share a bookshelf in my head.' — 77 replies" },
        { hu: "„ma nem mondták, hogy 'legenda'. mit tettem?” — 41 komment", en: "'no 'legend' today. what did I break?' — 41 replies" },
        { hu: "„ugyanolyan kávéscsészét rendeltem, ami a kamerájában látszott.” — 12 komment", en: "'ordered the exact mug visible behind their shoulder.' — 12 replies" },
        { hu: "„ha kikapcsolod a monitort, a hang még akkor is marad egy óráig.” — 95 komment", en: "'turn off the monitor and the quiet still rings for an hour.' — 95 replies" },
        { hu: "„átírtam a 'szia!'-t 'szia'-ra, hogy lazábbnak tűnjek. negyven percig.” — 73 komment", en: "'changed hey! to hey to seem chill. took forty minutes.' — 73 replies" },
        { hu: "„megkérdeztem a főnököt egy fájlról, csak hogy lássam, online-e.” — 31 komment", en: "'asked about a spreadsheet I already fixed just to check.' — 31 replies" },
        { hu: "„a kedvenc pulóverét láttam egy hirdetésben. becsuktam a böngészőt. (két percre.)” — 48 komment", en: "'saw their jacket in an ad. closed the tab. (for two minutes.)' — 48 replies" },
        { hu: "„azért vettem drágább teát, hátha egyszer betér a szobámba.” — 26 komment", en: "'bought fancy tea in case they ever wander past my desk.' — 26 replies" },
        { hu: "„egyszerre írtunk ugyanazt a reakciót a meetingen. most már házasok vagyunk.” — 112 komment", en: "'dropped the same emoji at the same second. engaged now.' — 112 replies" },
        { hu: "„mindig péntek 17:40-kor érzem, hogy na, most már biztos ír.” — 54 komment", en: "'every Friday at 17:40 I swear this is the minute.' — 54 replies" },
        { hu: "„a Slack 'elérhető' zöld pöttye szerintem más árnyalatú ma.” — 17 komment", en: "'pretty sure the green dot is a warmer green today.' — 17 replies" },
        { hu: "„kitöröltem egy egész üzenetet, mert két soros volt. írtam egy 'ok'-ot.” — 82 komment", en: "'deleted two honest sentences and sent ok.' — 82 replies" }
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
        },
        {
          name: "nora_vinted",
          q: { hu: "szia! a {item} nagyon szép, de holnapután szülinap és postaköltséggel €{low}?", en: "hey! love the {item}, can you do €{low} with express shipping?" },
          calm: { hu: "€{price} fix, de holnap reggel feladom.", en: "€{price} firm, posting tomorrow morning." },
          fold: { hu: "jaj persze, vigyed €{low}-ért!", en: "oh sure, take it for €{low}!" },
          soldMsg: { hu: "király, megvettem!", en: "amazing, bought!" },
          goneMsg: { hu: "akkor inkább egy könyvet veszek lol", en: "nvm buying a candle instead lol" }
        },
        {
          name: "miklos42",
          q: { hu: "megvan még? (csak kérdezem)", en: "still available? (just asking)" },
          calm: { hu: "igen, megvan. €{price}.", en: "yes, still here. €{price}." },
          fold: { hu: "igen!! akár oda is viszem a metróig!", en: "yes!! I can even drop it off at your station!" },
          soldMsg: { hu: "jó, jövök érte este.", en: "ok grabbing it tonight." },
          goneMsg: { hu: "(látta. nem válaszolt.)", en: "(seen. no reply.)" }
        },
        {
          name: "minty.desk",
          q: { hu: "cserélhető a {item} egy félig üres gyertyára?", en: "would you trade the {item} for a half-burned candle?" },
          calm: { hu: "csere nem, €{price} marad.", en: "no trades, €{price} stands." },
          fold: { hu: "milyen illatú az a gyertya…? na jó", en: "wait what scent is the candle...? fine" },
          soldMsg: { hu: "oké, akkor kp €{price}.", en: "fine, paying €{price}." },
          goneMsg: { hu: "kár, pedig vanília.", en: "shame, it's vanilla." }
        },
        {
          name: "retro_pali",
          q: { hu: "miért adod el a {item}-t? meguntad?", en: "why are you selling the {item}? bored of it?" },
          calm: { hu: "helyet csinálok. €{price}.", en: "making floor space. €{price}." },
          fold: { hu: "hosszú történet egy kollégáról… de €{low}-ért tiéd", en: "long story about a coworker... €{low} works" },
          soldMsg: { hu: "rendben, elutaltam.", en: "fair enough, sent." },
          goneMsg: { hu: "oké, majd máskor.", en: "alright, passing." }
        },
        {
          name: "kitti.archive",
          q: { hu: "dohányfüstmentes lakásból? és macska volt mellett?", en: "smoke-free home? did a cat stare at it?" },
          calm: { hu: "füstmentes, csak dobozok vannak mellett. €{price}.", en: "smoke-free, just cardboard nearby. €{price}." },
          fold: { hu: "teljesen tiszta esküszöm! engedek is kicsit ha kell!", en: "spotless I swear! happy to drop the price!" },
          soldMsg: { hu: "szuper, köszönöm!", en: "lovely, purchased!" },
          goneMsg: { hu: "mégis újat rendelek.", en: "gonna buy it new instead." }
        },
        {
          name: "anna.loops",
          q: { hu: "szia, este 10-kor át tudnám venni a {item}-t? nagyon sietek!", en: "hey could I grab the {item} at 10pm? super busy week!" },
          calm: { hu: "holnap 18:00 után oké. €{price}.", en: "tomorrow after 18:00 works. €{price}." },
          fold: { hu: "jaj persze, akár éjfélkor is leviszem!", en: "oh sure, I'll stay up and meet you downstairs!" },
          soldMsg: { hu: "szuper, ott leszek!", en: "perfect, booked!" },
          goneMsg: { hu: "sajna közbejött valami.", en: "ah sorry something came up." }
        },
        {
          name: "dori_thrift",
          q: { hu: "a képen ez szürkének tűnik, ugye csak a monitor? amúgy €{low}?", en: "looks grey in the photo, is it just the light? also €{low}?" },
          calm: { hu: "esti lámpa. €{price} marad.", en: "just a desk lamp. €{price} stands." },
          fold: { hu: "bocsánat, rossz a fény nálam… mehet €{low}-ért", en: "sorry, awful lighting here... fine €{low}" },
          soldMsg: { hu: "oké, küldöm az utalást!", en: "alright, sending now!" },
          goneMsg: { hu: "inkább kéket keresek.", en: "looking for cobalt instead." }
        },
        {
          name: "mate.99",
          q: { hu: "tudsz adni hozzá eredeti dobozt is? az sokat számít.", en: "still have the original box? adds value." },
          calm: { hu: "hidd el, van elég dobozom. €{price}.", en: "trust me, plenty of boxes here. €{price}." },
          fold: { hu: "adok mellé kettőt is, csak vidd el €{low}-ért!", en: "I'll throw in two extra boxes for €{low}!" },
          soldMsg: { hu: "köszi, kifizetve!", en: "nice, paid!" },
          goneMsg: { hu: "oké, akkor kihagyom.", en: "ok passing then." }
        }
      ]
    },

    selfCare: [
      { id: "water", name: { hu: "egy pohár víz", en: "drink water" }, min: 2, lift: 1.5, price: 0, perDay: 3, lines: {
        hu: [
          "egy pohár víz. ennyi. kicsit segít.",
          "még egy pohár. hátrál a fejfájás.",
          "harmadik pohár. majdnem ember vagyok.",
          "hideg csapvíz. jobb íze van, mint a harmadik kávénak.",
          "szinte hallom a növényt, hogy ő is kérne.",
          "fél pohárnál eszembe jutott, hogy létezik a vállizmom.",
          "ez a legkisebb győzelem ma. érvényes.",
          "tiszta pohár. majdnem nyugalom."
        ],
        en: [
          "a glass of water. that's it. helps a bit.",
          "another glass. headache backs off.",
          "third glass. almost a person.",
          "cold tap water. beats the third espresso.",
          "almost heard the plant ask for some too.",
          "halfway down I remembered I have shoulders.",
          "smallest win today. still counts.",
          "clean glass. close enough to calm."
        ]
      } },
      { id: "walk", name: { hu: "séta a háztömb körül", en: "walk outside" }, min: 20, lift: 4.5, price: 0, perDay: 1, lines: {
        hu: [
          "húsz perc. hideg levegő, senki nem akar tőlem semmit.",
          "elsétáltam a kirakat előtt és továbbmentem.",
          "három kutya a parkban. egyiket sem érdekli a Q3.",
          "nem vittem ki a telefont. furán hangos a szél.",
          "vettem volna egy kávét, de inkább néztem a fákat.",
          "minden ablakban más sárga lámpa ég. nem csak az enyém.",
          "tíz perc után kisimult a homlokom.",
          "visszajöttem, kicsit kisebbnek tűnik a kupac."
        ],
        en: [
          "cold air, and nobody wants anything from me.",
          "walked past the shop window and kept walking.",
          "three dogs in the park. zero opinions on Q3.",
          "left the phone inside. wind sounds huge.",
          "almost bought coffee, watched the trees instead.",
          "warm yellow lamps in other windows. not just mine.",
          "ten minutes in and my jaw unclenched.",
          "came back. the heap looks slightly smaller."
        ]
      } },
      { id: "cook", name: { hu: "főzök valamit", en: "cook a meal" }, min: 30, lift: 5.0, price: 3, perDay: 1, lines: {
        hu: [
          "tészta, fokhagyma, citrom vége. három euró.",
          "rizs és tojás. elég.",
          "pirítós, vaj, kicsi só. mint tizenkét évesen.",
          "gőzölög a lábos. húsz percig nem néztem képernyőt.",
          "megtaláltam a szekrény mélyén a lencsét. finom lett.",
          "paradicsomleves, két szelet kenyér. meleg.",
          "összekentem a konyhapultot, de jó érzés volt.",
          "rendes tányérból ettem, nem dobozból."
        ],
        en: [
          "pasta, garlic, end of a lemon. three euros.",
          "rice and an egg. it's enough.",
          "toast, butter, pinch of salt. feels like twelve.",
          "pot steaming. twenty minutes with no screen.",
          "found lentils at the back of the shelf. turned out nice.",
          "tomato soup, two crusts. warm.",
          "splashed the counter, weirdly satisfying.",
          "ate from an actual plate instead of a box."
        ]
      } },
      { id: "call", name: { hu: "felhívom anyát", en: "call mum" }, min: 15, lift: 0, price: 0, perDay: 1, calls: [
        { lift: 6.5, hu: "rólam kérdez, nem a munkáról. húsz perc elrepült.", en: "asks about me, not work. twenty minutes fly." },
        { lift: 2.5, hu: "„rendesen eszel?” ma igen.", en: "'are you eating properly?' today I am." },
        { lift: -1.5, hu: "„húsvét óta nem láttunk.” sajnos igaza van.", en: "'haven't seen you since Easter.' she isn't wrong." },
        { lift: 1.0, hu: "hangposta. rövidet hagytam. az is számít.", en: "voicemail. left a short one. still counts." },
        { lift: 4.5, hu: "elmesélte a szomszéd macskáját. tíz percig nevettem.", en: "told me about the neighbor's cat. laughed ten minutes." },
        { lift: 3.5, hu: "„aludj egy jót, ne nézd a képernyőt.” próbálom.", en: "'get some sleep, off that screen.' trying." },
        { lift: 2.0, hu: "elküldte a leves receptjét. nyilván nem lesz ugyanolyan.", en: "read out her soup recipe. won't taste the same." },
        { lift: -0.5, hu: "„még mindig azzal a főnökkel vagy?” csend.", en: "'still working for that guy?' long pause." },
        { lift: 5.0, hu: "csak annyit mondott, 'hívj ha hazaértél'. könnyebb lett.", en: "just said 'call when you're home'. lighter." },
        { lift: 3.0, hu: "apám is beleszólt hátulról: 'öntözd meg a növényt'.", en: "dad shouted from the back: 'water the plant'." }
      ] }
    ],

    sentimental: [
      { id: "plush", item: "plush", name: { hu: "az első plüss", en: "the first plush" }, text: { hu: "az első plüss, amit kaptam. egyik füle már lejár.", en: "the first plush he gave me. one ear is coming off." } },
      { id: "swan", item: "swan", name: { hu: "a kerámia hattyú", en: "the ceramic swan" }, text: { hu: "kerámia hattyú. 2021-ben sem tetszett.", en: "a ceramic swan from his mother. wasn't my taste in 2021 either." } },
      { id: "scarf", item: "scarf", name: { hu: "anya sálja", en: "mom's scarf" }, text: { hu: "a sál anyától. még rajta van az árcédula.", en: "the scarf from my mom. still has the tag on." } },
      { id: "perfumes", item: "perfume", name: { hu: "a három parfüm", en: "three perfumes" }, text: { hu: "három parfüm, majdnem tele. valamire tartogattam őket.", en: "three perfumes, mostly full. saving them for something." } },
      { id: "books", item: "book", name: { hu: "olvasatlan könyvek", en: "unread books" }, text: { hu: "könyvek, amiket el akartam kezdeni. egyiknek sem tört meg a gerince.", en: "books I meant to start. spines uncracked." } },
      { id: "old_lamp", item: "lamp", name: { hu: "a törött olvasólámpa", en: "the crooked reading lamp" }, text: { hu: "az a lámpa, ami csak félig világít. 'majd megcsinálom' 2022 óta.", en: "lamp that flickers unless tapped. 'I'll fix it' since 2022." } },
      { id: "synth_dust", item: "keyboard", name: { hu: "a kis szinti doboza", en: "the empty synth box" }, text: { hu: "egy üres szintetizátor doboz. 'garanciához jó lesz'.", en: "an empty synth box. 'good for warranty'." } },
      { id: "lid_jar", item: "coffee_lid", name: { hu: "műanyag fedők egy zacskóban", en: "bag of mystery lids" }, text: { hu: "fedők olyan edényekhez, amik már rég eltörtek.", en: "lids to containers that broke years ago." } },
      { id: "notes_tin", item: "postit", name: { hu: "régi post-it kupac", en: "old sticky-note tin" }, text: { hu: "három éve írt emlékeztetők. 'visszahívni'. már nem is tudom kit.", en: "three-year-old notes. 'call back'. forgot who." } },
      { id: "spare_boots", item: "boots", name: { hu: "a kényelmetlen bakancs", en: "the stiff leather boots" }, text: { hu: "gyönyörű, de két sarok után vízhólyag. hátha betörik.", en: "gorgeous, instant blisters. 'they'll break in'." } },
      { id: "tote_collection", item: "bag", name: { hu: "14 darab vászontáska", en: "fourteen tote bags" }, text: { hu: "táskák a táskában. négy konferenciáról, ahol unatkoztam.", en: "bags inside a bag. four dull conferences." } },
      { id: "cables_box", item: "carton", name: { hu: "a kábel-szarkofág", en: "the cable sarcophagus" }, text: { hu: "egy doboz 2009-es USB és töltőkábel. sose lehet tudni.", en: "a box of 2009 chargers. you never know." } }
    ],

    labTrashLines: [
      { hu: "egy zacskó szemét eltűnt a padlóról.", en: "cleared a bag of trash off the floor." },
      { hu: "üres futárdoboz összehajtva. egy lépésnyi hely.", en: "flattened an empty mailer. one step gained." },
      { hu: "három régi nyugta és egy szakadt szatyor kiment.", en: "three faded receipts and a torn bag, out." },
      { hu: "egy kupac reklámújság a kukába.", en: "stack of flyers into the bin." },
      { hu: "előbukkant egy darab parketta. rég nem láttam.", en: "a square of floorboard appeared. missed it." },
      { hu: "buborékfólia. nem pattogtattam ki (hazugság, kettőt igen).", en: "bubble wrap. popped only two." },
      { hu: "egy üres ragasztószalag-guriga. hűséges katona volt.", en: "empty packing-tape core. served its time." },
      { hu: "szétszedett éttermi doboz 2024 májusából. szabadság.", en: "flattened a 2024 takeout box. small victory." },
      { hu: "két kifakult futárcetli a szemetesbe. kevesebb név.", en: "binned two faded courier slips. lighter." },
      { hu: "egy fél pár zokni elment. a párját évek óta nem láttam.", en: "let go of one lonely sock. stopped hoping." }
    ],
    labKeepLines: [
      { hu: "visszatettem a polcra. marad.", en: "put it back on the shelf. it stays." },
      { hu: "átöleltem két másodpercre, aztán maradt.", en: "held it two seconds, put it right back." },
      { hu: "majd a következő költözésnél. talán.", en: "maybe the next move. not tonight." },
      { hu: "csöndben visszakerült a sarokba.", en: "quietly returned to its corner." },
      { hu: "egyelőre itt marad. rendben van.", en: "stays for now. that's fine." },
      { hu: "megigazítottam a helyén. most szebben áll.", en: "straightened it by a centimeter. feels tidy." },
      { hu: "még nem állok készen, hogy egyedül hagyjam a polcot.", en: "not ready to leave that corner bare yet." },
      { hu: "visszacsúsztattam a többi közé. majd hétvégén.", en: "tucked it right back in. weekend project." }
    ],
    labBinLines: [
      { hu: "elment. nagyobb lett a polc.", en: "gone. the shelf looks bigger." },
      { hu: "a zsákba került. furán csendes lett utána.", en: "into the bag. oddly quiet after." },
      { hu: "elköszöntem tőle fejben. kész.", en: "nodded goodbye in my head. done." },
      { hu: "nem is olyan nehéz, ha már a kezemben van.", en: "lighter once it actually hits the bag." },
      { hu: "egy üres hely. ma jól esik nézni.", en: "one bare square. feels nice tonight." },
      { hu: "kattant a szemetes fedele. ennyi volt.", en: "bin lid clicked shut. weirdly peaceful." },
      { hu: "nem kérdezett vissza. csak eltűnt.", en: "didn't argue. just disappeared." },
      { hu: "egy emlék súlya mínusz negyven dekagramm.", en: "subtracted one small ghost from the shelf." }
    ],

    errorPopups: [
      { kind: "blue", title: "ERROR", text: { hu: "NINCS MOSOLY", en: "NO SMILE" }, btnA: { hu: "ÚJRA", en: "RETRY" }, btnB: { hu: "MÉGSE", en: "CANCEL" } },
      { kind: "black", title: "ERROR", text: { hu: "KATTINTS A 'JAVÍTÁS'-RA", en: "CLICK 'FIX' TO FIX ERROR" }, btnA: { hu: "JAVÍTÁS", en: "FIX" }, cheeky: true },
      { kind: "black", title: "STATUS.EXE", text: { hu: "MARADJ", en: "STAY" }, btnA: { hu: "OK", en: "OK" } },
      { kind: "blue", title: "OVERTHINK.SYS", text: { hu: "LÁTTA. NEM ÍRT. LÁTTA.", en: "SEEN. NO REPLY. SEEN." }, btnA: { hu: "ÚJRA", en: "RETRY" }, btnB: { hu: "OK", en: "OK" } },
      { kind: "skull", title: "VIRUS DETECTED", text: { hu: "TÚL SOKÁIG OLVASTAD", en: "YOU READ IT TOO LONG" }, btnA: { hu: "BEZÁR", en: "CLOSE" } },
      { kind: "blue", title: "MEMORY.DLL", text: { hu: "01:42 — ÜRES BEÉRKEZŐ", en: "01:42 — INBOX EMPTY" }, btnA: { hu: "VÁR", en: "WAIT" }, btnB: { hu: "MÉGSE", en: "CANCEL" } },
      { kind: "black", title: "CART.EXE", text: { hu: "MÁR CSAK 1 DB MARADT", en: "ONLY 1 LEFT IN STOCK" }, btnA: { hu: "OK", en: "OK" }, btnB: { hu: "KÉSŐBB", en: "LATER" } },
      { kind: "blue", title: "BOUNDARIES.DLL", text: { hu: "A FÁJL NEM TALÁLHATÓ", en: "FILE NOT FOUND" }, btnA: { hu: "KIHAGY", en: "IGNORE" }, cheeky: true },
      { kind: "black", title: "PING.SYS", text: { hu: "GÉPEL… MÁR NEM", en: "TYPING... STOPPED" }, btnA: { hu: "FRISSÍT", en: "REFRESH" } },
      { kind: "blue", title: "CLOCK.EXE", text: { hu: "18:01 — BIZTOS HAZAMÉSZ?", en: "18:01 — REALLY LOG OFF?" }, btnA: { hu: "MARADOK", en: "STAY" }, btnB: { hu: "MÉGSE", en: "CANCEL" } },
      { kind: "skull", title: "FATAL TONE", text: { hu: "PONT A 'KÖSZI' VÉGÉN", en: "FULL STOP AFTER 'THX'" }, btnA: { hu: "PÁNIK", en: "PANIC" } },
      { kind: "black", title: "HEAP.DRV", text: { hu: "NINCS TÖBB HELY A SZOBÁBAN", en: "LOW FLOOR SPACE" }, btnA: { hu: "RENDEZ", en: "STACK" } },
      { kind: "blue", title: "COFFEE.SYS", text: { hu: "A KÁVÉGÉP ÜRES", en: "WATER TANK EMPTY" }, btnA: { hu: "OK", en: "OK" } },
      { kind: "black", title: "MONDAY.EXE", text: { hu: "NEM VETTE ÉSZRE A FELSŐT", en: "NOBODY NOTICED THE TOP" }, btnA: { hu: "HÁTHA", en: "MAYBE" } },
      { kind: "blue", title: "READRECEIPT.SYS", text: { hu: "23:14 ÓTA 'LÁTTA'", en: "MARKED 'SEEN' SINCE 23:14" }, btnA: { hu: "MÉGSE", en: "CANCEL" }, btnB: { hu: "FRISSÍT", en: "REFRESH" } },
      { kind: "black", title: "CART.DLL", text: { hu: "MÁR CSAK €6 AZ INGYEN SZÁLLÍTÁS", en: "€6 AWAY FROM FREE SHIPPING" }, btnA: { hu: "MÉG EGYET", en: "ADD ONE" }, btnB: { hu: "BEZÁR", en: "CLOSE" }, cheeky: true },
      { kind: "skull", title: "DELUSION.EXE", text: { hu: "EZ A BETŰTÍPUS NEM JELENT SEMMIT", en: "THAT FONT CHOICE MEANS NOTHING" }, btnA: { hu: "DE IGEN", en: "IT DOES" }, btnB: { hu: "OK", en: "OK" } },
      { kind: "blue", title: "SUNDAY.COM", text: { hu: "17:58 — HÉTFŐ BETÖLTÉSE...", en: "17:58 — LOADING MONDAY..." }, btnA: { hu: "LEÁLLÍT", en: "ABORT" }, cheeky: true },
      { kind: "blue", title: "SLEEP.DRV", text: { hu: "4 ÓRA ALVÁS NEM FRISSÍTÉS", en: "4 HOURS IS NOT A REBOOT" }, btnA: { hu: "SZUNDI", en: "SNOOZE" }, btnB: { hu: "KÁVÉ", en: "COFFEE" } },
      { kind: "black", title: "DRAFT_19.DOC", text: { hu: "MENTÉS: FINAL_V7_REAL.PPTX", en: "SAVED: FINAL_V7_REAL.PPTX" }, btnA: { hu: "OK", en: "OK" }, cheeky: true },
      { kind: "blue", title: "MUTE.SYS", text: { hu: "A MIKROFON VÉGIG NYITVA VOLT", en: "MIC WAS UNMUTED 4 MINUTES" }, btnA: { hu: "ELTŰNÖK", en: "VANISH" }, btnB: { hu: "OK", en: "OK" } },
      { kind: "skull", title: "SHIPPING.EXE", text: { hu: "A FUTÁR 2 PERCRE VAN", en: "COURIER IS 2 MINUTES AWAY" }, btnA: { hu: "ELREJTEM", en: "HIDE BOX" } },
      { kind: "black", title: "EYECONTACT.DLL", text: { hu: "TÚL SOKÁIG NÉZTED A PÖTTYÖT", en: "STARED AT DOT TOO LONG" }, btnA: { hu: "PISLOG", en: "BLINK" }, btnB: { hu: "FRISSÍT", en: "REFRESH" } },
      { kind: "blue", title: "ARCHIVE.COM", text: { hu: "TÖRÖLJEM A 2024-ES CHATET?", en: "DELETE THE 2024 THREAD?" }, btnA: { hu: "SOHA", en: "NEVER" }, btnB: { hu: "KÉSŐBB", en: "LATER" }, cheeky: true }
    ],

    deskInspect: {
      window: [
        { hu: "szemközt ég két irodaablak. egyikük sem tűnik boldogabbnak.", en: "two windows glowing across the street. neither looks happier." },
        { hu: "a rádiótorony villan egyet. legalább valami tartja a ritmust.", en: "the rooftop mast blinks red. at least something keeps a steady beat." },
        { hu: "egy galamb tíz perce bámulja a párkányt. nem válaszol a chatben.", en: "one pigeon staring at the ledge for ten minutes. offline." },
        { hu: "kint esőszag van. bent toner-szag és hideg zabtej.", en: "smells like rain outside. smells like toner and oat milk in here." },
        { hu: "a víztorony mögött sápadt csík az égen. elvileg most van a naplemente.", en: "pale band behind the water tower. apparently sunset happened." },
        { hu: "a reluxa zsinórja ferdén lóg. két éve 'majd kiegyenesítem'.", en: "blind cord hangs crooked. 'I'll fix it' since 2024." },
        { hu: "lent a kereszteződésben valaki rohan a villamos után. én csak ülök.", en: "someone sprinting for the tram below. I'm just watching." },
        { hu: "az ablaküvegben halványan látszik a monitorom. kétszer annyi email.", en: "faint reflection of my monitor in the glass. twice as many mails." },
        { hu: "három szomszédos ablakban ugyanaz a kék fény vibrál. jó a csapat.", en: "same blue screen glow in three neighbor windows. neat." },
        { hu: "ha kinyitnám, bejönne a hűvös. de akkor elszállnának a nyugták.", en: "could crack it open for cold air. receipts would fly everywhere." }
      ],
      corkboard: [
        { hu: "piros fonal köti össze a kávészámlát a 'gyors szinkron' cetlivel.", en: "red yarn links a coffee receipt to the 'quick sync' note." },
        { hu: "a polaroid már kifakult, de a sarokban még ott a mosoly.", en: "the polaroid faded at the edges, still kept it pinned." },
        { hu: "négy elintézetlen lista, három különböző kék tollal.", en: "four unfinished to-do lists written in three different blues." },
        { hu: "egy cetli: 'NE RENDELJ SEMMIT'. azóta nyolc doboz jött.", en: "one note reads 'ORDER NOTHING'. eight parcels since then." },
        { hu: "2023-as színházjegy. sosem voltam rajta, de jól néz ki.", en: "2023 cinema stub. somehow survived two desk moves." },
        { hu: "valaki aláhúzta pirossal, hogy 'kedd'. már nem tudom miért.", en: "someone underlined 'Tuesday' in red. mystery solved never." },
        { hu: "három gombostű, és mindhárom ferdén áll, mint a naptáram.", en: "three pushpins leaning sideways, just like my calendar." },
        { hu: "egy kifakult kupon a pékségbe. két hónapja lejárt.", en: "expired bakery coupon. kept for sentimental carbs." }
      ],
      clock: [
        { hu: "14:17 óta úgy érzem, már négy óra telt el.", en: "feels like four hours have passed since the minute hand moved." },
        { hu: "a piros mutató minden kattanása kicsit hangosabb péntek délután.", en: "the red hand ticks louder every time I stare at it." },
        { hu: "ha elég sokáig nézem, hátha gyorsabban lesz 18:00.", en: "if I glare hard enough maybe 18:00 arrives sooner." },
        { hu: "kerek, fehér, őszinte. ellentétben a 'gyors hívás' meghívókkal.", en: "round, blunt, honest. unlike every 'quick sync' invite." },
        { hu: "három perce ebédszünet volt. most már késő délután.", en: "lunch was three minutes ago. somehow almost evening." },
        { hu: "még mindig nem cseréltem ki az elemet. ezért mindig optimistább öt perccel.", en: "never changed the battery. permanently five minutes hopeful." },
        { hu: "a főnök naptárában ilyenkor zöld blokk van: 'stratégiai séta'.", en: "someone's calendar calls this block 'deep focus'. cute." },
        { hu: "katt. katt. még egy szál email, és megint egy óra elment.", en: "tick. tick. one more mail thread and an hour evaporated." }
      ],
      mug: [
        { hu: "már csak langyos és nagyon őszinte. harmadik kör.", en: "lukewarm and brutally honest. third refill today." },
        { hu: "két régi kávékarika az asztalon. egyik sem bán semmit.", en: "two brown ring stains nearby. zero regrets." },
        { hu: "a gőz még felmegy, pedig a lelkesedésem már leült.", en: "still steaming even though my enthusiasm went cold." },
        { hu: "csorba a peremén, pont ott, ahol a kedvenc helyem.", en: "tiny chip on the rim right where I always sip." },
        { hu: "egy kék toll fekszik mellette. ez is egy céges reklámajándék volt.", en: "blue ballpoint beside it. stolen from a boring summit." },
        { hu: "nem vagyok éhes, csak unom a táblázatot. még egy korty.", en: "not even thirsty, just avoiding column G. one more sip." },
        { hu: "piros csík a bögrén — legalább valami harmonizál a témával.", en: "red stripe matches the whole OS. tiny aesthetic win." },
        { hu: "ha nem innék ennyit, lehet, nem olvasnám újra a 'köszi.' üzenetet.", en: "if I cut back maybe I'd stop dissecting 'thx.' at midnight." }
      ]
    },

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
