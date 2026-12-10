-- Enable explicit admin assignment and assigned-expert response workflows.
-- RLS still scopes expert updates to cases assigned to auth.uid().

grant update (assigned_expert_id, status, expert_reply) on public.expert_cases to authenticated;

alter table public.expert_cases
  add constraint expert_case_workflow_state_consistent
  check (
    (status = 'submitted' and assigned_expert_id is null and expert_reply is null)
    or (status = 'assigned' and assigned_expert_id is not null and expert_reply is null)
    or (status = 'answered' and assigned_expert_id is not null and expert_reply is not null and char_length(btrim(expert_reply)) between 1 and 2000)
    or (status = 'closed' and assigned_expert_id is not null)
  );
