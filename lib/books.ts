import type { Book } from "./types";
import gutenberg from "./gutenberg-books.json";
import classics from "./gutenberg-books2.json";
import maupassant from "./gutenberg-books3.json";
import { B1_VERSIONS } from "./b1-versions";

// Sample content: original graded texts written for LinguaRead, plus short
// public-domain excerpts with source attribution.
export const BOOKS: Book[] = [
  {
    id: "een-dag-in-utrecht",
    title: "Een dag in Utrecht",
    author: "LinguaRead Originals",
    description:
      "Sanne bezoekt haar oude vriendin in Utrecht. Een gezellige dag vol koffie, fietsen en gesprekken over werk en familie.",
    language: "nl",
    genre: "Daily life",
    cefr: "B1",
    cefrSource: "official",
    license: "CC BY 4.0 (original text written for LinguaRead)",
    sourceName: "LinguaRead Originals",
    cover: { from: "#d97757", to: "#f2b880", emoji: "🚲" },
    chapters: [
      {
        title: "Hoofdstuk 1 – De trein",
        text: `Sanne stapte om negen uur op de trein naar Utrecht. Het was een zonnige zaterdag en het station was vol met mensen die een dagje weg wilden. Ze vond een plekje bij het raam en pakte haar boek uit haar tas.

Haar vriendin Lotte woonde al drie jaar in Utrecht. Ze hadden elkaar lang niet gezien, omdat Sanne het de laatste maanden erg druk had gehad op haar werk. Nu had ze eindelijk een vrije dag.

"Ik hoop dat het weer zo mooi blijft," dacht ze. De trein reed langs groene weilanden en kleine dorpjes. Een oude man tegenover haar las de krant en dronk zijn koffie.

Na een halfuur kwam de trein aan op Utrecht Centraal. Lotte stond al te wachten bij de uitgang. Ze zwaaide met beide handen en lachte breed.

"Wat leuk dat je er bent!" riep Lotte. "Heb je honger? Ik ken een heel gezellig café aan de gracht. Daar maken ze de lekkerste appeltaart van de stad."

Sanne knikte blij. Ze had nog niet ontbeten, dus een stuk taart klonk perfect.`,
      },
      {
        title: "Hoofdstuk 2 – Het café aan de gracht",
        text: `Het café lag aan een smalle gracht met oude huizen en grote bomen. Binnen rook het naar koffie en vers brood. Ze kozen een tafeltje bij het raam en bestelden twee kopjes koffie en een stuk appeltaart.

"Vertel eens, hoe gaat het met je werk?" vroeg Lotte. Sanne zuchtte even. "Het is veel te druk. Mijn baas verwacht dat ik elke avond doorwerk, maar ik wil ook tijd hebben voor mijn familie en vrienden."

"Dat begrijp ik," zei Lotte. "Misschien moet je er eens met hem over praten. Een goede baas luistert naar zijn medewerkers."

Sanne dacht daar even over na. Eigenlijk had Lotte gelijk. Ze was bang geweest om iets te zeggen, maar nu voelde het niet meer zo moeilijk.

Na de taart gingen ze met de fiets door de stad. De zon scheen op het water en overal zaten mensen op een terras. Het was een perfecte dag, en Sanne wist nu zeker wat ze maandag zou doen.`,
      },
    ],
  },
  {
    id: "de-nieuwe-collega",
    title: "De nieuwe collega",
    author: "LinguaRead Originals",
    description:
      "Tom begint op zijn eerste werkdag bij een klein bedrijf in Rotterdam. Hij ontmoet vriendelijke collega's en ontdekt wat een goede start betekent.",
    language: "nl",
    genre: "Work & relationships",
    cefr: "B1",
    cefrSource: "official",
    license: "CC BY 4.0 (original text written for LinguaRead)",
    sourceName: "LinguaRead Originals",
    cover: { from: "#2f6f73", to: "#8ec5c0", emoji: "💼" },
    chapters: [
      {
        title: "Hoofdstuk 1 – De eerste dag",
        text: `Tom was die ochtend al vroeg wakker. Vandaag begon zijn nieuwe baan bij een klein bedrijf in Rotterdam. Hij had slecht geslapen, want hij vond het spannend om nieuwe mensen te ontmoeten.

Op kantoor werd hij hartelijk ontvangen door Mira, de manager. "Welkom bij ons team," zei ze. "Ik laat je eerst het kantoor zien, en daarna drinken we samen koffie."

Het kantoor was licht en gezellig. Er stonden planten op de tafels en aan de muur hingen foto's van eerdere projecten. Tom kreeg een eigen bureau naast het raam.

"Als je een vraag hebt, vraag het gewoon," zei Mira. "Niemand weet alles op de eerste dag."

Tom lachte. Hij voelde zich al wat rustiger. Zijn buurman Jeroen stak zijn hand uit en stelde zich voor. "Ik werk hier al vijf jaar. Als je wilt, neem ik je straks mee naar de kantine."`,
      },
      {
        title: "Hoofdstuk 2 – De lunch",
        text: `In de kantine zaten al veel collega's te eten. Jeroen stelde Tom aan iedereen voor. Sommigen kwamen uit Rotterdam, anderen waren uit het buitenland gekomen om hier te werken.

"Wat ben je van plan dit weekend?" vroeg een collega die Fatima heette. Tom wist het nog niet. "Misschien ga ik wandelen langs de rivier, als het mooi weer is."

"Dan moet je zeker de nieuwe markt bezoeken," zei Fatima. "Daar verkopen ze heerlijke kaas en verse vis."

Na de lunch ging Tom terug naar zijn bureau. Hij las de documenten die Mira hem had gegeven en maakte aantekeningen. Aan het eind van de middag was hij moe, maar tevreden.

Toen hij naar huis fietste, dacht hij: dit was een goede eerste dag. Morgen zou hij gewoon weer terugkomen.`,
      },
    ],
  },
  {
    id: "het-kleine-huis",
    title: "Het kleine huis",
    author: "LinguaRead Originals",
    description:
      "Een kort, eenvoudig verhaal over Mila, haar kat en een regenachtige dag thuis. Ideaal voor beginners.",
    language: "nl",
    genre: "Short story",
    cefr: "A2",
    cefrSource: "official",
    license: "CC BY 4.0 (original text written for LinguaRead)",
    sourceName: "LinguaRead Originals",
    cover: { from: "#6b5b95", to: "#c3b1e1", emoji: "🐈" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Regen",
        text: `Het regent vandaag. Mila blijft thuis. Ze heeft een klein huis in de stad. Haar kat heet Max. Max slaapt op de bank.

Mila maakt thee en kijkt naar buiten. De straat is nat en grijs. Er lopen weinig mensen. Een jongen fietst snel naar huis.

"Wat doen we vandaag, Max?" vraagt ze. De kat opent één oog en slaapt weer verder.

Mila lacht. Ze pakt een boek en gaat bij het raam zitten. Het is rustig en warm in het huis. Dit is een goede dag om te lezen.`,
      },
    ],
  },
  {
    id: "max-havelaar-fragment",
    title: "Max Havelaar (fragment)",
    author: "Multatuli",
    description:
      "De beroemde openingsregels van de klassieke Nederlandse roman uit 1860. Public domain, uit Project Gutenberg. Uitdagend taalgebruik.",
    language: "nl",
    genre: "Classic",
    cefr: "C1",
    cefrSource: "estimated",
    license: "Public domain",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/",
    cover: { from: "#3d405b", to: "#81b29a", emoji: "☕" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Fragment",
        text: `Ik ben makelaar in koffie, en woon op de Lauriergracht, No. 37. Het is mijn gewoonte niet, romans te schrijven, of zulke dingen, en het heeft dus lang geduurd, eer ik besloot een paar riem papier extra te bestellen, en het werk aan te vangen, dat gij, lieve lezer, zoo-even in de hand hebt genomen, en dat gij lezen moet, als gij makelaar in koffie zijt, of als gij iets anders zijt.

Niet alleen dat ik nooit iets schreef dat naar een roman geleek, maar ik heb er zelfs een afkeer van, omdat ik, als man van zaken, wel eens weet wat een boek waard is.`,
      },
    ],
  },
  {
    id: "pride-and-prejudice-fragment",
    title: "Pride and Prejudice (excerpt)",
    author: "Jane Austen",
    description:
      "The famous opening of Jane Austen's classic novel, public domain via Project Gutenberg. Shown to demonstrate multi-language support.",
    language: "en",
    genre: "Classic",
    cefr: "C1",
    cefrSource: "estimated",
    license: "Public domain",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/",
    cover: { from: "#b5838d", to: "#ffcdb2", emoji: "🌹" },
    chapters: [
      {
        title: "Chapter 1",
        text: `It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.

However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.`,
      },
    ],
  },
  {
    id: "de-vlegeljaren-van-pietje-bell",
    title: "De vlegeljaren van Pietje Bell",
    author: "Chr. van Abkoude",
    description:
      "Pietje Bell, de bekendste straatjongen van Rotterdam, beleeft nieuwe avonturen met zijn bende. Een vrolijk jeugdboek uit 1915 (eerste vijf hoofdstukken). Oude spelling.",
    language: "nl",
    genre: "Adventure",
    cefr: "B2",
    cefrSource: "estimated",
    license: "Public domain (author died 1946)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/58563",
    cover: { from: "#c0392b", to: "#f5b041", emoji: "🧢" },
    chapters: gutenberg.pb.chapters,
  },
  {
    id: "instituut-sparrenheide",
    title: "Instituut Sparrenheide",
    author: "Chr. van Abkoude",
    description:
      "Drie broers wonen bij een kostschool in de bossen bij Baarn en beleven spelletjes en avonturen met de andere kinderen (eerste vijf hoofdstukken). Oude spelling.",
    language: "nl",
    genre: "Adventure",
    cefr: "B2",
    cefrSource: "estimated",
    license: "Public domain (author died 1946)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/61324",
    cover: { from: "#2d6a4f", to: "#95d5b2", emoji: "🌲" },
    chapters: gutenberg.sp.chapters,
  },
  {
    id: "roodkapje-a2",
    title: "Roodkapje (A2)",
    author: "Brothers Grimm – retold by LinguaRead",
    description:
      "Het bekende sprookje in heel eenvoudig Nederlands: korte zinnen en veelgebruikte woorden. Dezelfde thema's als de B1- en B2-versie.",
    language: "nl",
    genre: "Fairy tale",
    cefr: "A2",
    cefrSource: "estimated",
    license: "Original tale public domain; this retelling CC BY 4.0",
    sourceName: "LinguaRead Originals (after Grimm)",
    cover: { from: "#b91c1c", to: "#fca5a5", emoji: "🧺" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Naar grootmoeder",
        text: `Er was eens een klein meisje. Ze had een rode muts. Daarom noemt iedereen haar Roodkapje.

Op een dag zegt haar moeder: "Grootmoeder is ziek. Ze woont in het bos. Breng haar brood en een fles sap. Loop niet van de weg af."

Roodkapje pakt de mand. Ze gaat naar het bos. Het is mooi weer en de vogels zingen.

Dan ziet ze een grote wolf. "Goedemorgen," zegt de wolf. "Waar ga je heen?" "Ik ga naar mijn grootmoeder," zegt Roodkapje. "Zij woont in het huis bij de grote boom."

De wolf denkt: dat meisje is lekker, en haar grootmoeder ook. "Kijk eens naar de bloemen," zegt hij. "Ze zijn zo mooi!" Roodkapje plukt bloemen. De wolf rent snel naar het huis.`,
      },
      {
        title: "Hoofdstuk 2 – De wolf in bed",
        text: `De wolf klopt op de deur. "Wie is daar?" vraagt grootmoeder. "Ik ben het, Roodkapje," zegt de wolf. "Kom maar binnen," zegt grootmoeder.

De wolf eet de grootmoeder op. Dan doet hij haar nachtjapon aan en gaat in haar bed liggen.

Even later komt Roodkapje bij het huis. De deur is open. Ze gaat naar binnen en kijkt naar het bed. "Grootmoeder, wat heb je grote oren!" "Dan kan ik je beter horen." "Wat heb je grote ogen!" "Dan kan ik je beter zien." "Wat heb je een grote mond!" "Dan kan ik je beter opeten!"

De wolf springt uit bed. Roodkapje schreeuwt heel hard.

Een jager loopt langs het huis. Hij hoort het geluid en komt snel binnen. Hij ziet de wolf en helpt de grootmoeder. Ze is nog gezond! Roodkapje, grootmoeder en de jager drinken samen sap. Roodkapje denkt: ik ga nooit meer van de weg af.`,
      },
    ],
  },
  {
    id: "roodkapje-b1",
    title: "Roodkapje (B1)",
    author: "Brothers Grimm – retold by LinguaRead",
    description:
      "Hetzelfde sprookje op B1-niveau: langere zinnen, gesprekken en alledaagse uitdrukkingen. Vergelijk met de A2- en B2-versie.",
    language: "nl",
    genre: "Fairy tale",
    cefr: "B1",
    cefrSource: "estimated",
    license: "Original tale public domain; this retelling CC BY 4.0",
    sourceName: "LinguaRead Originals (after Grimm)",
    cover: { from: "#9f1239", to: "#fda4af", emoji: "🧺" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Een gesprek in het bos",
        text: `Aan de rand van een groot bos woonde een meisje dat altijd een rode muts droeg, omdat haar grootmoeder die voor haar had gemaakt. Iedereen in het dorp noemde haar daarom Roodkapje.

Op een ochtend zei haar moeder: "Grootmoeder voelt zich al een paar dagen niet goed. Wil je een mand met brood, boter en een fles sap naar haar brengen? Blijf wel op het pad, want het bos is gevaarlijk."

Roodkapje beloofde dat ze goed zou oppassen en ging op weg. Na een tijdje kwam ze een wolf tegen. Hij vroeg vriendelijk waar ze naartoe ging. "Naar mijn grootmoeder," antwoordde ze. "Ze woont in het huisje bij de oude eik, een kwartier verderop."

De wolf bedacht een plan. "Heb je die mooie bloemen al gezien?" vroeg hij. "Als je een boeket meeneemt, is je grootmoeder vast blij." Roodkapje vond dat een goed idee en liep het veld in. Ondertussen rende de wolf zo snel als hij kon naar het huisje.`,
      },
      {
        title: "Hoofdstuk 2 – Wat een grote ogen",
        text: `Bij het huisje klopte de wolf op de deur en deed alsof hij Roodkapje was. Grootmoeder was te ziek om op te staan en riep dat hij gewoon binnen kon komen. Zodra hij binnen was, at de wolf haar op. Daarna trok hij haar nachtjapon aan en kroop in bed.

Toen Roodkapje eindelijk aankwam, vond ze de deur open. Ze vond het vreemd dat het zo stil was. Ze liep naar het bed en zei: "Grootmoeder, wat heeft u grote oren!" "Dan kan ik je beter horen," zei de wolf. "En wat heeft u grote ogen!" "Dan kan ik je beter zien." "Maar grootmoeder, wat heeft u een grote mond!" "Dan kan ik je beter opeten!"

Met één sprong stond de wolf naast het bed. Roodkapje gilde zo hard dat een jager, die toevallig langskwam, het hoorde. Hij rende naar binnen, joeg de wolf weg en bevrijdde de grootmoeder, die gelukkig niets mankeerde.

Later aten ze samen brood en dronken ze sap. Roodkapje nam zich voor om nooit meer te praten met vreemden en altijd op het pad te blijven.`,
      },
    ],
  },
  {
    id: "roodkapje-b2",
    title: "Roodkapje (B2)",
    author: "Brothers Grimm – retold by LinguaRead",
    description:
      "Het sprookje in rijker Nederlands op B2-niveau: bijzinnen, abstracte woorden en meer beschrijving. Vergelijk met de A2- en B1-versie.",
    language: "nl",
    genre: "Fairy tale",
    cefr: "B2",
    cefrSource: "estimated",
    license: "Original tale public domain; this retelling CC BY 4.0",
    sourceName: "LinguaRead Originals (after Grimm)",
    cover: { from: "#7f1d1d", to: "#f87171", emoji: "🧺" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Een verleidelijk voorstel",
        text: `Aan de zoom van een uitgestrekt bos woonde een meisje dat zo vaak een rode muts droeg, die haar grootmoeder met veel liefde had genaaid, dat de dorpelingen haar nog nauwelijks bij haar echte naam noemden. Voor hen was ze simpelweg Roodkapje.

Op een ochtend vertrouwde haar moeder haar een mandje toe met brood, boter en een fles vruchtensap. "Je grootmoeder is al dagen ziek en heeft nauwelijks kracht om zelf boodschappen te doen," legde ze uit. "Ga niet van het pad af, hoe verleidelijk het bos ook lijkt, want je weet nooit wie je onderweg tegenkomt."

Roodkapje beloofde het plechtig, maar ze had nog geen halve kilometer gelopen toen een wolf haar de weg versperde. Hij sprak zo beleefd en met zoveel belangstelling dat ze zonder aarzeling vertelde waar ze heen ging en waar haar grootmoeder woonde.

"Wat jammer dat je geen oog hebt voor de bloemen," merkte de wolf op, terwijl hij zijn plannen smeedde. "Een boeket zou je grootmoeder ongetwijfeld opvrolijken." Het meisje liet zich overhalen, verliet het pad en raakte, tussen de bloemen, de tijd volledig uit het oog.`,
      },
      {
        title: "Hoofdstuk 2 – Een ongelijke strijd",
        text: `Terwijl Roodkapje bloemen plukte, was de wolf allang bij het huisje aangekomen. Hij klopte aan en bootste haar stem na. De zieke grootmoeder, die niets vermoedde, riep dat hij maar moest binnenkomen. Binnen enkele ogenblikken had de wolf haar verslonden, waarna hij haar nachtjapon aantrok en onder de dekens kroop.

Toen Roodkapje eindelijk arriveerde, trof ze de voordeur op een kier aan, wat haar verontrustte. In het schemerige vertrek viel haar op hoe vreemd haar grootmoeder eruitzag. "Grootmoeder, wat hebt u grote oren!" riep ze uit. "Zodat ik je beter kan horen." "En wat hebt u grote ogen!" "Zodat ik je beter kan zien." "Maar wat hebt u een enorme mond!" "Zodat ik je des te sneller kan verslinden!"

Op dat moment sprong de wolf uit bed. Haar doordringende kreet bereikte gelukkig een jager die in de buurt op patrouille was. Hij snelde toe, verjoeg het beest en bevrijdde de grootmoeder, die de ontmoeting ongedeerd had overleefd.

Na afloop zaten ze aan tafel en spraken ze over wat er was gebeurd. Roodkapje besefte dat ze door lichtzinnigheid en naïef vertrouwen bijna het slachtoffer was geworden, en ze nam zich voor nooit meer een belofte te breken.`,
      },
    ],
  },
  {
    id: "uit-het-leven-van-dik-trom",
    title: "Uit het leven van Dik Trom",
    author: "Cornelis Johannes Kieviet",
    description:
      "De dikke, goedhartige Dik Trom beleeft grappige avonturen in het dorp (eerste vijf hoofdstukken). Origineel uit 1891, oude spelling.",
    language: "nl",
    genre: "Adventure",
    cefr: "B2",
    cefrSource: "estimated",
    license: "Public domain (author died 1931)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/29712",
    cover: { from: "#b45309", to: "#fcd34d", emoji: "🍎" },
    chapters: classics.dt,
  },
  {
    id: "eline-vere",
    title: "Eline Vere (fragment)",
    author: "Louis Couperus",
    description:
      "Een Haagse roman uit 1889 over een gevoelige jonge vrouw in de hogere kringen (eerste drie hoofdstukken). Origineel, oude spelling.",
    language: "nl",
    genre: "Classic",
    cefr: "C1",
    cefrSource: "estimated",
    license: "Public domain (author died 1923)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/19563",
    cover: { from: "#5b3a6b", to: "#d8b4e2", emoji: "🎭" },
    chapters: classics.eline,
  },
  {
    id: "max-havelaar",
    title: "Max Havelaar (hoofdstuk 1–2)",
    author: "Multatuli",
    description:
      "De klassieke roman uit 1860 over koffiehandel en het koloniale Indië (eerste twee hoofdstukken). Origineel, oude spelling.",
    language: "nl",
    genre: "Classic",
    cefr: "C1",
    cefrSource: "estimated",
    license: "Public domain (author died 1887)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/11024",
    cover: { from: "#1f2937", to: "#6ee7b7", emoji: "☕" },
    chapters: classics.mh.slice(0, 2),
  },
  {
    id: "camera-obscura",
    title: "Camera Obscura (fragment)",
    author: "Hildebrand (Nicolaas Beets)",
    description:
      "Humoristische schetsen van het Nederlandse leven in de 19e eeuw (twee verhalen). Origineel uit 1839, oude spelling.",
    language: "nl",
    genre: "Classic",
    cefr: "C1",
    cefrSource: "estimated",
    license: "Public domain (author died 1903)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/15975",
    cover: { from: "#44403c", to: "#d6d3d1", emoji: "📷" },
    chapters: classics.co.slice(0, 2),
  },
  {
    id: "la-parure",
    title: "La Parure (The Necklace)",
    author: "Guy de Maupassant",
    description:
      "Het beroemde korte verhaal uit 1884 over een vrouw die een geleend diamanten collier verliest. Volledig verhaal in het Frans (origineel).",
    language: "fr",
    genre: "Classic",
    cefr: "B2",
    cefrSource: "estimated",
    license: "Public domain (author died 1893)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/14790",
    cover: { from: "#1e3a5f", to: "#c9b8e8", emoji: "💎" },
    chapters: maupassant.parure,
  },
  {
    id: "the-open-window",
    title: "The Open Window",
    author: "Saki (H. H. Munro)",
    description:
      "A short, witty story from 1914 about a nervous visitor and a very imaginative niece. Complete story in the original English.",
    language: "en",
    genre: "Classic",
    cefr: "C1",
    cefrSource: "estimated",
    license: "Public domain (author died 1916)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/269",
    cover: { from: "#365314", to: "#bef264", emoji: "🪟" },
    chapters: maupassant.window,
  },
  {
    id: "the-selfish-giant",
    title: "The Selfish Giant",
    author: "Oscar Wilde",
    description:
      "A gentle fairy tale from 1888 about a giant who keeps children out of his garden, and what happens when winter never leaves. Complete story in the original English.",
    language: "en",
    genre: "Fairy tale",
    cefr: "B2",
    cefrSource: "estimated",
    license: "Public domain (author died 1900)",
    sourceName: "Project Gutenberg",
    sourceUrl: "https://www.gutenberg.org/ebooks/902",
    cover: { from: "#4d7c0f", to: "#fde68a", emoji: "🌳" },
    chapters: maupassant.giant,
  },
  ...B1_VERSIONS,
];

export const getBook = (id: string) => BOOKS.find((b) => b.id === id);
