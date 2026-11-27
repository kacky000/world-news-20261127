// dispatches.mjs: the stories of Friday 27 November 2026 (UTC), each checked
// against a dated report or an official calendar. First edition, filed in the
// first hour of the UTC day: what had happened by then is tagged CONFIRMED,
// OFFICIAL or REPORTED; what is scheduled for later in the day is FORECAST.
// reg: ASIA OCEANIA EUROPE NAMERICA LATAM AFRICA MIDEAST

export const DAY = {
  title: '27 NOVEMBER 2026',
  short: '27 Nov 2026',
  weekday: 'FRIDAY',
  edition: '1ST EDITION',
  filed: '00:36',
};

export const leads = [
  {
    h: 'EU budget summit ends with no deal; day two is cancelled',
    d: 'After 12 hours of deadlock on the €1.78tn budget for 2028–34, Council president António Costa told the press at 01:18 in Brussels that he sees a "landing zone" for December.',
    where: 'Brussels', lon: 4.38, lat: 50.84, reg: 'EUROPE', field: 'EU budget', em: 'columns', em2: 'coins',
    sure: 'REPORTED', src: 'Euronews live blog', utc: '00:18', tick: 'Costa: no EU budget deal',
  },
  {
    h: "New Zealand's official election count is due at 2pm",
    d: 'The Electoral Commission adds about 400,000 special votes. On the preliminary count National has 42 seats, Labour 36, Greens 16, ACT 13, NZ First 12; the coalition holds 67 of 131.',
    where: 'Wellington', lon: 174.78, lat: -41.29, reg: 'OCEANIA', field: 'elections', em: 'ballot', em2: 'bars',
    sure: 'FORECAST', src: '1News, RNZ', utc: '01:00', tick: 'NZ final count due',
  },
  {
    h: 'Black Friday: a record $12.9bn forecast online in the US',
    d: 'Adobe projects US online spending up 9.2% on last year, with $807m through buy-now-pay-later. Wall Street trades a short session and closes early at 18:00 UTC.',
    where: 'New York', lon: -73.99, lat: 40.75, reg: 'NAMERICA', field: 'retail', em: 'cart', em2: 'ticker',
    sure: 'FORECAST', src: 'Adobe Analytics',
  },
];

