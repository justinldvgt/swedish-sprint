import { b2Themes } from "./words-b2";

export type Word = {
  id: string;
  sv: string;
  en: string;
  exampleSv: string;
  exampleEn: string;
  theme: string;
  level: "B1" | "B2";
};

export type WordRow = [sv: string, en: string, exampleSv: string, exampleEn: string];

const themes: Record<string, WordRow[]> = {
  Work: [
    ["en anställning", "a job, employment", "Hon fick en fast anställning efter sex månader.", "She got a permanent job after six months."],
    ["en erfarenhet", "an experience", "Jag har lång erfarenhet av kundservice.", "I have long experience in customer service."],
    ["att ansöka", "to apply", "Jag ska ansöka om jobbet i morgon.", "I'm going to apply for the job tomorrow."],
    ["en lön", "a salary", "Lönen betalas ut den tjugofemte varje månad.", "The salary is paid on the twenty-fifth of every month."],
    ["att föreslå", "to suggest", "Kan du föreslå en bättre lösning?", "Can you suggest a better solution?"],
    ["ett ansvar", "a responsibility", "Hon tar stort ansvar för projektet.", "She takes great responsibility for the project."],
    ["att utveckla", "to develop", "Företaget vill utveckla nya produkter.", "The company wants to develop new products."],
    ["en möjlighet", "an opportunity", "Det här är en fantastisk möjlighet för dig.", "This is a fantastic opportunity for you."],
    ["att säga upp sig", "to resign", "Han sa upp sig för att börja studera.", "He resigned in order to start studying."],
    ["en arbetsgivare", "an employer", "Min arbetsgivare betalar för kursen.", "My employer pays for the course."],
    ["att erbjuda", "to offer", "Hotellet erbjuder gratis frukost.", "The hotel offers free breakfast."],
    ["att kräva", "to require, to demand", "Jobbet kräver goda kunskaper i svenska.", "The job requires good knowledge of Swedish."],
  ],
  Society: [
    ["ett samhälle", "a society", "Vi lever i ett samhälle som förändras snabbt.", "We live in a society that is changing fast."],
    ["en myndighet", "a government agency", "Du måste kontakta myndigheten själv.", "You have to contact the agency yourself."],
    ["en skatt", "a tax", "Alla som arbetar betalar skatt.", "Everyone who works pays tax."],
    ["att rösta", "to vote", "Många unga röstade i valet.", "Many young people voted in the election."],
    ["ett val", "an election, a choice", "Nästa val hålls om två år.", "The next election is held in two years."],
    ["en regering", "a government", "Regeringen presenterade ett nytt förslag.", "The government presented a new proposal."],
    ["en lag", "a law", "Den nya lagen gäller från januari.", "The new law applies from January."],
    ["en rättighet", "a right", "Att gå i skolan är en rättighet för alla barn.", "Going to school is a right for all children."],
    ["att påverka", "to influence, to affect", "Vädret påverkar mitt humör.", "The weather affects my mood."],
    ["en förändring", "a change", "Det har skett en stor förändring här.", "A big change has taken place here."],
    ["jämställdhet", "gender equality", "Jämställdhet är en viktig fråga i Sverige.", "Gender equality is an important issue in Sweden."],
    ["en invånare", "an inhabitant", "Staden har ungefär hundra tusen invånare.", "The city has about a hundred thousand inhabitants."],
  ],
  Feelings: [
    ["att uppskatta", "to appreciate", "Jag uppskattar verkligen din hjälp.", "I really appreciate your help."],
    ["besviken", "disappointed", "Hon blev besviken när konserten ställdes in.", "She was disappointed when the concert was cancelled."],
    ["orolig", "worried", "Jag är orolig för provet i morgon.", "I'm worried about the test tomorrow."],
    ["stolt", "proud", "Föräldrarna är stolta över sin dotter.", "The parents are proud of their daughter."],
    ["att hålla med", "to agree", "Jag håller med dig om det.", "I agree with you about that."],
    ["en åsikt", "an opinion", "Vi har olika åsikter om filmen.", "We have different opinions about the film."],
    ["att ångra", "to regret", "Jag ångrar att jag inte ringde henne.", "I regret that I didn't call her."],
    ["nöjd", "satisfied, pleased", "Kunden var mycket nöjd med servicen.", "The customer was very pleased with the service."],
    ["att lita på", "to trust", "Du kan lita på mig.", "You can trust me."],
    ["förvånad", "surprised", "Jag blev förvånad över resultatet.", "I was surprised by the result."],
    ["att klaga", "to complain", "Grannarna klagade på ljudet.", "The neighbours complained about the noise."],
    ["avundsjuk", "jealous, envious", "Han är avundsjuk på sin brors nya bil.", "He is envious of his brother's new car."],
    ["att längta efter", "to long for", "Jag längtar efter sommaren.", "I'm longing for summer."],
  ],
  "Everyday life": [
    ["en hyra", "a rent", "Hyran har höjts med fem procent.", "The rent has been raised by five percent."],
    ["ett hushåll", "a household", "Vårt hushåll består av fyra personer.", "Our household consists of four people."],
    ["att laga", "to repair, to cook", "Kan du laga min cykel?", "Can you repair my bike?"],
    ["en vana", "a habit", "Det är en dålig vana att äta sent.", "It's a bad habit to eat late."],
    ["att hinna", "to have time to, to make it", "Jag hinner inte äta frukost i dag.", "I don't have time to eat breakfast today."],
    ["att orka", "to have the energy to", "Jag orkar inte gå ut i kväll.", "I don't have the energy to go out tonight."],
    ["att låna", "to borrow, to lend", "Får jag låna din laddare?", "May I borrow your charger?"],
    ["en räkning", "a bill", "Jag måste betala räkningen före fredag.", "I have to pay the bill before Friday."],
    ["att slänga", "to throw away", "Släng inte flaskan, vi kan panta den.", "Don't throw the bottle away, we can return it for the deposit."],
    ["bekväm", "comfortable", "Soffan är gammal men väldigt bekväm.", "The sofa is old but very comfortable."],
    ["att bestämma sig", "to make up one's mind", "Har du bestämt dig än?", "Have you made up your mind yet?"],
    ["ett ärende", "an errand", "Jag har några ärenden på stan.", "I have a few errands in town."],
  ],
  "Nature and climate": [
    ["en miljö", "an environment", "Vi måste ta hand om miljön.", "We have to take care of the environment."],
    ["ett klimat", "a climate", "Klimatet blir varmare för varje år.", "The climate gets warmer every year."],
    ["att återvinna", "to recycle", "I Sverige återvinner man nästan alla burkar.", "In Sweden almost all cans are recycled."],
    ["hållbar", "sustainable", "Tåget är ett mer hållbart sätt att resa.", "The train is a more sustainable way to travel."],
    ["ett utsläpp", "an emission", "Utsläppen från trafiken måste minska.", "Emissions from traffic have to go down."],
    ["att skydda", "to protect", "Lagen ska skydda hotade djur.", "The law is meant to protect endangered animals."],
    ["en årstid", "a season", "Hösten är min favoritårstid.", "Autumn is my favourite season."],
    ["allemansrätten", "the right of public access", "Tack vare allemansrätten får man tälta i naturen.", "Thanks to the right of public access you may camp in nature."],
    ["en förorening", "pollution, a pollutant", "Föroreningarna i luften är ett stort problem.", "The pollutants in the air are a big problem."],
    ["att minska", "to decrease, to reduce", "Vi försöker minska vår elförbrukning.", "We are trying to reduce our electricity use."],
    ["att öka", "to increase", "Priserna har ökat mycket i år.", "Prices have increased a lot this year."],
    ["en skog", "a forest", "Vi plockade svamp i skogen i går.", "We picked mushrooms in the forest yesterday."],
  ],
  Health: [
    ["en hälsa", "health", "Sömn är viktig för hälsan.", "Sleep is important for your health."],
    ["att må", "to feel (well or unwell)", "Hur mår du i dag?", "How are you feeling today?"],
    ["en förkylning", "a cold", "Jag har haft en förkylning i en vecka.", "I have had a cold for a week."],
    ["ett recept", "a prescription, a recipe", "Läkaren skrev ut ett recept på antibiotika.", "The doctor wrote a prescription for antibiotics."],
    ["en vårdcentral", "a health centre", "Ring vårdcentralen om febern inte går ner.", "Call the health centre if the fever doesn't go down."],
    ["utmattad", "exhausted", "Efter loppet var jag helt utmattad.", "After the race I was completely exhausted."],
    ["en smärta", "a pain", "Smärtan försvann efter några dagar.", "The pain disappeared after a few days."],
    ["att vila", "to rest", "Du behöver vila ordentligt i helgen.", "You need to rest properly this weekend."],
    ["frisk", "healthy, well", "Barnen är friska igen.", "The children are well again."],
    ["att undvika", "to avoid", "Försök att undvika socker på kvällen.", "Try to avoid sugar in the evening."],
  ],
  "Linking words": [
    ["dessutom", "moreover, besides", "Lägenheten är billig. Dessutom ligger den centralt.", "The flat is cheap. Besides, it's centrally located."],
    ["däremot", "on the other hand", "Jag gillar kaffe. Te dricker jag däremot aldrig.", "I like coffee. Tea, on the other hand, I never drink."],
    ["trots att", "although", "Hon gick till jobbet trots att hon var sjuk.", "She went to work although she was ill."],
    ["eftersom", "because, since", "Vi stannade hemma eftersom det regnade.", "We stayed at home because it was raining."],
    ["därför", "therefore, that's why", "Bussen var sen. Därför missade jag mötet.", "The bus was late. That's why I missed the meeting."],
    ["även om", "even if, even though", "Jag går ut även om det snöar.", "I'm going out even if it snows."],
    ["nämligen", "you see, namely", "Jag kan inte komma. Jag ska nämligen jobba.", "I can't come. I'm working, you see."],
    ["annars", "otherwise", "Skynda dig, annars missar vi tåget.", "Hurry up, otherwise we'll miss the train."],
    ["ändå", "anyway, still", "Det var dyrt, men jag köpte det ändå.", "It was expensive, but I bought it anyway."],
    ["medan", "while", "Han lagade mat medan hon dukade bordet.", "He cooked while she set the table."],
    ["så länge", "as long as", "Du får stanna så länge du vill.", "You may stay as long as you want."],
    ["till exempel", "for example", "Jag gillar nordiska städer, till exempel Stockholm.", "I like Nordic cities, for example Stockholm."],
  ],
  "Key verbs": [
    ["att förklara", "to explain", "Kan du förklara vad ordet betyder?", "Can you explain what the word means?"],
    ["att bero på", "to depend on", "Det beror på vädret.", "It depends on the weather."],
    ["att verka", "to seem", "Hon verkar trött i dag.", "She seems tired today."],
    ["att märka", "to notice", "Jag märkte inte att du kom in.", "I didn't notice that you came in."],
    ["att jämföra", "to compare", "Det är svårt att jämföra de två städerna.", "It's hard to compare the two cities."],
    ["att lyckas", "to succeed", "Till slut lyckades vi hitta nyckeln.", "In the end we managed to find the key."],
    ["att misslyckas", "to fail", "Planen misslyckades helt.", "The plan failed completely."],
    ["att upptäcka", "to discover", "Jag upptäckte ett mysigt kafé i närheten.", "I discovered a cosy café nearby."],
    ["att fortsätta", "to continue", "Vi fortsätter lektionen efter pausen.", "We'll continue the lesson after the break."],
    ["att skilja sig", "to differ, to get divorced", "Svenskan skiljer sig från tyskan på många sätt.", "Swedish differs from German in many ways."],
    ["att tillhöra", "to belong to", "Vem tillhör den här väskan?", "Who does this bag belong to?"],
    ["att flytta", "to move (house)", "Vi ska flytta till Göteborg i höst.", "We're moving to Gothenburg this autumn."],
  ],
};

function toWords(source: Record<string, WordRow[]>, level: Word["level"]): Word[][] {
  return Object.entries(source).map(([theme, rows]) =>
    rows.map(
      ([sv, en, exampleSv, exampleEn]): Word => ({ id: sv, sv, en, exampleSv, exampleEn, theme, level }),
    ),
  );
}

// Interleave the B1 themes so each practice round mixes topics.
const perTheme = toWords(themes, "B1");
const longest = Math.max(...perTheme.map((list) => list.length));

export const b1Words: Word[] = Array.from({ length: longest }, (_, i) =>
  perTheme.flatMap((list) => {
    const word = list[i];
    return word ? [word] : [];
  }),
).flat();

// B2 words stay grouped by theme: each theme is one step of the B1 → B2 path.
export const b2Words: Word[] = toWords(b2Themes, "B2").flat();

export const words: Word[] = [...b1Words, ...b2Words];

export const wordIds: string[] = words.map((w) => w.id);
export const wordById: Map<string, Word> = new Map(words.map((w) => [w.id, w]));

export const wordIdsByTheme: Map<string, string[]> = new Map();
for (const word of words) {
  wordIdsByTheme.set(word.theme, [...(wordIdsByTheme.get(word.theme) ?? []), word.id]);
}
