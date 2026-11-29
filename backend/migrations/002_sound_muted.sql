-- Run once in the Supabase SQL editor (Project -> SQL Editor). Safe to run again.
-- Account-level mute: the website's "Chirps" switch sets this, and the robot silences its buzzer when it is true.
alter table users add column if not exists sound_muted boolean not null default false;