export const cards = [
  {
    h: 'Seoul shares open higher amid AI jitters',
    d: 'KOSPI opened up 17.59 points, +0.47%, at 4,728.8.',
    where: 'Seoul', lon: 126.98, lat: 37.57, reg: 'ASIA', field: 'markets', em: 'ticker',
    sure: 'REPORTED', src: 'Yonhap', utc: '00:00', tick: 'KOSPI opens +0.47%',
  },
  {
    h: 'Homeplus shuts all 67 hypermarkets from today',
    d: 'The retailer, in court rehabilitation, lacks cash to buy stock; closed until a sale completes.',
    where: 'Seoul', lon: 126.9, lat: 37.4, reg: 'ASIA', field: 'business', em: 'coins',
    sure: 'REPORTED', src: 'Korea Herald, SBS',
  },
  {
    h: 'Rocket Lab launch window opens for radar satellite',
    d: "Electron's 101st flight carries a StriX satellite for Japan's Synspective from Mahia.",
    where: 'Mahia, NZ', lon: 177.86, lat: -39.26, reg: 'OCEANIA', field: 'space', em: 'rocket',
    sure: 'FORECAST', src: 'Rocket Lab', utc: '00:00', tick: 'Electron window opens',
  },
  {
    h: 'Victoria: 2.24 million voted early before poll eve',
    d: 'Electoral commission tally on the last campaign day; the state votes on Saturday.',
    where: 'Melbourne', lon: 144.96, lat: -37.81, reg: 'OCEANIA', field: 'state politics', em: 'ballot',
    sure: 'OFFICIAL', src: 'VEC via ABC', utc: '00:22', tick: 'Victoria early-vote tally',
  },
  {
    h: 'Chiefs at Bills closes the Thanksgiving slate',
    d: 'Kansas City (8-2) at Buffalo (9-1); the whole game falls inside this UTC day.',
    where: 'Orchard Park, NY', lon: -78.79, lat: 42.77, reg: 'NAMERICA', field: 'NFL', em: 'gridiron',
    sure: 'FORECAST', src: 'NFL', utc: '01:20', tick: 'Chiefs–Bills kickoff',
  },
  {
    h: 'London Tube strike runs until midday',
    d: 'RMT drivers\' 24-hour walkout: no Circle, Piccadilly or Waterloo & City trains.',
    where: 'London', lon: -0.13, lat: 51.51, reg: 'EUROPE', field: 'labour', em: 'train',
    sure: 'CONFIRMED', src: 'Time Out, TfL', utc: '11:59', tick: 'Tube strike ends',
  },
  {
    h: 'Davis Cup semi-final: Italy v Czechia',
    d: 'Three-time defending champions, without Sinner, face Lehecka and Machac in Bologna.',
    where: 'Bologna', lon: 11.34, lat: 44.49, reg: 'EUROPE', field: 'tennis', em: 'racket',
    sure: 'FORECAST', src: 'Davis Cup schedule', utc: '15:00', tick: 'Davis Cup: Italy v Czechia',
  },
  {
    h: 'F1 Qatar Grand Prix opens with two practices',
    d: 'Penultimate round at Lusail: FP1 at 13:30 UTC, FP2 at 17:00 UTC.',
    where: 'Lusail', lon: 51.45, lat: 25.49, reg: 'MIDEAST', field: 'Formula 1', em: 'racecar',
    sure: 'FORECAST', src: 'Formula 1, EFE', utc: '13:30', tick: 'F1 Qatar practice 1',
  },
  {
    h: 'Peru, Bolivia hold first joint cabinet in 5 years',
    d: 'Presidents Fujimori and Paz are to sign a Lima declaration, 200 years into relations.',
    where: 'Lima', lon: -77.04, lat: -12.05, reg: 'LATAM', field: 'diplomacy', em: 'flags',
    sure: 'FORECAST', src: 'Exitosa, EFE',
  },
  {
    h: 'Central African leaders meet in Malabo',
    d: "ECCAS summit is to note Rwanda's withdrawal and adopt a 2026–2030 plan.",
    where: 'Malabo', lon: 8.78, lat: 3.75, reg: 'AFRICA', field: 'regional bloc', em: 'podium',
    sure: 'FORECAST', src: 'Afrik.com',
  },
  {
    h: 'Islamabad shut for 3-nation defence talks',
    d: 'Pakistan, Saudi Arabia and Türkiye review their defence pact; roads and trails shut.',
    where: 'Islamabad', lon: 73.05, lat: 33.69, reg: 'ASIA', field: 'defence', em: 'shield',
    sure: 'OFFICIAL', src: 'Daily Pakistan',
  },
  {
    h: 'Brazil publishes October unemployment',
    d: 'IBGE releases the rate for the quarter to October; the previous reading was 5.2%.',
    where: 'Rio de Janeiro', lon: -43.17, lat: -22.91, reg: 'LATAM', field: 'jobs', em: 'bars',
    sure: 'FORECAST', src: 'IBGE calendar', utc: '12:00', tick: 'Brazil jobless rate',
  },
];

