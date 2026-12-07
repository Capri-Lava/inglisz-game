// Słówka z podręcznika (rozdziały: Człowiek, Życie rodzinne, Dom). Linia „## Nazwa” zaczyna rozdział. Format: angielski | polski | kategoria | * = podkreślone / trudne
const WORDS_RAW = `
## Człowiek
address|adres|dane
age|wiek|dane
citizen|obywatel|dane
citizenship|obywatelstwo|dane
date of birth|data urodzenia|dane
divorced|rozwiedziony|dane|*
educational background|wykształcenie|dane|*
female|kobieta, płeć żeńska|dane
first name|imię|dane
full name|imię i nazwisko|dane
job|zawód|dane
maiden name|nazwisko panieńskie|dane|*
male|mężczyzna, płeć męska|dane
marital status|stan cywilny|dane|*
married|żonaty, zamężna|dane
nationality|narodowość|dane
occupation|zawód|dane|*
place of birth|miejsce urodzenia|dane
profession|zawód|dane|*
separated|w separacji|dane|*
sex|płeć|dane
single|panna, kawaler|dane
surname|nazwisko|dane
widow|wdowa|dane|*
widower|wdowiec|dane|*
attractive|atrakcyjny, ładny|wyglad
average|przeciętny|wyglad|*
beautiful|piękny|wyglad
elegant|elegancki|wyglad
good-looking|atrakcyjny, ładny|wyglad
handsome|przystojny|wyglad
scruffy|niechlujny|wyglad|*
ugly|brzydki|wyglad
elderly|starszy (grzecznie)|wiek|*
middle-aged|w średnim wieku|wiek
old|stary|wiek
teenager|nastolatek|wiek
young|młody|wiek
bald|łysy|wlosy
curly|kręcony|wlosy
dark|ciemny|wlosy
fair|jasny|wlosy|*
ginger|rudy|wlosy|*
grey|siwy|wlosy
have a fringe|mieć grzywkę|wlosy|*
long|długi|wlosy
medium length|średniej długości|wlosy|*
short|krótki, niski|wlosy
straight|prosty|wlosy
thick|gęsty|wlosy
thin|cienki, rzadki, chudy|wlosy
wavy|falowany|wlosy
beard|broda, zarost|twarz
clean-shaven|gładko ogolony|twarz|*
ear|ucho|twarz
eye|oko|twarz
eyebrow|brew|twarz
face|twarz|twarz
freckle|pieg|twarz
pale|blady|twarz
tanned|opalony|twarz
arm|ramię|cialo
back|plecy|cialo
cheek|policzek|cialo
chest|klatka piersiowa|cialo|*
chin|broda|cialo|*
elbow|łokieć|cialo
eyelash|rzęsa|cialo
finger|palec u ręki|cialo
fingernail|paznokieć|cialo
fist|pięść|cialo
foot|stopa|cialo
forehead|czoło|cialo
hand|dłoń|cialo
head|głowa|cialo
heel|pięta|cialo
hip|biodro|cialo
knee|kolano|cialo
leg|noga|cialo
lips|wargi|cialo
mouth|usta|cialo
neck|szyja|cialo
nose|nos|cialo
shoulder|ramię|cialo
stomach|brzuch|cialo
throat|gardło|cialo
thumb|kciuk|cialo
toe|palec u nogi|cialo
tongue|język|cialo
tooth|ząb|cialo
athletic|wysportowany|budowa
average height|średniego wzrostu|budowa
fat|gruby|budowa
medium height|średniego wzrostu|budowa
overweight|otyły|budowa
skinny|bardzo chudy|budowa
slim|szczupły|budowa
tall|wysoki|budowa
well-built|dobrze zbudowany|budowa
bag|torba|ubrania
baggy|workowaty, luźny|ubrania
belt|pasek|ubrania
blouse|bluzka|ubrania
boots|buty zimowe|ubrania
bracelet|bransoletka|ubrania
briefcase|aktówka, teczka|ubrania
casual|codzienny|ubrania
chain|łańcuszek|ubrania
cheap|tani|ubrania
checked|w kratkę|ubrania
coat|płaszcz|ubrania
corduroy|sztruks|ubrania|*
cotton|bawełna, bawełniany|ubrania
denim|dżinsowy|ubrania
dress|sukienka|ubrania
earring|kolczyk|ubrania
expensive|drogi|ubrania
fashionable|modny|ubrania
flat shoes|buty na płaskim obcasie|ubrania
formal|elegancki, wyjściowy|ubrania
gloves|rękawiczki|ubrania
handbag|torebka|ubrania
hat|kapelusz, czapka|ubrania
high-heeled shoes|buty na wysokim obcasie|ubrania
jacket|marynarka, kurtka|ubrania
jeans|dżinsy|ubrania
jewellery|biżuteria|ubrania
leather|skóra, skórzany|ubrania
linen|len, lniany|ubrania|*
loose|luźny|ubrania|*
necklace|naszyjnik, kolia|ubrania
night dress|koszula nocna|ubrania|*
patterned|wzorzysty|ubrania|*
plain|gładki|ubrania|*
purse|portmonetka|ubrania
ring|pierścionek|ubrania
sandals|sandały|ubrania
scarf|szalik, apaszka|ubrania
shirt|koszula|ubrania
shoes|buty|ubrania
shorts|szorty, krótkie spodenki|ubrania
silk|jedwab, jedwabny|ubrania|*
sleeve|rękaw|ubrania|*
slipper|kapeć|ubrania
spotted|w kropki|ubrania|*
striped|w paski|ubrania
suede|zamsz, zamszowy|ubrania|*
suit|garnitur|ubrania
tie|krawat|ubrania
tight|obcisły, ciasny|ubrania|*
tights|rajstopy|ubrania|*
tracksuit|dres sportowy|ubrania|*
trainers|tenisówki|ubrania
trousers|spodnie|ubrania
T-shirt|podkoszulek|ubrania
umbrella|parasol|ubrania
wallet|portfel|ubrania
watch|zegarek na rękę|ubrania
wedding ring|obrączka|ubrania
wool|wełna|ubrania|*
woollen|wełniany|ubrania|*
absent-minded|roztargniony|charakter|*
accurate|dokładny|charakter|*
aggressive|agresywny|charakter
ambitious|ambitny|charakter
arrogant|arogancki|charakter
brave|odważny|charakter
calm|spokojny, opanowany|charakter
careless|niedbały|charakter
charming|czarujący|charakter|*
chatterbox|gaduła|charakter|*
cheeky|bezczelny|charakter|*
cheerful|pogodny, wesoły|charakter
clever|sprytny, mądry|charakter
conceited|zarozumiały|charakter|*
cruel|okrutny|charakter
disloyal|nielojalny|charakter
dishonest|nieuczciwy|charakter|*
friendly|przyjazny|charakter
unfriendly|nieprzyjazny|charakter
generous|szczodry, hojny|charakter|*
gentle|delikatny|charakter|*
gullible|łatwowierny|charakter|*
immature|niedojrzały|charakter
impatient|niecierpliwy|charakter
independent|niezależny|charakter|*
intelligent|inteligentny|charakter
jealous|zazdrosny|charakter
mature|dojrzały|charakter
mean|skąpy, złośliwy|charakter
modest|skromny|charakter|*
narrow-minded|ograniczony, nietolerancyjny|charakter|*
patient|cierpliwy|charakter
polite|grzeczny, uprzejmy|charakter
quiet|cichy|charakter
reliable|niezawodny, solidny|charakter|*
responsible|odpowiedzialny|charakter|*
rude|niegrzeczny|charakter
selfish|samolubny|charakter
shy|nieśmiały|charakter
sociable|towarzyski|charakter
strict|surowy, wymagający|charakter
stupid|głupi|charakter
talkative|gadatliwy, rozmowny|charakter
tolerant|tolerancyjny|charakter
admire|podziwiać|uczucia
adore|uwielbiać|uczucia|*
can't stand|nie móc znieść|uczucia
depression|depresja|uczucia
dislike|nie lubić|uczucia
faith|wiara|uczucia|*
fall in love|zakochać się|uczucia
fear|strach|uczucia
friendship|przyjaźń|uczucia
happiness|szczęście|uczucia
hate|nienawidzić|uczucia
hatred|nienawiść|uczucia|*
hope|nadzieja|uczucia|*
jealousy|zazdrość|uczucia
joy|radość|uczucia
like|lubić|uczucia
look down on|patrzeć z góry|uczucia
look up to|podziwiać|uczucia
love|kochać, uwielbiać, miłość|uczucia
respect|szanować, szacunek|uczucia
sadness|smutek|uczucia
shiver|dreszcz, drżenie|uczucia|*
worry|martwić się|uczucia
## Rodzina
adolescence|okres dojrzewania|okresy|*
adult|dorosły|okresy
adulthood|wiek dorosły|okresy|*
at the age of|w wieku|okresy
birth|narodziny|okresy
child|dziecko|okresy
childhood|dzieciństwo|okresy
death|śmierć|okresy|*
die|umrzeć|okresy|*
generation|pokolenie|okresy
grow up|dorosnąć|okresy
grown-up|dorosły|okresy|*
marriage|małżeństwo|okresy|*
middle age|wiek średni|okresy
old age|starość|okresy
youth|młodość|okresy|*
acquaintance|znajomy|rodzina|*
an only child|jedynak|rodzina
aunt|ciocia|rodzina
best friend|najlepszy przyjaciel|rodzina
boyfriend|chłopak (sympatia)|rodzina
bride|panna młoda|rodzina|*
groom|pan młody|rodzina|*
brother|brat|rodzina
children|dzieci|rodzina
cousin|kuzyn, kuzynka|rodzina
daughter|córka|rodzina
daughter-in-law|synowa|rodzina|*
ex-husband|były mąż|rodzina
ex-wife|była żona|rodzina
father-in-law|teść|rodzina|*
mother-in-law|teściowa|rodzina
brother-in-law|szwagier|rodzina
flatmate|współlokator (mieszkanie)|rodzina|*
foster children|przybrane dzieci|rodzina|*
foster parents|przybrani rodzice|rodzina|*
girlfriend|dziewczyna (sympatia)|rodzina
grandchildren|wnuki|rodzina
grandfather|dziadek|rodzina
grandmother|babcia|rodzina
grandparents|dziadkowie|rodzina
husband|mąż|rodzina
mother|mama, matka|rodzina
nephew|siostrzeniec, bratanek|rodzina
niece|siostrzenica, bratanica|rodzina
parents|rodzice|rodzina
relative|krewny|rodzina|*
roommate|współlokator (pokój)|rodzina
siblings|rodzeństwo|rodzina
sister|siostra|rodzina
sister-in-law|szwagierka, bratowa|rodzina|*
son|syn|rodzina
son-in-law|zięć|rodzina|*
stepfather|ojczym|rodzina
stepmother|macocha|rodzina
twin|bliźniak|rodzina
uncle|wujek|rodzina
wife|żona|rodzina
bring up children|wychowywać dzieci|codzienne|*
brush teeth|myć zęby|codzienne
buy|kupować|codzienne
clean|sprzątać, czyścić|codzienne
comb|grzebień; czesać|codzienne|*
get dressed|ubierać się|codzienne
get up|wstawać z łóżka|codzienne
go|iść, jechać|codzienne
go shopping|iść na zakupy|codzienne
have a meal|jeść posiłek|codzienne
have a rest|odpoczywać|codzienne
have a shower|brać prysznic|codzienne
have breakfast|jeść śniadanie|codzienne
have dinner|jeść obiad|codzienne
have lunch|jeść lunch|codzienne
have supper|jeść kolację|codzienne|*
hoover|odkurzacz; odkurzać|codzienne|*
learn|uczyć się|codzienne
look after|opiekować się|codzienne
sell|sprzedawać|codzienne
shave|golić się|codzienne|*
wake up|obudzić się|codzienne
walk the dog|wyprowadzać psa|codzienne
wash|myć|codzienne
work|pracować|codzienne
collect|kolekcjonować, zbierać|wolny
go dancing|iść potańczyć|wolny
go out with friends|spotykać się ze znajomymi|wolny
go swimming|iść popływać|wolny
go to the cinema|iść do kina|wolny
listen to music|słuchać muzyki|wolny
listen to the radio|słuchać radia|wolny
play cards|grać w karty|wolny
play computer games|grać w gry komputerowe|wolny
play the piano|grać na pianinie|wolny
read|czytać|wolny
take up a hobby|zacząć uprawiać hobby|wolny|*
watch TV|oglądać telewizję|wolny
All Saints' Day|Wszystkich Świętych|swieta|*
anniversary|rocznica|swieta
birthday|urodziny|swieta
birthday party|przyjęcie urodzinowe|swieta
Christmas|Boże Narodzenie|swieta
Christmas Eve|Wigilia|swieta
Christmas tree|choinka|swieta
Easter|Wielkanoc|swieta
funeral|pogrzeb|swieta|*
honeymoon|miesiąc miodowy|swieta|*
Independence Day|Dzień Niepodległości|swieta
New Year's Day|Nowy Rok|swieta
New Year's Eve|Sylwester|swieta
Valentine's Day|Walentynki|swieta
wedding|ślub|swieta
wedding reception|wesele, przyjęcie ślubne|swieta|*
## Dom
apartment|mieszkanie|miejsca
attic|strych, poddasze|miejsca|*
balcony|balkon|miejsca
bathroom|łazienka|miejsca
bedroom|sypialnia|miejsca
bedsitter|kawalerka|miejsca
block of flats|blok mieszkalny|miejsca
bungalow|dom parterowy|miejsca
capital city|stolica|miejsca
castle|zamek|miejsca
cellar|piwnica|miejsca|*
city|miasto (duże)|miejsca
corridor|korytarz|miejsca
cottage|domek, chatka|miejsca
country|wieś, kraj|miejsca
detached house|dom wolnostojący|miejsca|*
flat|mieszkanie|miejsca
floor|piętro|miejsca
furnished|umeblowany|miejsca
garage|garaż|miejsca
ground floor|parter|miejsca
hall|przedpokój, hol|miejsca
home town|miasto rodzinne|miejsca
kitchen|kuchnia|miejsca
living room|salon|miejsca
mansion|dwór|miejsca|*
old town|Stare Miasto|miejsca
on the first floor|na pierwszym piętrze|miejsca
resort|kurort|miejsca
room|pokój|miejsca
semi-detached house|bliźniak (dom)|miejsca
skyscraper|drapacz chmur|miejsca
staircase|klatka schodowa|miejsca
suburbs|przedmieścia|miejsca|*
terraced house|dom szeregowy|miejsca|*
toilet|toaleta|miejsca
town|miasteczko|miejsca
village|wioska|miejsca
arm-chair|fotel|meble
bath|wanna|meble
bed|łóżko|meble
bedside table|stolik nocny|meble
bookcase|biblioteczka|meble
bookshelf|półka na książki|meble
carpet|dywan|meble
central heating|centralne ogrzewanie|meble
chair|krzesło|meble
coffee table|ława|meble
computer table|stolik pod komputer|meble
cooker|kuchenka|meble
cupboard|kredens, szafka w kuchni|meble
curtains|zasłony|meble
desk|biurko|meble
dishwasher|zmywarka|meble
duvet|kołdra|meble|*
fence|ogrodzenie, płot|meble|*
fridge|lodówka|meble
furniture|meble|meble
kettle|czajnik|meble
lamp|lampa, lampka|meble
mattress|materac|meble|*
microwave oven|mikrofalówka|meble
mirror|lustro|meble
picture|obraz|meble
pillow|poduszka|meble
radiator|grzejnik|meble|*
sheet|prześcieradło|meble|*
shower|prysznic|meble
sink|zlew|meble
sofa|sofa|meble
stairs|schody|meble
table|stół|meble
tap|kran|meble|*
wall|ściana|meble
wardrobe|szafa na ubrania|meble
washbasin|umywalka|meble
washing machine|pralka|meble
decorate|odnawiać|prace
install|instalować|prace
leak|cieknąć|prace|*
mend|naprawiać|prace|*
paint|malować|prace
clean the flat|posprzątać mieszkanie|prace
clean the table|posprzątać ze stołu|prace
cook a meal|ugotować posiłek|prace
do housework|wykonywać prace domowe|prace
do the cooking|gotować|prace
do the ironing|prasować|prace
do the washing|zrobić pranie|prace
do the washing-up|zmywać naczynia|prace|*
throw out the rubbish|wyrzucić śmieci|prace
wash the dishes|zmywać naczynia|prace
`;

