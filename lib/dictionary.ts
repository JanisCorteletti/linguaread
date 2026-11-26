// Built-in offline Dutch → English mini dictionary (works without any API).
// Line format: lemma;pos;translation;IPA;otherForms;exampleNl;exampleEn
const RAW = `
gezellig;adjective;cozy / pleasant;ɣəˈzɛləχ;gezellige;Het was een gezellige avond.;It was a pleasant evening.
stappen;verb;to step / to board;ˈstɑpə;stapte,stapten,gestapt;Ze stapt op de trein.;She boards the train.
trein;noun;train;trɛin;treinen;De trein is te laat.;The train is late.
station;noun;station;stɑˈtsjɔn;stations;Het station is dichtbij.;The station is nearby.
zonnig;adjective;sunny;ˈzɔnəχ;zonnige;Het is een zonnige dag.;It is a sunny day.
zaterdag;noun;Saturday;ˈzaːtərdɑx;;Op zaterdag slaap ik lang.;On Saturday I sleep in.
vol;adjective;full;vɔl;;De bus is vol.;The bus is full.
plekje;noun;little spot / seat;ˈplɛkjə;plek;Ik zoek een plekje.;I'm looking for a seat.
raam;noun;window;raːm;ramen;Open het raam, alsjeblieft.;Open the window, please.
pakken;verb;to take / to grab;ˈpɑkə;pakte,pakten,gepakt,pakt;Ik pak mijn jas.;I grab my coat.
tas;noun;bag;tɑs;tassen;Mijn tas is zwaar.;My bag is heavy.
vriendin;noun;(female) friend / girlfriend;vrinˈdɪn;vriendinnen;Mijn vriendin woont in Utrecht.;My friend lives in Utrecht.
vriend;noun;friend;vrint;vrienden;Hij is een goede vriend.;He is a good friend.
wonen;verb;to live (reside);ˈvoːnə;woonde,woonden,gewoond,woont;Ik woon in Amsterdam.;I live in Amsterdam.
elkaar;pronoun;each other;ɛlˈkaːr;;Ze kennen elkaar goed.;They know each other well.
druk;adjective;busy;drʏk;drukke;Het is erg druk op straat.;It is very busy on the street.
eindelijk;adverb;finally;ˈɛindələk;;Eindelijk is het weekend!;Finally it's the weekend!
vrij;adjective;free / off;vrɛi;vrije;Ik heb morgen een vrije dag.;I have a day off tomorrow.
hopen;verb;to hope;ˈhoːpə;hoop,hoopt,hoopte;Ik hoop dat het mooi weer wordt.;I hope the weather will be nice.
blijven;verb;to stay / to remain;ˈblɛivə;blijft,bleef,bleven,gebleven;Ik blijf thuis.;I'm staying home.
rijden;verb;to drive / to ride;ˈrɛidə;reed,reden,gereden,rijdt;De trein rijdt snel.;The train goes fast.
groen;adjective;green;ɣrun;groene;Het gras is groen.;The grass is green.
weiland;noun;meadow / pasture;ˈʋɛilɑnt;weilanden;De koeien staan in het weiland.;The cows are in the meadow.
dorp;noun;village;dɔrp;dorpen,dorpjes;Ons dorp is klein.;Our village is small.
krant;noun;newspaper;krɑnt;;Hij leest de krant.;He reads the newspaper.
koffie;noun;coffee;ˈkɔfi;;Ik drink graag koffie.;I like drinking coffee.
drinken;verb;to drink;ˈdrɪŋkə;dronk,dronken,gedronken,drinkt;Wat wil je drinken?;What would you like to drink?
aankomen;verb;to arrive;ˈaːnkoːmə;kwam aan,aangekomen;De trein komt om tien uur aan.;The train arrives at ten o'clock.
wachten;verb;to wait;ˈʋɑχtə;wacht,wachtte,gewacht;Ik wacht op de bus.;I'm waiting for the bus.
uitgang;noun;exit;ˈœytɣɑŋ;;De uitgang is rechts.;The exit is on the right.
zwaaien;verb;to wave;ˈzʋaːjə;zwaaide,zwaaiden,gezwaaid;Ze zwaait naar mij.;She waves at me.
lachen;verb;to laugh / to smile;ˈlɑχə;lachte,lachten,gelachen,lacht;Wij lachen veel samen.;We laugh a lot together.
breed;adjective;broad / wide;breːt;;Hij lacht breed.;He smiles broadly.
roepen;verb;to shout / to call;ˈrupə;riep,riepen,geroepen,roept;Ze roept mijn naam.;She calls my name.
honger;noun;hunger;ˈhɔŋər;;Ik heb honger.;I'm hungry.
kennen;verb;to know (a person/place);ˈkɛnə;kent,kende;Ik ken dat café.;I know that café.
gracht;noun;canal;χrɑχt;;Het huis staat aan de gracht.;The house is on the canal.
lekker;adjective;tasty / nice;ˈlɛkər;lekkerste;Dit brood is lekker.;This bread is tasty.
appeltaart;noun;apple pie;ˈɑpəltaːrt;;Wil je appeltaart?;Do you want apple pie?
stad;noun;city;stɑt;steden;Utrecht is een mooie stad.;Utrecht is a beautiful city.
knikken;verb;to nod;ˈknɪkə;knikte,knikten,geknikt;Hij knikt ja.;He nods yes.
blij;adjective;happy / glad;blɛi;;Ik ben blij met het cadeau.;I'm happy with the gift.
ontbijten;verb;to have breakfast;ɔmˈbɛitə;ontbeten,ontbijt;Ik ontbijt om acht uur.;I have breakfast at eight.
taart;noun;cake / pie;taːrt;;Er staat een taart op tafel.;There is a cake on the table.
klinken;verb;to sound;ˈklɪŋkə;klonk,klonken,geklonken;Dat klinkt goed.;That sounds good.
perfect;adjective;perfect;pɛrˈfɛkt;;Het weer is perfect.;The weather is perfect.
smal;adjective;narrow;smɑl;smalle;Het is een smalle straat.;It is a narrow street.
oud;adjective;old;ʌut;oude,oudere;Dat is een oud huis.;That is an old house.
boom;noun;tree;boːm;bomen;De boom is groot.;The tree is big.
binnen;adverb;inside;ˈbɪnə;;Kom binnen!;Come in!
ruiken;verb;to smell;ˈrœykə;rook,roken,geroken,ruikt;Het ruikt naar koffie.;It smells like coffee.
vers;adjective;fresh;vɛrs;;Het brood is vers.;The bread is fresh.
brood;noun;bread;broːt;;Ik eet brood met kaas.;I eat bread with cheese.
kiezen;verb;to choose;ˈkizə;koos,kozen,gekozen,kiest;Wat kies jij?;What do you choose?
tafeltje;noun;small table;ˈtaːfəlcə;tafel;We zitten aan een tafeltje.;We sit at a small table.
bestellen;verb;to order;bəˈstɛlə;bestelden,besteld,bestelde;Ik bestel een koffie.;I order a coffee.
kopje;noun;cup;ˈkɔpjə;kopjes;Wil je een kopje thee?;Would you like a cup of tea?
vertellen;verb;to tell;vərˈtɛlə;vertel,vertelt,vertelde;Vertel eens wat er is gebeurd.;Tell me what happened.
vragen;verb;to ask;ˈvraːɣə;vroeg,vroegen,gevraagd,vraagt;Mag ik iets vragen?;May I ask something?
zuchten;verb;to sigh;ˈzʏχtə;zuchtte,zuchtten,gezucht;Ze zucht diep.;She sighs deeply.
baas;noun;boss;baːs;bazen;Mijn baas is aardig.;My boss is kind.
verwachten;verb;to expect;vərˈʋɑχtə;verwacht,verwachtte;Ik verwacht je morgen.;I expect you tomorrow.
doorwerken;verb;to keep working;ˈdoːrʋɛrkə;doorwerk,werkt door;Ik moet vanavond doorwerken.;I have to keep working tonight.
elke;determiner;every / each;ˈɛlkə;elk;Elke dag lees ik.;I read every day.
familie;noun;family;faːˈmili;;Mijn familie komt op bezoek.;My family is visiting.
begrijpen;verb;to understand;bəˈɣrɛipə;begrijp,begrijpt,begreep;Ik begrijp je niet.;I don't understand you.
misschien;adverb;maybe / perhaps;məsˈxin;;Misschien kom ik later.;Maybe I'll come later.
luisteren;verb;to listen;ˈlœystərə;luistert,luisterde;Luister goed!;Listen carefully!
medewerker;noun;employee / colleague;ˈmeːdəʋɛrkər;medewerkers;Elke medewerker krijgt een laptop.;Every employee gets a laptop.
nadenken;verb;to think about / to reflect;ˈnaːdɛŋkə;dacht na,nagedacht;Ik moet er even over nadenken.;I need to think about it.
gelijk;noun;right (being correct);ɣəˈlɛik;;Je hebt gelijk.;You are right.
bang;adjective;afraid;bɑŋ;;Ik ben niet bang.;I'm not afraid.
voelen;verb;to feel;ˈvulə;voelde,voelden,gevoeld,voelt;Ik voel me goed.;I feel good.
moeilijk;adjective;difficult;ˈmuiləχ;;Nederlands is niet zo moeilijk.;Dutch is not that difficult.
fiets;noun;bicycle;fits;fietsen,fietste;Ik ga met de fiets.;I go by bicycle.
fietsen;verb;to cycle;ˈfitsə;fietste,fietsten,gefietst;Ik fiets elke dag naar werk.;I cycle to work every day.
schijnen;verb;to shine;ˈsχɛinə;scheen,schenen,geschenen,schijnt;De zon schijnt.;The sun is shining.
zon;noun;sun;zɔn;;De zon is warm.;The sun is warm.
terras;noun;terrace / outdoor seating;tɛˈrɑs;;We zitten op het terras.;We sit on the terrace.
zeker;adverb;certain / sure;ˈzeːkər;;Ik weet het zeker.;I'm sure.
maandag;noun;Monday;ˈmaːndɑx;;Op maandag begin ik weer.;On Monday I start again.
wakker;adjective;awake;ˈʋɑkər;;Ben je al wakker?;Are you awake already?
baan;noun;job;baːn;banen;Hij zoekt een nieuwe baan.;He is looking for a new job.
bedrijf;noun;company / business;bəˈdrɛif;;Zij werkt bij een groot bedrijf.;She works at a large company.
slapen;verb;to sleep;ˈslaːpə;sliep,sliepen,geslapen,slaapt;Ik slaap acht uur.;I sleep eight hours.
spannend;adjective;exciting / nerve-wracking;ˈspɑnənt;;Dat is spannend!;That's exciting!
ontmoeten;verb;to meet;ɔntˈmutə;ontmoette,ontmoet;Ik ontmoet hem morgen.;I meet him tomorrow.
kantoor;noun;office;kɑnˈtoːr;;Ik ben op kantoor.;I am at the office.
hartelijk;adjective;warm / cordial;ˈhɑrtələk;;Hartelijk bedankt!;Thank you very much!
ontvangen;verb;to receive / to welcome;ɔntˈvɑŋə;ontving,ontvangen;We ontvangen gasten.;We welcome guests.
welkom;adjective;welcome;ˈʋɛlkɔm;;Welkom in ons huis.;Welcome to our home.
laten;verb;to let / to show;ˈlaːtə;liet,lieten,gelaten,laat;Laat me het zien.;Show me.
licht;adjective;bright / light;lɪχt;;De kamer is licht.;The room is bright.
plant;noun;plant;plɑnt;planten;Ik geef de planten water.;I water the plants.
muur;noun;wall;myr;;Er hangt een foto aan de muur.;There is a photo on the wall.
hangen;verb;to hang;ˈhɑŋə;hing,hingen,gehangen,hangt;De jas hangt aan de haak.;The coat hangs on the hook.
eerder;adjective;earlier / previous;ˈeːrdər;eerdere;Ik kwam eerder aan.;I arrived earlier.
bureau;noun;desk;byˈroː;;Mijn bureau staat bij het raam.;My desk is by the window.
krijgen;verb;to get / to receive;ˈkrɛiɣə;kreeg,kregen,gekregen,krijgt;Ik krijg een cadeau.;I get a gift.
rustig;adjective;calm / quiet;ˈrʏstəχ;rustiger;Het is hier rustig.;It is quiet here.
buurman;noun;neighbour (male);ˈbyrmɑn;buren;Mijn buurman is aardig.;My neighbour is nice.
uitsteken;verb;to stretch out;ˈœytstekə;stak uit,uitgestoken;Hij steekt zijn hand uit.;He holds out his hand.
voorstellen;verb;to introduce;ˈvoːrstɛlə;stelde voor,voorgesteld;Mag ik mezelf voorstellen?;May I introduce myself?
kantine;noun;canteen;kɑnˈtinə;;We eten in de kantine.;We eat in the canteen.
collega;noun;colleague;kɔˈleːɣaː;collega's;Mijn collega is aardig.;My colleague is nice.
buitenland;noun;abroad;ˈbœytənlɑnt;;Ze woont in het buitenland.;She lives abroad.
plan;noun;plan;plɑn;;Wat is het plan?;What is the plan?
weekend;noun;weekend;ˈʋikɛnt;;Fijn weekend!;Have a nice weekend!
wandelen;verb;to walk / to hike;ˈʋɑndələ;wandel,wandelt,wandelde;We wandelen in het bos.;We walk in the woods.
rivier;noun;river;riˈvir;;De rivier is breed.;The river is wide.
bezoeken;verb;to visit;bəˈzukə;bezoek,bezocht;Ik bezoek mijn oma.;I visit my grandmother.
markt;noun;market;mɑrkt;;Op de markt koop ik groente.;At the market I buy vegetables.
verkopen;verb;to sell;vərˈkopə;verkopen,verkocht,verkoopt;Ze verkopen verse vis.;They sell fresh fish.
heerlijk;adjective;delicious / lovely;ˈheːrlək;;Dat smaakt heerlijk.;That tastes delicious.
kaas;noun;cheese;kaːs;;Nederlandse kaas is beroemd.;Dutch cheese is famous.
vis;noun;fish;vɪs;;Ik eet graag vis.;I like eating fish.
aantekening;noun;note;ˈaːntekənɪŋ;aantekeningen;Ik maak aantekeningen.;I take notes.
moe;adjective;tired;mu;;Ik ben erg moe.;I'm very tired.
tevreden;adjective;satisfied / content;təˈvredə;;Hij is tevreden met zijn werk.;He is satisfied with his work.
terugkomen;verb;to come back;təˈrʏkoːmə;kwam terug,teruggekomen;Ik kom morgen terug.;I'll come back tomorrow.
regenen;verb;to rain;ˈreːɣənə;regent,regende;Het regent vandaag.;It's raining today.
kat;noun;cat;kɑt;katten;Mijn kat slaapt veel.;My cat sleeps a lot.
bank;noun;sofa / bank;bɑŋk;;De kat ligt op de bank.;The cat is lying on the sofa.
thee;noun;tea;teː;;Wil je thee?;Would you like tea?
kijken;verb;to look / to watch;ˈkɛikə;keek,keken,gekeken,kijkt;Ik kijk naar buiten.;I look outside.
buiten;adverb;outside;ˈbœytə;;Het is koud buiten.;It's cold outside.
straat;noun;street;straːt;;De straat is nat.;The street is wet.
nat;adjective;wet;nɑt;;Mijn jas is nat.;My coat is wet.
grijs;adjective;grey;ɣrɛis;;De lucht is grijs.;The sky is grey.
openen;verb;to open;ˈopənə;opent,opende;Ze opent de deur.;She opens the door.
oog;noun;eye;oːx;ogen;Ze heeft blauwe ogen.;She has blue eyes.
boek;noun;book;buk;boeken;Dit boek is mooi.;This book is beautiful.
warm;adjective;warm;ʋɑrm;;Het is warm vandaag.;It is warm today.
makelaar;noun;broker / agent;ˈmaːkəlaːr;;Mijn vader is makelaar.;My father is an estate agent.
gewoonte;noun;habit;ɣəˈʋoːntə;;Dat is een slechte gewoonte.;That's a bad habit.
besluiten;verb;to decide;bəˈslœytə;besloot,besloten;Ik besloot te blijven.;I decided to stay.
afkeer;noun;aversion;ˈɑfkeːr;;Hij heeft een afkeer van vis.;He has an aversion to fish.
lezer;noun;reader;ˈleːzər;;De lezer houdt van spanning.;The reader loves suspense.
waard;adjective;worth;ʋaːrt;;Dit boek is veel waard.;This book is worth a lot.
roman;noun;novel;roˈmɑn;romans;Ze schrijft een roman.;She is writing a novel.
`;

