# NusaData — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/slur-hunter/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/slur-hunter/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An independent statistics explorer for Indonesia: population, economy, regions and provinces, health, education, labour and poverty — real published figures, each with its source, in one offline site.

## What it shows

- **Home** — 8 headline indicators (population 283.5m, GDP US$1.40tn, growth 5.03%, poverty 8.47%, unemployment 4.76%, life expectancy 71.3 years, HDI 0.728), population and GDP charts, the five largest provinces, and an at-a-glance fact file.
- **Population** — 2020–2024 trend chart and table, age-structure donut (0–14: 24.6%, 15–64: 68.1%, 65+: 7.3%), urban share 59.2%.
- **Economy** — GDP 2020–2024 (Rp 15,443tn → Rp 22,139tn) with a toggle between nominal GDP and real growth, plus trade, inflation, visitors and GDP (PPP).
- **Regions** — 20 largest provinces in a table you can search, filter by island group, and sort; click a province to compare it.
- **Health** — life expectancy by sex, infant and under-5 mortality, maternal mortality, physicians, drinking water.
- **Education** — literacy 96%, mean schooling 8.7 years, expected schooling 13.3 years, enrolment by level, HDI, PISA reading 365.
- **Labour & poverty** — poverty trend 9.36% → 8.47% and unemployment trend 5.86% → 4.76%, with both series in one table.
- **Compare** — pick up to three provinces and compare population, share and rank side by side.
- **All data** — every figure in one searchable table, downloadable as CSV (generated in the browser).
- **Sources & method** — the source and year of every dataset, plus method notes.

## Sources

BPS-Statistics Indonesia, World Bank World Development Indicators, UNDP Human Development Report, IMF World Economic Outlook, OECD PISA. Full list on the Sources page in the site.

## Run it

```sh
node serve.ts   # serves app/ on http://localhost:8080
```

No build step, no network request: `app/` is plain static files. `main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
