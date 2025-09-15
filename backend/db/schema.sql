DROP INDEX IF EXISTS idx_loans_book_open;
DROP INDEX IF EXISTS idx_authors_name;

DROP TABLE IF EXISTS loans CASCADE;
DROP TABLE IF EXISTS books CASCADE;
DROP TABLE IF EXISTS authors CASCADE;
DROP TABLE IF EXISTS users CASCADE;

create extension if not exists "uuid-ossp";

create table if not exists users (
  id uuid primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  role text not null default 'ADMIN',
  created_at timestamptz not null default now()
);

create table if not exists authors (
  id uuid primary key,
  name text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists books (
  id uuid primary key,
  title text not null,
  author_id uuid not null references authors(id) on delete restrict,
  published_at date not null,
  status text not null default 'AVAILABLE' check (status in ('AVAILABLE','LOANED')),
  created_at timestamptz not null default now()
);

create table loans (
  id uuid primary key,
  book_id uuid not null references books(id) on delete cascade,
  loaned_at timestamptz not null,
  due_at date not null,
  returned_at timestamptz,
  borrower_name text not null,
  borrower_contact text
);

create index if not exists idx_loans_book_open
  on loans(book_id) where returned_at is null;

create index if not exists idx_authors_name on authors(name);