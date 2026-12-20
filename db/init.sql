CREATE TYPE order_status AS ENUM ('new','paid','assembling','shipping','delivered','cancelled');

CREATE TABLE customers (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL
);

CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  status order_status NOT NULL DEFAULT 'new',
  total NUMERIC(12,2) NOT NULL CHECK (total >= 0),
  address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  qty INT NOT NULL CHECK (qty > 0),
  price NUMERIC(12,2) NOT NULL
);
CREATE INDEX idx_orders_customer ON orders(customer_id, created_at DESC);