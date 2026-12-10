-- Draft material stays unpublished until a named reviewer and review time exist.
alter table public.fertilizer_topics
  add constraint fertilizer_topic_review_status_consistent
    check (
      (status = 'draft' and reviewer is null and reviewed_at is null)
      or (status = 'reviewed' and reviewer is not null and reviewed_at is not null)
    ),
  add constraint fertilizer_topic_content_has_points
    check (coalesce(jsonb_typeof(content -> 'points') = 'array', false));

create trigger audit_fertilizer_topic_changes
  after insert or update on public.fertilizer_topics
  for each row execute function private.audit_piknirnay_change();
