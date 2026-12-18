import type { Book } from "./types";

// B1 retellings of the public-domain originals in books.ts. Written for
// LinguaRead as simplified summaries of the excerpts included in the app.
const common = {
  cefr: "B1" as const,
  cefrSource: "estimated" as const,
  genre: "Retelling",
  sourceName: "LinguaRead Originals (after public-domain original)",
};
const LIC = "Original public domain; this retelling CC BY 4.0";

export const B1_VERSIONS: Book[] = [
  {
    ...common,
    id: "pietje-bell-b1",
    title: "De vlegeljaren van Pietje Bell (B1)",
    author: "Chr. van Abkoude – B1 retelling by LinguaRead",
    description: "Een eenvoudiger navertelling van de eerste hoofdstukken, in modern Nederlands. Het origineel staat ook in de bibliotheek (B2).",
    language: "nl",
    genre: "Adventure",
    license: LIC,
    cover: { from: "#b03a2e", to: "#f8c471", emoji: "🧢" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Een nieuw begin",
        text: `Het is feest in het nieuwe huis van meneer Bell, de schoenmaker uit Rotterdam. Na veel jaren hard werken en sparen heeft hij eindelijk een groter huis gekocht. Vrienden en familie zingen en praten luid, en de glazen klinken.

Zijn zoon Piet, die iedereen Pietje noemt, is een slimme en vrolijke jongen. Hij houdt van grapjes, maar hij heeft ook een goed hart. Als het feest voorbij is, trekt hij een oud jasje aan en helpt hij zijn vader in de winkel. Stilzitten vindt hij vreselijk.`,
      },
      {
        title: "Hoofdstuk 2 – De korfbalclub",
        text: `Die avond gaat Pietje naar de vergadering van zijn korfbalclub, "De Vrolijke Bende". De leden zitten rond een lange tafel in een café. De voorzitter opent de vergadering, de secretaris schrijft alles op en de penningmeester vertelt hoeveel geld er in de kas zit.

Pietje praat mee, maakt grapjes en laat iedereen lachen. Aan het einde schrijft hij in het notulenboek dat de vergadering heel gezellig en geslaagd was.

Later zoekt Pietje een nieuwe baan. Hij leest in de krant dat een krant een jonge verslaggever zoekt. Hij doet mee aan het examen en wordt aangenomen. Trots vertelt hij het zijn ouders: hij is nu journalist.`,
      },
    ],
  },
  {
    ...common,
    id: "sparrenheide-b1",
    title: "Instituut Sparrenheide (B1)",
    author: "Chr. van Abkoude – B1 retelling by LinguaRead",
    description: "De eerste hoofdstukken in eenvoudiger Nederlands. Het origineel staat ook in de bibliotheek (B2).",
    language: "nl",
    genre: "Adventure",
    license: LIC,
    cover: { from: "#1e7a55", to: "#a9dfbf", emoji: "🌲" },
    chapters: [
      {
        title: "Hoofdstuk 1 – De school in het bos",
        text: `Midden in een groot bos bij Baarn staat een mooie houten villa. Daar woont meneer Bergwoude, de directeur van de kostschool "Sparrenheide". Op deze school zitten kinderen die niet zo snel kunnen leren als andere kinderen, bijvoorbeeld omdat ze vaak ziek zijn geweest.

Meneer en mevrouw Bergwoude houden veel van kinderen. Ze hebben drie zoons: Hans van dertien, Flip van twaalf en Rob van tien. Hans is sterk, Flip maakt graag grappen en Rob houdt van planten en dieren. Hij is stil, een beetje slordig en vergeet veel dingen.

Op zaterdag zijn de lessen klaar. De jongens komen thuis, omhelzen hun moeder en eten snel boterhammen. Daarna bedenken ze een spel: Indianen tegen bleekgezichten.`,
      },
      {
        title: "Hoofdstuk 2 – Indianen en bleekgezichten",
        text: `Op het plein bij de kerk verzamelt Bram, een vriend van Hans, zijn groep. Samen willen ze het fort van de jongens van Sparrenheide aanvallen. Er volgt een groot spel in het bos.

Rob wordt als verkenner weggestuurd. Hij ontmoet bij een vijver een oud vrouwtje dat bitter huilt. Omdat hij een zacht hart heeft, wil hij haar helpen. Intussen vechten de andere jongens verder, tot meneer Bergwoude hen roept en zegt dat het fort prachtig is verdedigd.

's Avonds gaan alle kinderen naar bed. In de nacht wordt Flip wakker en kijkt rond in de stille kamer. Even later slaapt hij weer en droomt van Indianen.`,
      },
    ],
  },
  {
    ...common,
    id: "dik-trom-b1",
    title: "Uit het leven van Dik Trom (B1)",
    author: "C. J. Kieviet – B1 retelling by LinguaRead",
    description: "De eerste jaren van Dik Trom, eenvoudig en in modern Nederlands. Het origineel staat ook in de bibliotheek (B2).",
    language: "nl",
    genre: "Adventure",
    license: LIC,
    cover: { from: "#c2761a", to: "#fad7a0", emoji: "🍎" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Een bijzonder kind",
        text: `De moeder van Dirk is ziek, maar ze is toch heel blij, want ze heeft een zoon gekregen. Haar man werkt ver van huis en weet het nog niet. Als hij thuiskomt, bekijkt hij zijn zoon lang en zegt dan: "Het is een bijzonder kind, dat is hij."

Hij gaat naar de burgemeester om zijn zoon aan te geven. Het kind krijgt de naam Dirk. Omdat zijn vader Jan Trom heet, wordt hij later Dirk Trom genoemd.

Dirk is geen gewone baby. Hij huilt nooit, ook niet als de verpleegster hem per ongeluk met een speld prikt. Als hij iets niet leuk vindt, fronst hij alleen zijn voorhoofd.`,
      },
      {
        title: "Hoofdstuk 2 – Dik wordt groter",
        text: `Dirk leert laat lopen en praten. Hij praat weinig, want hij houdt er niet van. Sommige mensen denken dat hij geen gedachten heeft, maar zijn ouders weten wel beter.

Hij wordt steeds dikker, en iedereen noemt hem al snel Dik. Als hij valt, zegt hij niets. Zijn vader tilt hem op en zegt telkens tegen zijn vrouw: "Griet, het is toch een bijzonder kind."

Op zijn derde krijgt Dik zijn eerste broek. Hij is er heel tevreden over en maakt een zacht, tevreden geluid.`,
      },
    ],
  },
  {
    ...common,
    id: "eline-vere-b1",
    title: "Eline Vere (B1)",
    author: "Louis Couperus – B1 retelling by LinguaRead",
    description: "De eerste hoofdstukken in eenvoudiger, modern Nederlands. Het origineel staat ook in de bibliotheek (C1).",
    language: "nl",
    genre: "Classic",
    license: LIC,
    cover: { from: "#6c3483", to: "#d7bde2", emoji: "🎭" },
    chapters: [
      {
        title: "Hoofdstuk 1 – Het feest",
        text: `In een groot huis in Den Haag is een feest. De gasten maken zich klaar in de eetkamer, die nu een kleedkamer is. Ze willen "levende schilderijen" laten zien: ze staan stil in mooie kleren, als in een schilderij. Frédérique heeft haar haar los en draagt een lange gouden sluier. Haar vriend Paul helpt haar.

Het is druk en iedereen praat door elkaar. Na de voorstelling gaan de gasten aan tafel. Ze vragen elkaar welk schilderij het mooiste was en iedereen heeft een andere mening. Er klinken glazen en bestek.`,
      },
      {
        title: "Hoofdstuk 2 en 3 – Betsy, Henk en Eline",
        text: `Om half drie 's nachts gaan Betsy en haar man Henk naar huis. Het huis is stil, want de bedienden slapen. Betsy denkt aan haar kleine zoontje, dat in zijn bedje slaapt. Henk is vrolijk, tilt haar op en draagt haar de trap op, terwijl zij lacht.

Betsy heeft een jongere zus, Eline Vere. Eline is slanker, heeft donkerder haar en een droomachtige blik. Ze is erg mooi en zorgt goed voor haar uiterlijk. Eline woont bij haar tante, die weinig geld heeft. Ze kleedt zich daardoor heel slim en is toch net zo elegant als Betsy, die veel meer geld heeft. Zo gaan de jaren voorbij, steeds met dezelfde feesten in de winter en zomer.`,
      },
    ],
  },
  {
    ...common,
    id: "max-havelaar-b1",
    title: "Max Havelaar (B1)",
    author: "Multatuli – B1 retelling by LinguaRead",
    description: "Het begin van het verhaal in eenvoudiger Nederlands. Het origineel staat ook in de bibliotheek (C1).",
    language: "nl",
    genre: "Classic",
    license: LIC,
    cover: { from: "#283747", to: "#76d7c4", emoji: "☕" },
    chapters: [
      {
        title: "Hoofdstuk 1 – De koffiemakelaar",
        text: `Batavus Droogstoppel is koffiemakelaar en woont aan de Lauriergracht in Amsterdam. Hij vertelt over zijn werk op de beurs. Het is een rustige tijd, maar de voorjaarsveiling zal veel geld opleveren. Hij praat over andere bedrijven en over zijn goede naam: hij houdt van orde en van fatsoen.

Op een dag ziet hij op straat iemand die hij niet wil ontmoeten. Snel gaat hij een kleine straat in, de Kapelsteeg. Dat doet hij normaal nooit, want dat is niet netjes. Hij hoopt dat niemand hem heeft gezien.`,
      },
      {
        title: "Hoofdstuk 2 – De Sjaalman",
        text: `De volgende dag komt Droogstoppel thuis van de beurs. Zijn zoon Frits vertelt dat er iemand voor hem is geweest. Het was de "Sjaalman", een oude schoolvriend die een sjaal draagt in plaats van een jas. Droogstoppel schrikt: het is niet fijn als zo'n man hem na dertig jaar nog opzoekt.

Hij overweegt zelfs zijn kinderen van school te halen. Hij verbiedt Frits ook om bepaalde plekken te bezoeken waar de man misschien is. Zo begint het verhaal van een man met veel geheimen.`,
      },
    ],
  },
  {
    ...common,
    id: "camera-obscura-b1",
    title: "Camera Obscura (B1)",
    author: "Hildebrand – B1 retelling by LinguaRead",
    description: "Een korte navertelling van het begin van twee schetsen, in modern Nederlands. Het origineel staat ook in de bibliotheek (C1).",
    language: "nl",
    genre: "Classic",
    license: LIC,
    cover: { from: "#5d4e37", to: "#e5d9c3", emoji: "📷" },
    chapters: [
      {
        title: "Kennismaking",
        text: `Op een regenachtige ochtend in oktober zit de verteller laat aan zijn ontbijt. Beneden in het huis hoort hij ineens veel lawaai. Een luide stem roept iets dat hij niet kent. Het is een bezoeker die iedereen verrast.

De verteller beschrijft de mensen en dieren in het huis met humor. Hij lacht over kleine gewoonten en over wat mensen van elkaar denken. Het is een vrolijk begin van een verhaal over het gewone leven.`,
      },
      {
        title: "Een juffertje en een mijnheer",
        text: `Het is al bijna donker in de kamer. De deur gaat open, en de kinderen duwen een jonge vrouw naar binnen. Ze roepen en lachen. De vrouw kan in het donker bijna niets zien en blijft bij de deur staan.

Later komt ook een heer bij het gezelschap. Hij doet zich erg deftig voor, maar de verteller hoort later dat zijn vader eigenlijk een herbergier in Amsterdam is. Met veel humor laat de schrijver zien hoe mensen graag beter willen lijken dan ze zijn.`,
      },
    ],
  },
  {
    ...common,
    id: "la-parure-b1",
    title: "La Parure (B1)",
    author: "Guy de Maupassant – version B1 par LinguaRead",
    description: "Le même récit en français plus simple. L'original est aussi dans la bibliothèque (B2).",
    language: "fr",
    genre: "Classic",
    license: LIC,
    cover: { from: "#2e4a6b", to: "#d6c9f0", emoji: "💎" },
    chapters: [
      {
        title: "La Parure",
        text: `Mathilde est une jolie jeune femme, mais sa famille n'est pas riche. Elle se marie avec un petit employé du ministère. Elle est malheureuse, parce qu'elle rêve de belles robes et de bijoux.

Un jour, son mari rapporte une invitation à une grande soirée. Mathilde pleure : elle n'a rien à se mettre. Son mari lui donne de l'argent pour acheter une robe. Elle veut aussi un bijou, alors elle va chez une amie riche, Mme Forestier, qui lui prête un beau collier de diamants.

À la soirée, Mathilde est la plus belle. Elle danse toute la nuit. Mais en rentrant, elle découvre qu'elle a perdu le collier. Le couple cherche partout, sans succès. Pour le remplacer, ils achètent un collier identique, très cher. Ils empruntent beaucoup d'argent.

Pendant dix ans, ils vivent dans la pauvreté pour payer leurs dettes. Mathilde travaille dur et vieillit. Un jour, elle rencontre Mme Forestier et lui raconte tout. Son amie est émue et lui dit : « Oh, ma pauvre Mathilde ! Mon collier était faux. Il valait cinq cents francs au plus ! »`,
      },
    ],
  },
  {
    ...common,
    id: "the-open-window-b1",
    title: "The Open Window (B1)",
    author: "Saki – B1 retelling by LinguaRead",
    description: "The same story in simpler English. The original is also in the library (C1).",
    language: "en",
    genre: "Classic",
    license: LIC,
    cover: { from: "#4a6a1f", to: "#d4f08a", emoji: "🪟" },
    chapters: [
      {
        title: "The Open Window",
        text: `Framton Nuttel is a nervous man. He has come to the countryside to rest, and he visits a woman called Mrs. Sappleton. While he waits for her, her fifteen-year-old niece talks to him.

"Do you see that big window?" the girl asks. "Three years ago, on a day like this, my aunt's husband and her two brothers went out hunting. They never came back. They fell into a dangerous marsh. My aunt still leaves the window open every evening, because she believes they will return."

Framton feels sad and uncomfortable. When Mrs. Sappleton comes in, she talks cheerfully about her husband and says he will be home soon. Framton looks out of the window, and his face turns white. Three men are walking across the lawn with guns, and a little brown dog is following them.

Framton jumps up, grabs his hat and runs out of the house without saying goodbye. Mrs. Sappleton is surprised. "What a strange man," she says. "He only talked about his illnesses."

The niece calmly says that he was afraid of dogs, and tells a long story about a pack of wild dogs. Making up stories quickly was her special talent.`,
      },
    ],
  },
  {
    ...common,
    id: "the-selfish-giant-b1",
    title: "The Selfish Giant (B1)",
    author: "Oscar Wilde – B1 retelling by LinguaRead",
    description: "The same fairy tale in simpler English. The original is also in the library (B2).",
    language: "en",
    genre: "Fairy tale",
    license: LIC,
    cover: { from: "#528d1a", to: "#fcefb0", emoji: "🌳" },
    chapters: [
      {
        title: "The Selfish Giant",
        text: `Every afternoon, the children play in the Giant's beautiful garden. It has soft green grass, lovely flowers and twelve peach trees. The birds sing in the trees, and the children are very happy there.

One day the Giant comes home after seven years away. He sees the children and is angry. "My garden is my own garden," he says. He builds a high wall and puts up a sign: "Trespassers will be prosecuted." Now the poor children have nowhere to play.

Spring comes, and the whole country is full of flowers and birds. But in the Giant's garden it is still winter. Snow and frost cover the ground, and the North Wind and Hail live there. "I cannot understand why spring is so late," says the Giant.

One morning, he hears beautiful music. Some children have crept in through a small hole in the wall, and spring has come with them. Only in one corner is it still winter. A small boy is too small to climb into the tree. The Giant feels sorry. "How selfish I was!" he says. He helps the boy into the tree and takes down the wall.

The boy kisses him. The Giant loves the children, but he never sees that little boy again. Years later, the old Giant sees him under a tree with white blossoms. The boy shows him wounds in his hands and says, "You let me play in your garden. Today you will come with me to my garden, which is Paradise."

That afternoon, the children find the Giant dead under the tree, covered in white blossoms.`,
      },
    ],
  },
];