export interface DictEntry {
  lemma: string;
  pos: string;
  translation: string;
  ipa: string;
  exampleNl: string;
  exampleEn: string;
}

const MAP = new Map<string, DictEntry>();
for (const line of RAW.split("\n")) {
  const p = line.split(";");
  if (p.length < 7) continue;
  const [lemma, pos, translation, ipa, forms, exampleNl, exampleEn] = p;
  const entry = { lemma, pos, translation, ipa, exampleNl, exampleEn };
  MAP.set(lemma, entry);
  forms.split(",").filter(Boolean).forEach((f) => !MAP.has(f) && MAP.set(f, entry));
}

const SUFFIXES = ["en", "e", "s", "t", "te", "de", "ten", "den", "je", "jes", "er", "ers"];
const PREFIXES = ["ge"];

export function lookupDutch(raw: string): DictEntry | undefined {
  const w = raw.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  const direct = MAP.get(w);
  if (direct) return direct;
  for (const s of SUFFIXES) {
    if (w.endsWith(s) && w.length > s.length + 2) {
      const stem = w.slice(0, -s.length);
      const hit = MAP.get(stem) ?? MAP.get(stem + "en") ?? MAP.get(stem + "e");
      if (hit) return hit;
    }
  }
  for (const p of PREFIXES) {
    if (w.startsWith(p)) {
      const rest = w.slice(p.length);
      const hit = MAP.get(rest) ?? MAP.get(rest.replace(/d$|t$/, "") + "en");
      if (hit) return hit;
    }
  }
  return undefined;
}

