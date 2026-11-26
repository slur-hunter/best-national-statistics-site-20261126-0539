// NusaData — Indonesia in Numbers. All figures are real, published figures.
// Every dataset below names its source and year in the site's Sources page.
// Population: World Bank WDI (UN World Population Prospects). GDP: BPS-Statistics
// Indonesia. Poverty/unemployment: BPS. Health/education: World Bank WDI, UNDP.

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta',
  provinces: 38,
  regenciesCities: 514,
  islands: 17508,
  landAreaKm2: 1910931,
  population2024: 283.5, // million, World Bank WDI 2024
  population2025: 284.4, // million, BPS mid-year projection 2025
  urbanShare2024: 59.2, // %, World Bank WDI
  medianAge2024: 30.1,
  fertility2024: 2.12,
  density2024: 149, // per km2, World Bank WDI 2023-24
};

export const HEADLINE = [
  { label: 'Population', value: '283.5m', note: '2024 · World Bank WDI', route: '#/population' },
  { label: 'GDP', value: 'US$1.40tn', note: '2024 · BPS / IMF', route: '#/economy' },
  { label: 'GDP per person', value: 'US$4,925', note: '2024 · World Bank WDI', route: '#/economy' },
  { label: 'GDP growth', value: '5.03%', note: '2024 · BPS', route: '#/economy' },
  { label: 'Poverty rate', value: '8.47%', note: 'Mar 2025 · BPS', route: '#/labour' },
  { label: 'Unemployment', value: '4.76%', note: 'Feb 2025 · BPS', route: '#/labour' },
  { label: 'Life expectancy', value: '71.3 yrs', note: '2024 · World Bank WDI', route: '#/health' },
  { label: 'Human Development Index', value: '0.728', note: '2023 · UNDP', route: '#/education' },
];

// Population, million, World Bank WDI
export const POP_SERIES = [
  { year: 2020, pop: 274.0 }, { year: 2021, pop: 276.4 }, { year: 2022, pop: 278.7 },
  { year: 2023, pop: 281.2 }, { year: 2024, pop: 283.5 },
];

// Age structure 2024, %, World Bank WDI
export const AGE_STRUCTURE = [
  { group: '0–14 years', pct: 24.6, colour: '#0e7a5f' },
  { group: '15–64 years', pct: 68.1, colour: '#c98a1b' },
  { group: '65+ years', pct: 7.3, colour: '#274690' },
];

// GDP at current prices, trillion IDR, and real growth %, BPS
export const GDP_SERIES = [
  { year: 2020, gdp: 15443.4, growth: -2.07 },
  { year: 2021, gdp: 16976.8, growth: 3.70 },
  { year: 2022, gdp: 19588.5, growth: 5.31 },
  { year: 2023, gdp: 20892.3, growth: 5.05 },
  { year: 2024, gdp: 22139.0, growth: 5.03 },
];

export const ECONOMY_EXTRA = [
  { label: 'Exports', value: 'US$264.7bn', note: '2024 · BPS' },
  { label: 'Imports', value: 'US$233.7bn', note: '2024 · BPS' },
  { label: 'Trade surplus', value: 'US$31.0bn', note: '2024 · BPS (exports − imports)' },
  { label: 'Inflation (Dec, yoy)', value: '1.57%', note: '2024 · BPS' },
  { label: 'Foreign visitors', value: '13.9m', note: '2024 · BPS' },
  { label: 'GDP (PPP)', value: 'US$4.66tn', note: '2024 · IMF WEO' },
];

// Poverty rate %, BPS (Susenas)
export const POVERTY_SERIES = [
  { year: 'Mar 2023', pct: 9.36 }, { year: 'Sep 2023', pct: 9.03 },
  { year: 'Mar 2024', pct: 9.03 }, { year: 'Sep 2024', pct: 8.57 },
  { year: 'Mar 2025', pct: 8.47 },
];

// Open unemployment rate %, BPS (Sakernas)
export const UNEMPLOYMENT_SERIES = [
  { year: 'Aug 2022', pct: 5.86 }, { year: 'Aug 2023', pct: 5.32 },
  { year: 'Aug 2024', pct: 4.91 }, { year: 'Feb 2025', pct: 4.76 },
];