export const briefs = [
  // Asia
  { h: 'Tokyo, Sydney shares open higher', where: 'Tokyo', lon: 139.77, lat: 35.68, reg: 'ASIA', field: 'markets', sure: 'REPORTED', src: 'CNBC', utc: '00:00' },
  { h: 'China: October industrial profits due', where: 'Beijing', lon: 116.4, lat: 39.9, reg: 'ASIA', field: 'industry', sure: 'FORECAST', src: 'Newsquawk', utc: '01:30', tick: 'China industrial profits' },
  { h: 'Taiwan updates record Q3 growth', where: 'Taipei', lon: 121.56, lat: 25.03, reg: 'ASIA', field: 'growth', sure: 'FORECAST', src: 'DGBAS', utc: '08:00', tick: 'Taiwan Q3 GDP' },
  { h: 'Taipei rivals move eve rallies online', where: 'Taipei', lon: 121.3, lat: 24.6, reg: 'ASIA', field: 'local elections', sure: 'REPORTED', src: 'Taipei Times' },
  { h: 'Thailand reports October exports', where: 'Bangkok', lon: 100.5, lat: 13.75, reg: 'ASIA', field: 'trade', sure: 'FORECAST', src: 'Thai Enquirer' },
  { h: 'Baggao marks 130 years with a holiday', where: 'Philippines', lon: 121.77, lat: 17.93, reg: 'ASIA', field: 'culture', sure: 'OFFICIAL', src: 'GMA News' },
  // Oceania
  { h: 'NZ v India 2nd Test: India bowl first', where: 'Christchurch', lon: 172.62, lat: -43.53, reg: 'OCEANIA', field: 'cricket', sure: 'CONFIRMED', src: 'RNZ, PTI' },
  { h: 'Sandpapergate findings to go public', where: 'Melbourne', lon: 146.5, lat: -36.6, reg: 'OCEANIA', field: 'sport integrity', sure: 'REPORTED', src: 'ABC', utc: '00:09' },
  { h: 'Australia v England, deciding T20', where: 'Brisbane', lon: 153.04, lat: -27.49, reg: 'OCEANIA', field: 'cricket', sure: 'FORECAST', src: 'The Gabba', utc: '08:15', tick: 'Aus v Eng T20 decider' },
  { h: 'AFLW Grand Final at Ikon Park', where: 'Melbourne', lon: 143.6, lat: -38.3, reg: 'OCEANIA', field: 'Australian football', sure: 'FORECAST', src: 'AFL', utc: '08:45' },
  { h: 'Australian PGA: Kobori two off lead', where: 'round two', lon: 151.21, lat: -33.87, reg: 'OCEANIA', field: 'golf', sure: 'FORECAST', src: 'NZ City' },
  // Europe
  { h: 'France, Spain flash November inflation', where: 'Paris', lon: 2.35, lat: 48.86, reg: 'EUROPE', field: 'inflation', sure: 'FORECAST', src: 'INSEE, INE', utc: '07:45', tick: 'France flash CPI' },
  { h: 'Germany posts labour-market figures', where: 'Nuremberg', lon: 11.08, lat: 49.45, reg: 'EUROPE', field: 'jobs', sure: 'FORECAST', src: 'Destatis', utc: '08:55' },
  { h: 'Italy: October trade outside the EU', where: 'Rome', lon: 12.5, lat: 41.9, reg: 'EUROPE', field: 'trade', sure: 'FORECAST', src: 'Istat', utc: '10:00' },
  { h: 'Euro-area sentiment, consensus 96.1', where: 'Frankfurt', lon: 8.68, lat: 50.11, reg: 'EUROPE', field: 'sentiment', sure: 'FORECAST', src: 'Kaohoon', utc: '10:00' },
  { h: 'Cross-country World Cup opens, Ruka', where: 'Finland', lon: 29.15, lat: 66.17, reg: 'EUROPE', field: 'skiing', sure: 'FORECAST', src: 'FasterSkier', utc: '09:30', tick: 'Ruka ski opener' },
  { h: "Biathlon: women's 15 km individual", where: 'Kontiolahti', lon: 29.85, lat: 62.77, reg: 'EUROPE', field: 'biathlon', sure: 'FORECAST', src: 'IBU calendar' },
  { h: 'Bundesliga: Bremen v Gladbach', where: 'Bremen', lon: 8.84, lat: 53.07, reg: 'EUROPE', field: 'football', sure: 'FORECAST', src: 'Bundesliga', utc: '19:30', tick: 'Bremen v Gladbach' },
  // North America
  { h: 'NFL Black Friday: Broncos at Steelers', where: 'Pittsburgh', lon: -80.02, lat: 40.45, reg: 'NAMERICA', field: 'NFL', sure: 'FORECAST', src: 'NFL', utc: '20:00', tick: 'Broncos at Steelers' },
  { h: 'NHL: Rangers at Blackhawks', where: 'Chicago', lon: -87.67, lat: 41.88, reg: 'NAMERICA', field: 'ice hockey', sure: 'FORECAST', src: 'TNT Sports', utc: '22:30', tick: 'NHL Showdown' },
  { h: 'US advance goods trade; early close', where: 'Washington', lon: -77.04, lat: 38.9, reg: 'NAMERICA', field: 'trade', sure: 'FORECAST', src: 'Newsquawk', utc: '13:30' },
  { h: 'Canada: Q3 balance of payments', where: 'Ottawa', lon: -75.7, lat: 45.42, reg: 'NAMERICA', field: 'payments', sure: 'FORECAST', src: 'StatCan', utc: '13:30' },
  // Latin America
  { h: 'Brazil survey first to count betting', where: 'Brasília', lon: -47.88, lat: -15.79, reg: 'LATAM', field: 'households', sure: 'FORECAST', src: 'IBGE, BNLData', utc: '13:00' },
  { h: 'Mexico: October trade balance', where: 'Mexico City', lon: -99.13, lat: 19.43, reg: 'LATAM', field: 'trade', sure: 'FORECAST', src: 'INEGI' },
  { h: 'Puerto Rico unions march in San Juan', where: '', lon: -66.07, lat: 18.42, reg: 'LATAM', field: 'protest', sure: 'FORECAST', src: 'EFE' },
  { h: "Lima's 47th Ricardo Palma book fair opens", where: '', lon: -75.2, lat: -14.4, reg: 'LATAM', field: 'books', sure: 'FORECAST', src: 'EFE' },
  { h: 'Storm alert for all of Misiones', where: 'Argentina', lon: -55.9, lat: -27.4, reg: 'LATAM', field: 'weather', sure: 'OFFICIAL', src: 'SMN, Cronista' },
  // Africa
  { h: 'South African MPs debate courts bill', where: 'Cape Town', lon: 18.42, lat: -33.93, reg: 'AFRICA', field: 'parliament', sure: 'FORECAST', src: 'Parliament RSA', utc: '08:00', tick: 'SA Assembly sits' },
  { h: 'Africa CDC health conference closes', where: 'Addis Ababa', lon: 38.76, lat: 9.01, reg: 'AFRICA', field: 'health', sure: 'FORECAST', src: 'Africa CDC' },
  { h: 'YouthConnekt summit ends in Kigali', where: '', lon: 30.06, lat: -1.95, reg: 'AFRICA', field: 'youth', sure: 'FORECAST', src: 'allAfrica' },
  { h: 'Nigeria Q3 GDP expected', where: 'Abuja', lon: 7.49, lat: 9.06, reg: 'AFRICA', field: 'growth', sure: 'FORECAST', src: 'Trading Econ.', utc: '12:00' },
  { h: 'SADC parliaments end Eswatini plenary', where: '', lon: 31.2, lat: -26.4, reg: 'AFRICA', field: 'parliament', sure: 'FORECAST', src: 'Parliament RSA' },
  // Middle East
  { h: 'U-17 World Cup group stage ends', where: 'Doha', lon: 51.2, lat: 24.6, reg: 'MIDEAST', field: 'football', sure: 'FORECAST', src: 'ESPN, DAZN', utc: '13:00' },
  { h: 'Rally-raid titles decided in the dunes', where: 'Al Ain', lon: 55.74, lat: 24.21, reg: 'MIDEAST', field: 'rallying', sure: 'FORECAST', src: 'W2RC' },
  { h: 'Dubai Sevens festival begins', where: 'Dubai', lon: 55.47, lat: 24.99, reg: 'MIDEAST', field: 'rugby sevens', sure: 'FORECAST', src: 'The National' },
  { h: 'UN telecoms conference closes in Doha', where: 'ITU', lon: 51.53, lat: 26.3, reg: 'MIDEAST', field: 'telecoms', sure: 'FORECAST', src: 'ITU PP-26' },
  { h: 'Türkiye: November economic confidence', where: 'Ankara', lon: 32.86, lat: 39.93, reg: 'MIDEAST', field: 'confidence', sure: 'FORECAST', src: 'TurkStat', utc: '07:00', tick: 'Türkiye confidence' },
];

