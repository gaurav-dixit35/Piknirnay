import { ReviewedSowingWindowSchema, SowingWindowQuerySchema, type ReviewedSowingWindow } from './contracts';

/** Empty until source records are validated and approved by an agronomist. */
export const reviewedSowingWindows: readonly ReviewedSowingWindow[] = [];

export function findReviewedSowingWindow(input: unknown, records = reviewedSowingWindows) {
  const query = SowingWindowQuerySchema.safeParse(input);
  if (!query.success) return null;

  const district = query.data.district.toLocaleLowerCase().trim();
  const taluka = query.data.taluka?.toLocaleLowerCase().trim();
  const matches = records.flatMap(record => {
    const parsed = ReviewedSowingWindowSchema.safeParse(record);
    if (!parsed.success) return [];
    const window = parsed.data;
    const from = Number(window.validFrom.slice(0, 4));
    const until = Number(window.validUntil.slice(0, 4));
    const windowStartYear = Number(window.earliestStart.slice(0, 4));
    const windowEndYear = Number(window.latestEnd.slice(0, 4));
    if (window.cropId !== query.data.cropId
      || window.season !== query.data.season
      || window.district.toLocaleLowerCase().trim() !== district
      || query.data.year < from
      || query.data.year > until
      || windowStartYear !== query.data.year
      || windowEndYear !== query.data.year) return [];

    const recordTaluka = window.taluka?.toLocaleLowerCase().trim() ?? null;
    if (recordTaluka && recordTaluka !== taluka) return [];
    return [{ window, specificity: recordTaluka ? 1 : 0 }];
  });

  matches.sort((a, b) => b.specificity - a.specificity);
  if (matches.length > 1 && matches[0].specificity === matches[1].specificity) return null;
  return matches[0]?.window ?? null;
}
