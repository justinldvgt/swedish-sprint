import { b2GrammarTopics } from "./grammar-b2";

export { b2GrammarTopics };

export type Question = {
  prompt: string;
  /** The first option is the correct one; the screen shuffles them. */
  options: string[];
  why: string;
};

export type GrammarTopic = {
  id: string;
  title: string;
  summary: string;
  rules: string[];
  examples: { sv: string; en: string }[];
  questions: Question[];
};

export const b1GrammarTopics: GrammarTopic[] = [
  {
    id: "v2",
    title: "Verb in second place",
    summary: "When a sentence starts with anything other than the subject, verb and subject swap.",
    rules: [
      "In a main clause the verb is always the second element.",
      "Start with a time, a place or an object, and the subject moves behind the verb.",
      "A whole subordinate clause in first position counts as one element too.",
    ],
    examples: [
      { sv: "Jag åker till Malmö i morgon.", en: "I'm going to Malmö tomorrow." },
      { sv: "I morgon åker jag till Malmö.", en: "Tomorrow I'm going to Malmö." },
      { sv: "När jag kom hem, lagade han middag.", en: "When I came home, he was cooking dinner." },
    ],
    questions: [
      { prompt: "I morgon ___ till Malmö.", options: ["åker jag", "jag åker"], why: "\"I morgon\" takes first place, so the verb comes next." },
      { prompt: "På helgerna ___ ofta fotboll.", options: ["spelar vi", "vi spelar"], why: "A time expression first means verb before subject." },
      { prompt: "Tyvärr ___ inte komma.", options: ["kan jag", "jag kan"], why: "\"Tyvärr\" fills the first position." },
      { prompt: "Den här boken ___ redan.", options: ["har jag läst", "jag har läst"], why: "The object is first, so \"har\" comes second." },
      { prompt: "När jag kom hem, ___ middag.", options: ["lagade han", "han lagade"], why: "The whole \"när\" clause is element one." },
      { prompt: "Efter jobbet ___ gå och handla.", options: ["brukar vi", "vi brukar"], why: "\"Efter jobbet\" is first, the verb \"brukar\" second." },
    ],
  },
  {
    id: "bisats",
    title: "Word order after att, eftersom, som",
    summary: "In a subordinate clause, words like inte and aldrig come before the verb.",
    rules: [
      "Main clause: verb, then inte. Jag kan inte komma.",
      "Subordinate clause: inte, then verb. …att jag inte kan komma.",
      "The same goes for aldrig, alltid, ofta, kanske and gärna.",
    ],
    examples: [
      { sv: "Hon säger att hon inte kan komma.", en: "She says that she can't come." },
      { sv: "Det är en film som jag aldrig har sett.", en: "It's a film that I have never seen." },
    ],
    questions: [
      { prompt: "Hon säger att hon ___.", options: ["inte kan komma", "kan inte komma"], why: "After \"att\", inte goes before the verb." },
      { prompt: "Jag stannar hemma eftersom jag ___ bra.", options: ["inte mår", "mår inte"], why: "\"Eftersom\" starts a subordinate clause." },
      { prompt: "Det är en film som jag ___.", options: ["aldrig har sett", "har aldrig sett"], why: "In a \"som\" clause, aldrig comes before \"har\"." },
      { prompt: "Han frågade om jag ___ kaffe.", options: ["alltid dricker", "dricker alltid"], why: "\"Om\" (whether) starts a subordinate clause." },
      { prompt: "Jag ___ kaffe på kvällen.", options: ["dricker inte", "inte dricker"], why: "This is a main clause, so the verb comes first." },
      { prompt: "Vi åker även om det ___.", options: ["kanske regnar", "regnar kanske"], why: "\"Även om\" starts a subordinate clause." },
    ],
  },
  {
    id: "definite",
    title: "The definite form",
    summary: "\"The\" is an ending in Swedish, and with an adjective you need it twice.",
    rules: [
      "en bil → bilen, ett hus → huset, plural: bilarna, husen.",
      "With an adjective: den/det/de + adjective ending in -a + definite noun. Den röda bilen.",
      "After min, din, hans or a genitive -s, the noun has no ending: min nya bil.",
    ],
    examples: [
      { sv: "Vi bor i det stora huset.", en: "We live in the big house." },
      { sv: "Mina grannar är snälla.", en: "My neighbours are kind." },
    ],
    questions: [
      { prompt: "Jag gillar ___. (the red car)", options: ["den röda bilen", "den röd bilen", "röda bil"], why: "den + röda + bilen: double definiteness." },
      { prompt: "Var är ___? (the children)", options: ["barnen", "barnet", "barnarna"], why: "ett barn, plural barn, definite plural barnen." },
      { prompt: "Vi bor i ___. (the big house)", options: ["det stora huset", "den stora huset", "det stor hus"], why: "Hus is an ett-word, so det." },
      { prompt: "___ är snälla. (my neighbours)", options: ["Mina grannar", "Mina grannarna", "Min grannar"], why: "No definite ending after a possessive." },
      { prompt: "Hon köpte ___. (the new shoes)", options: ["de nya skorna", "det nya skorna", "de ny skor"], why: "Plural takes de." },
      { prompt: "___ är nytt. (the house)", options: ["Huset", "Husen", "Det hus"], why: "ett hus → huset." },
    ],
  },
  {
    id: "adjectives",
    title: "Adjective endings",
    summary: "Adjectives follow the noun: en stor, ett stort, flera stora.",
    rules: [
      "En-words: no ending. En lång dag.",
      "Ett-words: add -t. Ett långt möte.",
      "Plural and definite: add -a. Långa dagar, mitt nya rum.",
    ],
    examples: [
      { sv: "Huset är stort.", en: "The house is big." },
      { sv: "Barnen är trötta.", en: "The children are tired." },
    ],
    questions: [
      { prompt: "Ett ___ äpple.", options: ["rött", "röd", "röda"], why: "Äpple is an ett-word: röd → rött." },
      { prompt: "Huset är ___.", options: ["stort", "stor", "stora"], why: "The adjective still follows huset (ett)." },
      { prompt: "Två ___ koppar.", options: ["fina", "fin", "fint"], why: "Plural takes -a." },
      { prompt: "En ___ dag.", options: ["lång", "långt", "långa"], why: "Dag is an en-word: no ending." },
      { prompt: "Barnen är ___.", options: ["trötta", "trött", "tröttar"], why: "Barnen is plural." },
      { prompt: "Mitt ___ rum.", options: ["nya", "nytt", "ny"], why: "After a possessive the adjective takes -a." },
    ],
  },
  {
    id: "past",
    title: "Did or have done",
    summary: "Preteritum for a finished time, perfekt when the time is open or unstated.",
    rules: [
      "Preteritum with i går, förra året, 2019, när jag var liten.",
      "Perfekt (har + supine) with redan, någonsin, aldrig, sedan, or no time at all.",
    ],
    examples: [
      { sv: "I går såg jag en bra film.", en: "Yesterday I saw a good film." },
      { sv: "Jag har bott här sedan 2022.", en: "I have lived here since 2022." },
    ],
    questions: [
      { prompt: "I går ___ jag en bra film.", options: ["såg", "har sett", "ser"], why: "\"I går\" is a finished time." },
      { prompt: "Jag ___ i Sverige sedan 2022.", options: ["har bott", "bodde", "hade bo"], why: "It started then and is still true." },
      { prompt: "Har du någonsin ___ surströmming?", options: ["ätit", "åt", "äta"], why: "After har you need the supine: ätit." },
      { prompt: "Förra året ___ vi till Norge.", options: ["åkte", "har åkt", "åker"], why: "\"Förra året\" is a finished time." },
      { prompt: "Hon har redan ___.", options: ["gått", "gick", "går"], why: "har + supine: gått." },
      { prompt: "När jag var liten ___ jag i Tyskland.", options: ["bodde", "har bott", "bor"], why: "That period is over." },
    ],
  },
  {
    id: "sin",
    title: "Sin, sitt, sina",
    summary: "Use sin when the owner is the subject of the same clause.",
    rules: [
      "Anna älskar sin man: her own husband.",
      "Anna älskar hennes man: another woman's husband.",
      "Sin can never be part of the subject itself: Maria och hennes syster bor i Lund.",
    ],
    examples: [
      { sv: "Han tog sitt paraply och gick.", en: "He took his (own) umbrella and left." },
      { sv: "De sålde sitt hus.", en: "They sold their (own) house." },
    ],
    questions: [
      { prompt: "Anna älskar ___ man. (her own)", options: ["sin", "hennes", "sitt"], why: "The owner is the subject, and man is an en-word." },
      { prompt: "Erik pratar med Lisa. Han gillar ___ humor. (Lisa's)", options: ["hennes", "sin", "sitt"], why: "The owner is not the subject \"han\"." },
      { prompt: "Barnen leker med ___ leksaker. (their own)", options: ["sina", "deras", "sin"], why: "Own things, plural: sina." },
      { prompt: "Han tog ___ paraply och gick. (his own)", options: ["sitt", "sin", "hans"], why: "Paraply is an ett-word." },
      { prompt: "Maria och ___ syster bor i Lund.", options: ["hennes", "sin", "sina"], why: "Sin can't stand inside the subject." },
      { prompt: "De sålde ___ hus. (their own)", options: ["sitt", "deras", "sina"], why: "One house (ett hus) that they own themselves." },
    ],
  },
  {
    id: "time",
    title: "Time prepositions",
    summary: "I, om, på and för … sedan each answer a different question.",
    rules: [
      "How long? i: Jag har bott här i två år.",
      "How long not? på: Jag har inte sett honom på länge.",
      "When, looking ahead? om: Vi ses om en vecka.",
      "When, looking back? för … sedan: för tre år sedan.",
      "How long did it take? på: Han läste boken på två dagar.",
    ],
    examples: [
      { sv: "Hon flyttade hit för tre år sedan.", en: "She moved here three years ago." },
      { sv: "På måndag börjar kursen.", en: "The course starts on Monday." },
    ],
    questions: [
      { prompt: "Jag har studerat svenska ___ två år.", options: ["i", "på", "om"], why: "Duration: i." },
      { prompt: "Vi ses ___ en vecka. (a week from now)", options: ["om", "i", "för"], why: "Looking ahead: om." },
      { prompt: "Hon flyttade hit ___ tre år sedan.", options: ["för", "om", "i"], why: "\"Ago\" is för … sedan." },
      { prompt: "Jag har inte sett honom ___ flera månader.", options: ["på", "i", "om"], why: "Duration in a negative sentence: på." },
      { prompt: "Han läste boken ___ två dagar. (it took him two days)", options: ["på", "i", "om"], why: "Time needed to finish: på." },
      { prompt: "___ måndag börjar kursen.", options: ["På", "I", "Om"], why: "Days of the week take på." },
    ],
  },
  {
    id: "passive",
    title: "The s-passive",
    summary: "Add -s to the verb when who did it doesn't matter.",
    rules: [
      "Present: -r becomes -s. serverar → serveras.",
      "Past: add -s. byggde → byggdes.",
      "After har: add -s to the supine. har skickat → har skickats.",
      "After måste, kan, ska: infinitive + s. måste lagas.",
    ],
    examples: [
      { sv: "Huset byggdes 1920.", en: "The house was built in 1920." },
      { sv: "Här talas svenska.", en: "Swedish is spoken here." },
    ],
    questions: [
      { prompt: "Huset ___ 1920.", options: ["byggdes", "byggde", "bygger"], why: "Past passive: byggde + s." },
      { prompt: "Middagen ___ klockan sju.", options: ["serveras", "serverar", "servera"], why: "Present passive: serverar → serveras." },
      { prompt: "Brevet har ___.", options: ["skickats", "skickat", "skickas"], why: "After har: supine + s." },
      { prompt: "Bilen måste ___.", options: ["lagas", "laga", "lagar"], why: "After måste: infinitive + s." },
      { prompt: "Här ___ svenska.", options: ["talas", "talar", "tala"], why: "Nobody in particular speaks it: passive." },
      { prompt: "Dörren ___ av vakten varje kväll.", options: ["låses", "låser", "låst"], why: "\"Av vakten\" names the doer of a passive." },
    ],
  },
];

export const grammarTopics: GrammarTopic[] = [...b1GrammarTopics, ...b2GrammarTopics];

export const grammarById: Map<string, GrammarTopic> = new Map(grammarTopics.map((t) => [t.id, t]));
