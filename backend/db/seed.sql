insert into authors (id,name)
values (uuid_generate_v4(),'George Orwell')
on conflict (name) do nothing;

insert into authors (id,name)
values (uuid_generate_v4(),'J. K. Rowling')
on conflict (name) do nothing;
