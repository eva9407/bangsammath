-- Create the dice_rolls table in the public schema
create table public.dice_rolls (
  id uuid default gen_random_uuid() primary key,
  dice1 integer not null check (dice1 >= 1 and dice1 <= 6),
  dice2 integer not null check (dice2 >= 1 and dice2 <= 6),
  sum integer not null check (sum = dice1 + dice2),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.dice_rolls enable row level security;

-- Policy to allow anonymous read (select) access to anyone
create policy "Allow public read access" 
  on public.dice_rolls
  for select 
  using (true);

-- Policy to allow anonymous insert access to anyone
create policy "Allow public insert access" 
  on public.dice_rolls
  for insert 
  with check (true);
