
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),

  name text not null
    check (char_length(name) between 1 and 100),

  email text not null
    check (char_length(email) between 3 and 254),

  category text not null,

  subject text not null
    check (char_length(subject) between 3 and 150),

  message text not null
    check (char_length(message) between 10 and 5000),

  status text not null default 'new'
    check (status in ('new', 'in_progress', 'resolved', 'closed')),

  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.contact_messages
enable row level security;

-- Allow visitors and signed-in members to submit messages.
create policy "Allow contact message submissions"
on public.contact_messages
for insert
to anon, authenticated
with check (status = 'new');

-- Do not allow public visitors to read contact messages.
-- Do not create a public SELECT policy.