// Pary celowo mylące (podobne słowa / „fałszywi przyjaciele”)
const CONFUSABLE = [
  ['tight','tights'],['widow','widower'],['generous','gentle'],['reliable','responsible'],
  ['chin','cheek','beard'],['wool','woollen'],['hate','hatred'],['jealous','jealousy'],
  ['mature','immature'],['patient','impatient'],['friendly','unfriendly'],['dishonest','disloyal'],
  ['admire','adore'],['look up to','look down on'],['fair','ginger','pale'],['plain','patterned'],
  ['spotted','striped','checked'],['suede','silk','linen','leather'],['sleeve','slipper'],
  ['purse','wallet','handbag'],['eyebrow','eyelash'],['finger','fingernail','thumb','toe'],
  ['heel','hip'],['conceited','charming'],['cheeky','cheerful'],['careless','accurate'],
  ['chatterbox','talkative'],['elderly','old'],['married','maiden name'],
  ['single','separated','divorced'],['occupation','nationality'],['clean-shaven','bald'],
  ['tracksuit','trainers','trousers'],['shirt','skirt','T-shirt','night dress'],
  ['modest','narrow-minded','gullible'],['independent','intelligent'],['faith','fear'],
  ['hope','joy'],['shiver','worry'],['average','average height'],['medium length','medium height'],
  ['have a fringe','curly','wavy'],['corduroy','denim','cotton'],['citizen','citizenship'],
  ['loose','baggy','tight'],['chest','stomach','back'],['shoulder','elbow','arm'],
  ['son-in-law','daughter-in-law','father-in-law','sister-in-law'],['bride','groom'],
  ['flatmate','roommate'],['foster children','foster parents'],['adolescence','adulthood','youth'],
  ['death','die','birth'],['marriage','wedding','wedding reception'],['relative','acquaintance'],
  ['funeral','honeymoon','anniversary'],['nephew','niece','cousin'],['stepfather','stepmother'],
  ['have supper','have dinner','have lunch'],['hoover','shave','comb'],['take up a hobby','collect'],
  ['attic','cellar','corridor'],['detached house','semi-detached house','terraced house','bungalow'],
  ['mansion','cottage','castle'],['suburbs','village','old town'],['duvet','pillow','sheet','mattress'],
  ['fence','wall'],['radiator','central heating'],['tap','sink','washbasin'],['leak','mend','install'],
  ['do the washing-up','do the washing','do the ironing'],['cupboard','wardrobe','bookcase'],
  ['All Saints\' Day','Independence Day','Valentine\'s Day'],['bedsitter','bedside table']
];

