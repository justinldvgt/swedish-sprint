import type { Question } from "./grammar";
import { b2Readings } from "./readings-b2";

export { b2Readings };

export type Reading = {
  id: string;
  title: string;
  level: string;
  minutes: number;
  paragraphs: string[];
  glossary: [sv: string, en: string][];
  questions: Question[];
};

export const b1Readings: Reading[] = [
  {
    id: "fika",
    title: "Fika – mer än en kaffepaus",
    level: "A2+",
    minutes: 2,
    paragraphs: [
      "I Sverige är fika mycket mer än att bara dricka kaffe. Det är en paus då man sätter sig ner tillsammans med kollegor, vänner eller familj. På många arbetsplatser fikar man två gånger om dagen, ofta klockan tio och klockan tre. Till kaffet äter man gärna något sött, till exempel en kanelbulle eller en kaka.",
      "Många svenskar tycker att fikat är viktigt för stämningen på jobbet. Under pausen pratar man inte bara om arbete, utan också om vardagliga saker som helgens planer eller vädret. Forskare menar att korta pauser gör att man orkar mer och arbetar bättre resten av dagen.",
      "Om en svensk frågar ”Ska vi ta en fika?” är det därför ett bra tecken. Det betyder att personen vill lära känna dig bättre.",
    ],
    glossary: [
      ["en stämning", "an atmosphere"],
      ["vardaglig", "everyday"],
      ["en forskare", "a researcher"],
      ["ett tecken", "a sign"],
      ["att lära känna", "to get to know"],
    ],
    questions: [
      { prompt: "How often do many workplaces have fika?", options: ["Twice a day", "Once a week", "Only on Fridays"], why: "”…fikar man två gånger om dagen.”" },
      { prompt: "Why do many Swedes find fika important?", options: ["It's good for the mood at work", "It saves money", "The law requires it"], why: "”…viktigt för stämningen på jobbet.”" },
      { prompt: "What does an invitation to fika usually mean?", options: ["The person wants to get to know you", "The person is hungry", "The person wants to talk about work"], why: "”…personen vill lära känna dig bättre.”" },
    ],
  },
  {
    id: "bostad",
    title: "Att hitta bostad i Stockholm",
    level: "B1",
    minutes: 2,
    paragraphs: [
      "Att hitta en lägenhet i Stockholm kan vara svårt. Många står i bostadskö i flera år innan de får ett förstahandskontrakt. Därför hyr många unga i andra hand, vilket ofta är dyrare och mindre tryggt.",
      "Sara flyttade till Stockholm för två år sedan för att börja ett nytt jobb. Först bodde hon hos en vän, eftersom hon inte hittade något eget. Efter tre månader fick hon hyra ett litet rum i en lägenhet som hon delade med två andra. ”Det var trångt, men vi hade roligt”, säger hon.",
      "Nu har Sara äntligen fått en egen etta i en förort. Resan till jobbet tar fyrtio minuter, men hon är nöjd ändå. ”Det viktigaste är att jag kan stanna så länge jag vill”, säger hon.",
    ],
    glossary: [
      ["en bostadskö", "a housing queue"],
      ["ett förstahandskontrakt", "a lease in your own name"],
      ["i andra hand", "as a sublet"],
      ["trygg", "secure"],
      ["trång", "cramped"],
      ["en etta", "a one-room flat"],
      ["en förort", "a suburb"],
    ],
    questions: [
      { prompt: "Why do many young people sublet?", options: ["The queue for a lease of their own takes years", "Subletting is cheaper", "They prefer sharing"], why: "”Många står i bostadskö i flera år…”" },
      { prompt: "Where did Sara live first?", options: ["At a friend's place", "In a hotel", "In a flat of her own"], why: "”Först bodde hon hos en vän.”" },
      { prompt: "How does Sara feel about her flat now?", options: ["Pleased, despite the commute", "Disappointed by the commute", "Worried she has to move"], why: "”…men hon är nöjd ändå.”" },
    ],
  },
  {
    id: "allemansratten",
    title: "Allemansrätten",
    level: "B1",
    minutes: 3,
    paragraphs: [
      "Allemansrätten är en gammal svensk tradition som ger alla rätt att vara i naturen. Man får gå, cykla och åka skidor nästan överallt, även på mark som någon annan äger. Man får också tälta en natt eller två och plocka bär, svamp och blommor som inte är skyddade.",
      "Men rätten kommer med ansvar. Man brukar säga: ”Inte störa, inte förstöra.” Det betyder att man inte får gå för nära andras hus, lämna skräp eller skada träd och djur. Om man vill göra upp eld måste man vara mycket försiktig, och på sommaren är det ofta förbjudet på grund av risken för skogsbränder.",
      "Tack vare allemansrätten tillbringar många svenskar mycket tid utomhus. För många är skogen en plats där man kan vila och glömma stressen i vardagen.",
    ],
    glossary: [
      ["en mark", "land, ground"],
      ["att äga", "to own"],
      ["att tälta", "to camp in a tent"],
      ["att störa", "to disturb"],
      ["att förstöra", "to destroy"],
      ["skräp", "litter"],
      ["att göra upp eld", "to make a fire"],
      ["förbjuden", "forbidden"],
      ["att tillbringa", "to spend (time)"],
    ],
    questions: [
      { prompt: "What does allemansrätten let you do?", options: ["Camp for a night or two on someone else's land", "Pick any flower you like", "Walk through private gardens"], why: "”Man får också tälta en natt eller två…”" },
      { prompt: "What does ”Inte störa, inte förstöra” ask of you?", options: ["Don't disturb and don't destroy", "Don't camp and don't cycle", "Don't pick berries"], why: "störa = disturb, förstöra = destroy." },
      { prompt: "Why are fires often forbidden in summer?", options: ["Because of the risk of forest fires", "Because of the noise", "Because wood is protected"], why: "”…på grund av risken för skogsbränder.”" },
    ],
  },
  {
    id: "vana",
    title: "En ny vana",
    level: "B1+",
    minutes: 3,
    paragraphs: [
      "För ett år sedan bestämde sig Jonas för att sluta ta bilen till jobbet. Han hade länge känt sig trött och stressad, och dessutom hade bensinen blivit dyrare. I stället började han cykla de åtta kilometerna till kontoret.",
      "Den första veckan var jobbig. Det regnade nästan varje dag och han kom fram helt utmattad. Trots att han ville ge upp fortsatte han, eftersom han hade lovat sina kollegor att försöka i minst en månad.",
      "Efter några veckor märkte han en förändring. Han sov bättre, hade mer energi och blev sällan förkyld. Han upptäckte också nya delar av staden som han aldrig hade sett från bilen.",
      "I dag cyklar Jonas året runt, även om det snöar. ”Jag ångrar bara att jag inte började tidigare”, säger han.",
    ],
    glossary: [
      ["i stället", "instead"],
      ["jobbig", "tough, tiring"],
      ["att ge upp", "to give up"],
      ["att lova", "to promise"],
      ["sällan", "seldom"],
      ["året runt", "all year round"],
    ],
    questions: [
      { prompt: "Why did Jonas stop driving to work?", options: ["He felt tired and stressed, and petrol got more expensive", "His car broke down", "His office moved closer"], why: "”…trött och stressad, och dessutom hade bensinen blivit dyrare.”" },
      { prompt: "Why didn't he give up after the first week?", options: ["He had promised his colleagues to try for a month", "The weather improved", "He had sold his car"], why: "”…han hade lovat sina kollegor att försöka i minst en månad.”" },
      { prompt: "What does Jonas regret?", options: ["That he didn't start earlier", "That he cycles in the snow", "That he told his colleagues"], why: "”Jag ångrar bara att jag inte började tidigare.”" },
    ],
  },
];

export const readings: Reading[] = [...b1Readings, ...b2Readings];

export const readingById: Map<string, Reading> = new Map(readings.map((r) => [r.id, r]));
