# Price graph source investigation

**Status:** source discovery complete; live ingestion is blocked on an API being provisioned and an approved access key. This is not a live-data integration.

## Findings on 2026-12-11

- The Government of India OGD catalog identifies the AGMARKNET-derived mandi dataset and describes daily wholesale minimum, maximum, and modal prices.
- The linked resource is daily. Its resource page reports updates in December 2026 and names the Directorate of Marketing & Inspection as the data owner.
- The OGD API details page for resource ID `9ef84268-d588-465a-a308-a864a43d0070` currently states that the API for this resource does not exist and offers a **Request API** action. The catalog/resource metadata alone is not a callable API, and an API key cannot make a non-provisioned endpoint work.
- The resource page exposes a download/preview path, but this project has not downloaded, licensed, or checked a historical series suitable for a 6/12-month graph. No records are copied into the repository.

Sources:

- [OGD India mandi price catalog](https://data.gov.in/catalog/current-daily-price-various-commodities-various-markets-mandi)
- [OGD India current daily price resource](https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi)
- [OGD API details for the resource](https://data.gov.in/apis/9ef84268-d588-465a-a308-a864a43d0070)
- [Government Open Data License – India](https://data.gov.in/Godl)

## Implemented contract

`backend/prices/contracts.ts` defines the canonical daily observation and series/query shapes. Provider rows are validated against min ≤ modal ≤ max, HTTPS provenance, source record identity, and ISO dates. The normalizer drops malformed rows, deduplicates by source record ID, and sorts by observation date. It does not manufacture missing prices.

## Required to finish Phase 2

1. The project owner requests/provisions the OGD API for the selected resource (or chooses another approved, licensed source) and supplies a server-side credential if required.
2. Confirm the first supported crops, markets/APMCs, unit mapping, variety policy, freshness threshold, and whether the chart aggregates daily observations or plots them directly.
3. Implement the provider adapter/ingestion and connect it to the chart. Show source, observation date range, last fetch, and fresh/stale/unavailable state. Keep demo records explicitly separate from real observations.
4. Validate the real response schema, rate limits, terms, historical coverage, and source update cadence before calling the graph live.

Until those prerequisites are met, the existing soybean/Pune plot remains an illustrative demo. It is not market data, and the canonical contract does not imply a live connection.
