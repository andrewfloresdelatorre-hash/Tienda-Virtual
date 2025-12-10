-- Run this in Supabase SQL editor
create extension if not exists "pgcrypto";

create table if not exists categorias (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  created_at timestamptz default now()
);

create table if not exists productos (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text,
  precio numeric not null,
  imagen_url text,
  categoria_id uuid references categorias(id),
  stock int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists usuarios (
  id uuid primary key,
  email text unique,
  nombre text,
  rol text default 'cliente',
  created_at timestamptz default now()
);

create table if not exists carrito_items (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references usuarios(id),
  producto_id uuid references productos(id),
  cantidad int default 1,
  creado_en timestamptz default now()
);

create table if not exists ordenes (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references usuarios(id),
  total numeric,
  estado text default 'pendiente',
  stripe_payment_intent text,
  created_at timestamptz default now()
);

create table if not exists orden_items (
  id uuid primary key default gen_random_uuid(),
  orden_id uuid references ordenes(id),
  producto_id uuid references productos(id),
  cantidad int,
  precio_unitario numeric
);