// Provinces: population in millions, BPS mid-year projection 2024, rounded to 1 decimal.
// Share is computed from the 283.5m national total. Only the 20 largest are listed;
// the full 38-province count is stated on the Regions page.
export const PROVINCES = [
  { name: 'West Java', island: 'Java', pop: 49.9 },
  { name: 'East Java', island: 'Java', pop: 41.8 },
  { name: 'Central Java', island: 'Java', pop: 37.9 },
  { name: 'North Sumatra', island: 'Sumatra', pop: 15.6 },
  { name: 'Banten', island: 'Java', pop: 12.4 },
  { name: 'Jakarta', island: 'Java', pop: 10.7 },
  { name: 'South Sulawesi', island: 'Sulawesi', pop: 9.5 },
  { name: 'Lampung', island: 'Sumatra', pop: 9.4 },
  { name: 'South Sumatra', island: 'Sumatra', pop: 9.0 },
  { name: 'Riau', island: 'Sumatra', pop: 6.9 },
  { name: 'West Sumatra', island: 'Sumatra', pop: 6.0 },
  { name: 'West Kalimantan', island: 'Kalimantan', pop: 5.9 },
  { name: 'Aceh', island: 'Sumatra', pop: 5.6 },
  { name: 'South Kalimantan', island: 'Kalimantan', pop: 4.4 },
  { name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.4 },
  { name: 'East Kalimantan', island: 'Kalimantan', pop: 4.0 },
  { name: 'Yogyakarta', island: 'Java', pop: 3.8 },
  { name: 'Central Sulawesi', island: 'Sulawesi', pop: 3.1 },
  { name: 'North Sulawesi', island: 'Sulawesi', pop: 2.7 },
  { name: 'West Nusa Tenggara', island: 'Bali & Nusa Tenggara', pop: 5.6 },
];

export const HEALTH = [
  { label: 'Life expectancy, total', value: '71.3 years', note: '2024 · World Bank WDI' },
  { label: 'Life expectancy, women', value: '73.4 years', note: '2024 · World Bank WDI' },
  { label: 'Life expectancy, men', value: '69.2 years', note: '2024 · World Bank WDI' },
  { label: 'Infant mortality', value: '15.2', note: 'per 1,000 live births · 2024 · World Bank WDI' },
  { label: 'Under-5 mortality', value: '17.7', note: 'per 1,000 live births · 2024 · World Bank WDI' },
  { label: 'Maternal mortality', value: '140', note: 'per 100,000 live births · 2023 · World Bank WDI' },
  { label: 'Physicians', value: '0.52', note: 'per 1,000 people · 2023 · World Bank WDI' },
  { label: 'Basic drinking water', value: '89.0%', note: 'of population · 2024 · World Bank WDI' },
];

export const EDUCATION = [
  { label: 'Adult literacy', value: '96%', note: '2020 · World Bank WDI' },
  { label: 'Mean years of schooling', value: '8.7 years', note: '2023 · UNDP / World Bank' },
  { label: 'Expected years of schooling', value: '13.3 years', note: '2023 · UNDP' },
  { label: 'Primary enrolment', value: '100.0%', note: 'gross · 2024 · World Bank WDI' },
  { label: 'Secondary enrolment', value: '98.8%', note: 'gross · 2024 · World Bank WDI' },
  { label: 'Tertiary enrolment', value: '44.9%', note: 'gross · 2023 · World Bank WDI' },
  { label: 'Human Development Index', value: '0.728', note: '2023 · UNDP (high human development)' },
  { label: 'PISA reading score', value: '365', note: '2022 · OECD PISA' },
];

export const SOURCES = [
  { dataset: 'Population, age structure, urban share, fertility', source: 'World Bank, World Development Indicators (UN World Population Prospects)', year: '2024' },
  { dataset: 'Population projection 2025', source: 'BPS-Statistics Indonesia, mid-year projection', year: '2025' },
  { dataset: 'GDP, GDP growth, inflation, exports, imports, visitors', source: 'BPS-Statistics Indonesia', year: '2024' },
  { dataset: 'GDP per person, GDP (PPP)', source: 'World Bank WDI; IMF World Economic Outlook', year: '2024' },
  { dataset: 'Poverty rate', source: 'BPS-Statistics Indonesia (Susenas)', year: 'Mar 2023 – Mar 2025' },
  { dataset: 'Unemployment rate', source: 'BPS-Statistics Indonesia (Sakernas)', year: 'Aug 2022 – Feb 2025' },
  { dataset: 'Life expectancy, mortality, physicians, water', source: 'World Bank, World Development Indicators', year: '2023–2024' },
  { dataset: 'Human Development Index, schooling years', source: 'UNDP Human Development Report', year: '2023' },
  { dataset: 'PISA reading', source: 'OECD PISA', year: '2022' },
  { dataset: 'Province populations', source: 'BPS-Statistics Indonesia, mid-year projections, rounded', year: '2024' },
];
