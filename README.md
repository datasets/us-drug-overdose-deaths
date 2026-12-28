Cocaine now kills 12 times as many Americans as heroin: 18,600 against 1,500 in the year to July 2026. Rolling 12-month counts of drug overdose deaths in the United States, updated monthly, for the country as a whole and for each state, Washington DC, New York City and Puerto Rico, from the CDC's National Center for Health Statistics (NCHS). Each value is the number of deaths in the 12 months ending in a given month, from the 12 months to January 2015 onward (CDC's 16 December 2026 release ends at July 2026). As well as all overdose deaths, there are counts for the main drug classes: synthetic opioids (mainly fentanyl), psychostimulants (mainly methamphetamine), cocaine, heroin, natural and semi-synthetic opioids (such as oxycodone), methadone and all opioids. Units are deaths.

Recent figures are provisional. Death records arrive late and causes can be pending investigation, so the latest months are undercounted and will rise. NCHS publishes both the reported count and a predicted count that adjusts for this delay.

## What stands out

In CDC's 16 December 2026 release, 64,229 overdose deaths were reported in the 12 months to July 2026, about 42% below the peak of 111,466 in the 12 months to June 2023. That is the lowest 12-month total since the 12 months to December 2016 (63,938). The latest figure is provisional; adjusted for delayed reporting, NCHS predicts 65,693, which is 41.6% below the predicted peak of 112,418 (12 months to August 2023).

## Stories from this data

- [Why do the Japanese live five years longer than Americans?](https://datahub.io/blog/us-japan-life-gap): A Japanese baby born in 2024 could expect to reach 84 and an American one 79. People point to sushi, guns or the price of a doctor. We split the gap up by what people die of.
- [Why are American overdose deaths falling so fast?](https://datahub.io/blog/overdose-falling): US overdose deaths have fallen by two fifths in under three years, from 112,000 a year to 66,000, the fewest since 2016.

## Data

### overdose-deaths.csv

One row per jurisdiction, month and indicator.

- `date`: the last day of the month that ends the 12-month period. 2026-06-30 means deaths from 1 July 2025 to 30 June 2026. Values for consecutive months overlap by 11 months, so they show a rolling annual total, not monthly deaths.
- `jurisdiction`, `jurisdiction_name`: `US` (the 50 states and DC; Puerto Rico is not included), each state, `DC`, `YC` (New York City) and `PR` (Puerto Rico). CDC reports New York City separately, so `NY` is New York State excluding New York City.
- `indicator`: `all_drugs` (all drug overdose deaths), `opioids` (any opioid), `synthetic_opioids` (synthetic opioids other than methadone, mainly fentanyl), `psychostimulants` (psychostimulants with abuse potential, mainly methamphetamine), `cocaine`, `heroin`, `natural_semisynthetic_opioids` (such as oxycodone and hydrocodone) and `methadone`. One death can involve several drugs, so the drug classes overlap and do not add up to `all_drugs`.
- `reported_deaths`: the provisional count of deaths reported so far.
- `predicted_deaths`: the NCHS count adjusted for delayed reporting. It is never below the reported count; the gap is largest for the most recent months.
- `note`: `suppressed` where CDC hides counts of 1 to 9, `low_quality` where CDC does not show the drug-specific count because of low data quality; both leave `reported_deaths` empty.
- `incomplete`: `true` where CDC flags the count as underreported due to incomplete data (the most recent months; January to July 2026 in the 16 December 2026 release).

### reporting-quality.csv

One row per jurisdiction and month, with CDC's measures of how complete the provisional data is: `all_cause_deaths` (deaths from all causes in the 12 months), `percent_complete` (share of expected death records received), `percent_pending_investigation` (share of deaths whose cause is still pending) and `percent_with_drugs_specified` (share of overdose deaths that name at least one specific drug).

Louisiana has only all-drug counts; CDC does not publish its drug-class counts.

Caveats: reporting of specific drugs varies between states, so CDC advises against comparing drug-specific counts across jurisdictions. Each monthly release revises earlier months, so figures here may differ from those quoted elsewhere. Final annual data from NCHS may differ from these provisional counts.

## Source and licence

Source: National Center for Health Statistics, [VSRR Provisional Drug Overdose Death Counts](https://data.cdc.gov/d/xkb8-kh2a) on data.cdc.gov (dataset xkb8-kh2a), fetched through its API. Background and technical notes: [CDC Provisional Drug Overdose Death Counts](https://www.cdc.gov/nchs/nvss/vsrr/drug-overdose-data.htm).

Licence: the data.cdc.gov dataset page gives its licence as "Public Domain U.S. Government". It is a work of the US federal government. Suggested citation from CDC: National Center for Health Statistics. VSRR Provisional Drug Overdose Death Counts.

Updated monthly by a scheduled job, shortly after CDC's mid-month release. First published from CDC's 10 November 2026 release (fetched 2026-11-22); the monthly job refreshes data/ and archive/, so see archive/ for the current release.
