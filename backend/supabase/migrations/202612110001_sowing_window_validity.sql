-- Reviewed sowing windows need an explicit validity period so old seasonal
-- records cannot be presented as current guidance.
alter table public.sowing_windows
  add column valid_from date,
  add column valid_until date;

alter table public.sowing_windows
  add constraint sowing_windows_validity_ordered
    check (valid_from is null or valid_until is null or valid_from <= valid_until),
  add constraint reviewed_sowing_windows_require_validity
    check (
      status <> 'reviewed'
      or (
        valid_from is not null
        and valid_until is not null
        and earliest_start >= valid_from
        and latest_end <= valid_until
      )
    );

create index sowing_windows_reviewed_validity_idx
  on public.sowing_windows (crop_id, season, district, valid_from, valid_until)
  where status = 'reviewed';
