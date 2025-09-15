insert into authors (id, name)
values (uuid_generate_v4(), 'George Orwell')
on conflict (name) do nothing;

insert into authors (id, name)
values (uuid_generate_v4(), 'J. K. Rowling')
on conflict (name) do nothing;

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), '1984', a.id, '1949-06-08', 'AVAILABLE'
from authors a
where a.name = 'George Orwell'
  and not exists (
    select 1 from books b where b.title = '1984' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Animal Farm', a.id, '1945-08-17', 'AVAILABLE'
from authors a
where a.name = 'George Orwell'
  and not exists (
    select 1 from books b where b.title = 'Animal Farm' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Homage to Catalonia', a.id, '1938-04-25', 'AVAILABLE'
from authors a
where a.name = 'George Orwell'
  and not exists (
    select 1 from books b where b.title = 'Homage to Catalonia' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Down and Out in Paris and London', a.id, '1933-01-09', 'AVAILABLE'
from authors a
where a.name = 'George Orwell'
  and not exists (
    select 1 from books b where b.title = 'Down and Out in Paris and London' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Burmese Days', a.id, '1934-10-25', 'AVAILABLE'
from authors a
where a.name = 'George Orwell'
  and not exists (
    select 1 from books b where b.title = 'Burmese Days' and b.author_id = a.id
  );


insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Philosopher''s Stone', a.id, '1997-06-26', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Philosopher''s Stone' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Chamber of Secrets', a.id, '1998-07-02', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Chamber of Secrets' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Prisoner of Azkaban', a.id, '1999-07-08', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Prisoner of Azkaban' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Goblet of Fire', a.id, '2000-07-08', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Goblet of Fire' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Order of the Phoenix', a.id, '2003-06-21', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Order of the Phoenix' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Half-Blood Prince', a.id, '2005-07-16', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Half-Blood Prince' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Harry Potter and the Deathly Hallows', a.id, '2007-07-21', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Harry Potter and the Deathly Hallows' and b.author_id = a.id
  );

insert into books (id, title, author_id, published_at, status)
select uuid_generate_v4(), 'Fantastic Beasts and Where to Find Them', a.id, '2001-03-01', 'AVAILABLE'
from authors a
where a.name = 'J. K. Rowling'
  and not exists (
    select 1 from books b where b.title = 'Fantastic Beasts and Where to Find Them' and b.author_id = a.id
  );
