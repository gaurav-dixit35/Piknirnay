# Crop and location calendar

**Status:** filter and no-data behavior implemented; approved sowing records are not yet available.

## Source check

Maharashtra's Agriculture Department publishes district crop calendars. The 2024–25 PDF includes crop-wise sowing periods for districts including Ahmednagar and Wardha. Those records are useful source material for a review workflow, but they are tied to a prior crop year and do not establish current 2026 windows. No dates from that PDF have been seeded into the application as current advice.

Source: [Maharashtra Agriculture Department crop calendar 2024–25](https://krishi.maharashtra.gov.in/Site/Upload/GR/PMFBY%20-%20Kh_2024%20%26%20Rabi_2024-25%20Crop%20Calender.pdf).

## Implementation

- `backend/calendar/contracts.ts` validates exact crop, season, district, optional taluka, date ranges, source URL, reviewer, and validity dates.
- `backend/calendar/catalog.ts` only returns valid reviewed records. The catalog is intentionally empty pending current source review.
- The calendar screen lets the user choose Kharif/Rabi, crop, district, and taluka. The selection is kept in the URL and defaults to the farm profile's location. An unmatched combination displays a no-reviewed-window state; it never falls back to soybean/Pune or shows sample dates.
- `backend/supabase/migrations/202612110001_sowing_window_validity.sql` requires validity dates for any row marked reviewed.

## Remaining before this phase is complete

1. Have a qualified Maharashtra agronomist review current crop-year dates and geography coverage, including whether each district record can safely apply to all talukas.
2. Load only reviewed records, with source, publication season, reviewer, review date, and validity period.
3. Decide which locations/crops are in launch coverage and whether unreviewed records should appear in a separate editorial workflow.
4. When Supabase is activated, connect the public reviewed-record lookup to the table and validate the migration against that project. No Supabase connection is required to use the current honest no-data screen.
