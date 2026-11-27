import type { Book } from "./types";
import gutenberg from "./gutenberg-books.json";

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
];

export const getBook = (id: string) => BOOKS.find((b) => b.id === id);
