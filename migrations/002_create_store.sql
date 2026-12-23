create table if not exists newsletter_subscribers (
  id uuid primary key,
  email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists store_orders (
  id uuid primary key,
  order_number text not null unique,
  email text not null,
  customer_name text not null,
  shipping jsonb not null,
  items jsonb not null,
  discreet_packaging boolean not null default true,
  subtotal numeric(10,2) not null,
  discount numeric(10,2) not null,
  shipping_amount numeric(10,2) not null,
  total numeric(10,2) not null,
  status text not null,
  stripe_session_id text,
  created_at timestamptz not null default now()
);

create index if not exists newsletter_subscribers_created_at_idx
  on newsletter_subscribers (created_at desc);

create index if not exists store_orders_created_at_idx
  on store_orders (created_at desc);