// Very small closed-class word list (function words) so they resolve offline.
const FUNCTION_WORDS: Record<string, [string, string]> = {
  de: ["the", "article"], het: ["the / it", "article"], een: ["a / an", "article"], en: ["and", "conjunction"],
  maar: ["but", "conjunction"], want: ["because", "conjunction"], dus: ["so / therefore", "conjunction"],
  ik: ["I", "pronoun"], jij: ["you", "pronoun"], je: ["you / your", "pronoun"], hij: ["he", "pronoun"],
  zij: ["she / they", "pronoun"], ze: ["she / they", "pronoun"], we: ["we", "pronoun"], wij: ["we", "pronoun"],
  mijn: ["my", "pronoun"], zijn: ["to be / his", "verb"], haar: ["her", "pronoun"], hem: ["him", "pronoun"],
  met: ["with", "preposition"], van: ["of / from", "preposition"], in: ["in", "preposition"], op: ["on", "preposition"],
  aan: ["at / on", "preposition"], voor: ["for / before", "preposition"], naar: ["to / towards", "preposition"],
  uit: ["out of / from", "preposition"], bij: ["at / by", "preposition"], om: ["at / around", "preposition"],
  over: ["about / over", "preposition"], door: ["through / by", "preposition"], tot: ["until", "preposition"],
  niet: ["not", "adverb"], geen: ["no / none", "determiner"], ook: ["also", "adverb"], nog: ["still / yet", "adverb"],
  al: ["already", "adverb"], nu: ["now", "adverb"], dan: ["then", "adverb"], daar: ["there", "adverb"], hier: ["here", "adverb"],
  heel: ["very / whole", "adverb"], erg: ["very / bad", "adverb"], veel: ["much / many", "determiner"],
  dat: ["that", "pronoun"], dit: ["this", "pronoun"], die: ["that / those", "pronoun"], wat: ["what", "pronoun"],
  wie: ["who", "pronoun"], hoe: ["how", "adverb"], als: ["if / when / as", "conjunction"], omdat: ["because", "conjunction"],
  is: ["is", "verb"], was: ["was", "verb"], waren: ["were", "verb"], heeft: ["has", "verb"], had: ["had", "verb"], hadden: ["had", "verb"],
  kan: ["can", "verb"], wil: ["want", "verb"], moet: ["must", "verb"], zou: ["would", "verb"], zal: ["will / shall", "verb"],
  er: ["there", "adverb"], zo: ["so / like this", "adverb"], toen: ["then / when (past)", "adverb"], eens: ["once / sometimes", "adverb"],
  gewoon: ["simply / just", "adverb"], nooit: ["never", "adverb"], altijd: ["always", "adverb"], samen: ["together", "adverb"],
  daarna: ["afterwards", "adverb"], eerst: ["first", "adverb"], straks: ["later / in a moment", "adverb"],
  mooi: ["beautiful / nice", "adjective"], goed: ["good / well", "adjective"], groot: ["big / large", "adjective"],
  klein: ["small / little", "adjective"], nieuw: ["new", "adjective"], leuk: ["fun / nice", "adjective"],
  dag: ["day", "noun"], tijd: ["time", "noun"], werk: ["work", "noun"], weer: ["weather / again", "noun"],
  huis: ["house / home", "noun"], water: ["water", "noun"], man: ["man", "noun"], vrouw: ["woman", "noun"],
  mensen: ["people", "noun"], avond: ["evening", "noun"], ochtend: ["morning", "noun"], middag: ["afternoon", "noun"],
  vandaag: ["today", "adverb"], morgen: ["tomorrow / morning", "adverb"], thuis: ["at home", "adverb"],
  gaan: ["to go", "verb"], gaat: ["goes", "verb"], ging: ["went", "verb"], gingen: ["went", "verb"],
  komen: ["to come", "verb"], kwam: ["came", "verb"], zien: ["to see", "verb"], zag: ["saw", "verb"],
  zeggen: ["to say", "verb"], zei: ["said", "verb"], weten: ["to know (a fact)", "verb"], weet: ["know(s)", "verb"],
  wist: ["knew", "verb"], denken: ["to think", "verb"], dacht: ["thought", "verb"], maken: ["to make", "verb"],
  eten: ["to eat / food", "verb"], lezen: ["to read", "verb"], las: ["read (past)", "verb"], zitten: ["to sit", "verb"],
  staan: ["to stand", "verb"], stond: ["stood", "verb"], stonden: ["stood", "verb"], vond: ["found / thought", "verb"],
  vinden: ["to find / think", "verb"], doen: ["to do", "verb"], hebben: ["to have", "verb"], willen: ["to want", "verb"],
};
export function lookupFunctionWord(raw: string): { translation: string; pos: string } | undefined {
  const hit = FUNCTION_WORDS[raw.toLowerCase()];
  return hit ? { translation: hit[0], pos: hit[1] } : undefined;
}