const CHAPTERS = [];
const WORDS = [];
WORDS_RAW.trim().split('\n').forEach(l => {
  if (l.startsWith('## ')) { CHAPTERS.push(l.slice(3).trim()); return; }
  const [en, pl, cat, star] = l.split('|');
  WORDS.push({ en, pl, cat, star: star === '*', ch: CHAPTERS[CHAPTERS.length - 1] });
});

// Płeć osób: dystraktory dobierane tej samej płci, żeby odpowiedź nie była oczywista
const GENDER = {};
('father-in-law son-in-law brother-in-law brother husband groom nephew uncle stepfather grandfather boyfriend ex-husband son widower ' +
 'twin|m').split('|')[0].trim().split(' ').forEach(w => GENDER[w] = 'm');
'mother-in-law daughter-in-law sister-in-law sister wife bride niece aunt stepmother grandmother girlfriend ex-wife mother daughter widow'
  .split(' ').forEach(w => GENDER[w] = 'f');
delete GENDER.twin;
'cousin child children parents grandparents grandchildren siblings relative acquaintance flatmate roommate best friend foster children foster parents an only child'
  .split(' ').forEach(() => {});
['cousin', 'child', 'children', 'parents', 'grandparents', 'grandchildren', 'siblings', 'relative', 'acquaintance', 'flatmate', 'roommate',
 'best friend', 'foster children', 'foster parents', 'an only child', 'twin', 'adult', 'grown-up', 'teenager'].forEach(w => GENDER[w] = 'n');