// Stories a reader might expect here that belong to another day.
export const leftOut = [
  { date: '26 NOV', what: 'De Cos chosen to succeed Lagarde as ECB president' },
  { date: '26 NOV', what: "EU summit's 12-hour budget deadlock (closed 23:14 UTC)" },
  { date: '26 NOV', what: 'Gaza: Deir al-Balah strike kills Hamas figure Abu Nada' },
  { date: '26 NOV', what: 'Russia fires missiles and 113 drones at Ukraine overnight' },
  { date: '26 NOV', what: 'Bears 39, Lions 35 and the Thanksgiving-day NFL games' },
  { date: '26 NOV', what: 'Bank of Korea rate decision; Hong Kong fire anniversary' },
  { date: '25 NOV', what: 'US proposes Section 301 tariffs on 14 economies' },
  { date: '26 NOV', what: 'Europa League matchday 5 (Olympiacos 2-4 Milan)' },
  { date: '28 NOV', what: 'Victoria state election; Taiwan local elections', later: true },
  { date: '28 NOV', what: 'Copa Libertadores final; postponed Macy\'s parade', later: true },
  { date: '29 NOV', what: 'OPEC+ meeting; F1 Qatar Grand Prix race', later: true },
  { date: '30 NOV', what: 'India Q2 GDP; Canada Q3 GDP; Cyber Monday', later: true },
];

export const sourcesLine =
  'All times UTC · left of the red marker had happened at filing; the rest is scheduled and tagged FORECAST · USGS: no M4.5+ earthquake by filing · sources named on each story';
