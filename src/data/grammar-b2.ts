import type { GrammarTopic } from "./grammar";

/** B1 → B2 grammar. Each topic belongs to one step of the path in `path.ts`. */
export const b2GrammarTopics: GrammarTopic[] = [
  {
    id: "partikelverb",
    title: "Particle verbs",
    summary: "A small stressed word after the verb changes its meaning: känna igen, skjuta upp, hälsa på.",
    rules: [
      "The particle carries the stress: hälsa PÅ means visit, HÄLSA på means greet.",
      "In a main clause, inte and a swapped subject go between verb and particle: Jag känner inte igen honom.",
      "The object comes after the particle: Hon slog upp boken.",
      "As a participle, the particle moves to the front and joins the verb: en uppskjuten resa.",
    ],
    examples: [
      { sv: "Jag känner inte igen honom.", en: "I don't recognise him." },
      { sv: "Vi måste skjuta upp mötet.", en: "We have to postpone the meeting." },
      { sv: "Kom du ihåg att låsa dörren?", en: "Did you remember to lock the door?" },
    ],
    questions: [
      { prompt: "Jag ___ honom.", options: ["känner inte igen", "känner igen inte", "inte känner igen"], why: "In a main clause inte goes between the verb and its particle." },
      { prompt: "Hon ___ och började läsa.", options: ["slog upp boken", "slog boken upp", "uppslog boken"], why: "The object follows the particle." },
      { prompt: "Vi måste ___ mötet till fredag. (postpone)", options: ["skjuta upp", "skjuta av", "skjuta in"], why: "skjuta upp = postpone." },
      { prompt: "Han sa att han ___ henne.", options: ["inte kände igen", "kände inte igen", "kände igen inte"], why: "After \"att\" it's a subordinate clause, so inte comes before the verb." },
      { prompt: "I går ___ mina gamla grannar. (visited)", options: ["hälsade jag på", "jag hälsade på", "hälsade på jag"], why: "\"I går\" is first, so the verb is second and the subject sits before the particle." },
      { prompt: "Resan är ___ till nästa år. (postponed)", options: ["uppskjuten", "skjuten upp", "uppskjutet"], why: "In the participle the particle joins the front, and resa is an en-word." },
    ],
  },
  {
    id: "utbrytning",
    title: "Det är … som: putting the spotlight on",
    summary: "Swedish highlights one part of a sentence with det är or det var, followed by som.",
    rules: [
      "Det + är/var + the highlighted part + som + the rest: Det var Anna som ringde.",
      "Är or var follows the tense of the rest: Det var i går vi träffades.",
      "Som is needed when you highlight the subject. Otherwise it can be dropped: Det är honom (som) jag letar efter.",
      "What follows som is a subordinate clause, so inte comes before the verb: Det är jag som inte förstår.",
      "Questions work the same way: Var det du som ringde? Vem var det som vann?",
    ],
    examples: [
      { sv: "Det var Anna som ringde.", en: "It was Anna who called." },
      { sv: "Det är i Lund hon bor, inte i Malmö.", en: "It's in Lund she lives, not in Malmö." },
    ],
    questions: [
      { prompt: "___ Anna som ringde i går.", options: ["Det var", "Det är", "Hon var"], why: "\"Ringde\" is past, so det var." },
      { prompt: "Det är jag som ___.", options: ["inte förstår", "förstår inte", "inte förstå"], why: "After som, inte comes before the verb." },
      { prompt: "Det är ___ jag letar efter.", options: ["honom", "han", "sin"], why: "He is the object of \"letar efter\", so the object form." },
      { prompt: "Vem var det ___ vann matchen?", options: ["som", "vem", "att"], why: "The highlighted part is the subject, so som is required." },
      { prompt: "Det var i Göteborg ___.", options: ["vi träffades", "träffades vi", "som träffades vi"], why: "No verb-subject swap after the highlighted part." },
      { prompt: "Det är inte pengarna ___ är problemet.", options: ["som", "vad", "det"], why: "Pengarna is the subject of \"är problemet\": som." },
    ],
  },
  {
    id: "particip",
    title: "Participles as adjectives",
    summary: "Verb forms that describe things: en stängd dörr, ett skrivet brev, en växande stad.",
    rules: [
      "Perfect participle: something has been done to it. It takes endings like an adjective: en stängd dörr, ett stängt fönster, stängda dörrar.",
      "Strong verbs end in -en, -et, -na: en skriven text, ett skrivet brev, skrivna brev.",
      "Present participle: it is doing it now. It ends in -ande or -ende and never changes: en växande stad, ett leende barn.",
      "After har you need the supine instead, which never changes: Jag har stängt dörren.",
    ],
    examples: [
      { sv: "Affären är stängd på söndagar.", en: "The shop is closed on Sundays." },
      { sv: "Det var en spännande film.", en: "It was an exciting film." },
      { sv: "Brevet är skrivet för hand.", en: "The letter is written by hand." },
    ],
    questions: [
      { prompt: "Fönstret är ___.", options: ["stängt", "stängd", "stängda"], why: "Fönster is an ett-word." },
      { prompt: "Alla biljetter är ___.", options: ["sålda", "såld", "sålt"], why: "Plural takes -a." },
      { prompt: "Det var en ___ film. (exciting)", options: ["spännande", "spänd", "spännanda"], why: "The present participle never changes. Spänd means tense." },
      { prompt: "Brevet är ___ för hand.", options: ["skrivet", "skriven", "skrivit"], why: "Ett brev → skrivet. Skrivit is the supine, used after har." },
      { prompt: "Hon hittade sin ___ plånbok. (stolen)", options: ["stulna", "stulen", "stulit"], why: "After a possessive the participle takes the definite form, like any adjective." },
      { prompt: "Jag har ___ dörren.", options: ["stängt", "stängd", "stängda"], why: "After har: the supine, which never changes." },
    ],
  },
  {
    id: "relativ",
    title: "Vars, vilket, där and dit",
    summary: "Beyond som: vars for whose, vilket for a whole clause, där and dit for places.",
    rules: [
      "Som points back to a person or thing: Boken som jag läser är bra.",
      "Vars means whose: Jag har en vän vars bror bor i Kiruna.",
      "Vilket points back to the whole clause before it: Han kom för sent, vilket irriterade alla.",
      "Där is where something is, dit is where something goes: staden där jag bor, staden dit vi åker.",
      "With som, a preposition goes to the end: huset som jag bor i.",
    ],
    examples: [
      { sv: "Hon fick jobbet, vilket gjorde henne glad.", en: "She got the job, which made her happy." },
      { sv: "Det är en författare vars böcker jag älskar.", en: "That's an author whose books I love." },
    ],
    questions: [
      { prompt: "Jag har en granne ___ hund skäller hela natten.", options: ["vars", "som", "vilket"], why: "The neighbour's dog: whose = vars." },
      { prompt: "Han klarade provet, ___ förvånade alla.", options: ["vilket", "som", "vars"], why: "What surprised everyone is the whole clause before the comma." },
      { prompt: "Det här är staden ___ jag växte upp.", options: ["där", "dit", "som"], why: "A place where something happened: där." },
      { prompt: "Det är ett land ___ jag gärna vill resa.", options: ["dit", "där", "vars"], why: "Travelling to a place is direction: dit." },
      { prompt: "Det här är huset ___ jag bor i.", options: ["som", "där", "vars"], why: "The preposition i at the end needs som." },
      { prompt: "Hon pratar om en film ___ jag inte har sett.", options: ["som", "vars", "där"], why: "The film is the object of \"har sett\": som." },
    ],
  },
  {
    id: "konditionalis",
    title: "If I had … I would have",
    summary: "Talk about what would happen, or would have happened, if things were different.",
    rules: [
      "Imagined now or later: om + past, skulle + infinitive. Om jag hade tid, skulle jag följa med.",
      "Too late to change: om + hade + supine, skulle ha + supine. Om jag hade vetat det, skulle jag ha ringt.",
      "The om-clause counts as the first element, so the main clause starts with its verb: …, skulle jag ha ringt.",
      "You can drop om and start with the verb: Hade jag vetat det, skulle jag ha ringt.",
      "Vore is a common alternative to skulle vara: Det vore roligt.",
    ],
    examples: [
      { sv: "Om jag vore du, skulle jag säga ja.", en: "If I were you, I would say yes." },
      { sv: "Hade vi gått tidigare, skulle vi ha hunnit med tåget.", en: "Had we left earlier, we would have caught the train." },
    ],
    questions: [
      { prompt: "Om jag ___ mer tid, skulle jag läsa fler böcker.", options: ["hade", "har", "haft"], why: "Imagined situation now: om + past." },
      { prompt: "Om jag hade vetat det, ___.", options: ["skulle jag ha ringt", "jag skulle ha ringt", "skulle jag ringt ha"], why: "The om-clause is first, so the verb skulle comes next." },
      { prompt: "Om vi hade ___ tidigare, skulle vi ha hunnit.", options: ["gått", "gick", "gå"], why: "After hade: the supine." },
      { prompt: "___ jag vetat det, skulle jag ha stannat hemma.", options: ["Hade", "Om", "Skulle"], why: "Without om, the clause starts with hade." },
      { prompt: "Det ___ roligt om du kunde komma.", options: ["vore", "varit", "vara"], why: "Vore = skulle vara." },
      { prompt: "Om hon inte hade hjälpt mig, skulle jag aldrig ___ det.", options: ["ha klarat", "klarade", "har klarat"], why: "Too late to change: skulle ha + supine." },
    ],
  },
  {
    id: "sambandsord",
    title: "Paired connectors",
    summary: "Ju … desto, både … och, varken … eller: pairs that make an argument sound structured.",
    rules: [
      "Ju + comparative, desto + comparative. After desto the verb comes before the subject: Ju mer jag läser, desto mer förstår jag.",
      "Både … och = both … and. Antingen … eller = either … or. Varken … eller = neither … nor.",
      "Varken is already negative, so no inte: Jag dricker varken kaffe eller te.",
      "Inte bara … utan också = not only … but also. After a negation, \"but\" is utan, not men.",
      "Dels … dels gives two reasons: Dels är det dyrt, dels tar det tid.",
    ],
    examples: [
      { sv: "Ju tidigare vi åker, desto bättre.", en: "The earlier we leave, the better." },
      { sv: "Hon talar inte bara svenska utan också finska.", en: "She speaks not only Swedish but also Finnish." },
    ],
    questions: [
      { prompt: "Ju mer jag övar, desto bättre ___.", options: ["blir jag", "jag blir"], why: "After desto + comparative, the verb comes before the subject." },
      { prompt: "Jag dricker ___ kaffe eller te. (neither)", options: ["varken", "både", "inte varken"], why: "Varken … eller, without inte." },
      { prompt: "Han är inte svensk ___ norsk.", options: ["utan", "men", "eller"], why: "After a negation, \"but rather\" is utan." },
      { prompt: "Du kan ___ ta bussen eller cykla. (either)", options: ["antingen", "varken", "dels"], why: "Antingen … eller = either … or." },
      { prompt: "Hon talar ___ svenska och finska flytande.", options: ["både", "antingen", "varken"], why: "Både … och = both … and." },
      { prompt: "Ju äldre man blir, ___ snabbare går tiden.", options: ["desto", "mer", "än"], why: "Ju … desto." },
    ],
  },
];
