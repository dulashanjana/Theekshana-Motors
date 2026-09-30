-- Spare Parts Table
CREATE TABLE IF NOT EXISTS spare_parts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(100) NOT NULL, -- e.g., Bajaj, Honda, TVS, Yamaha
    model VARCHAR(100) NOT NULL, -- e.g., CT 100, Pulsar 150, FZ
    category VARCHAR(100) NOT NULL, -- e.g., Brakes, Engine, Suspension
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image_url TEXT,
    created_at TIMESTAMP WITH TIMEZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Data
INSERT INTO spare_parts (name, brand, model, category, price, stock, image_url) VALUES
('Front Brake Pads', 'Bajaj', 'CT 100', 'Brakes', 1250.00, 15, 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=400&q=80'),
('Rear Brake Shoes', 'Bajaj', 'Pulsar 150', 'Brakes', 1850.00, 10, 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=400&q=80'),
('Air Filter Element', 'Honda', 'Dio', 'Engine', 950.00, 25, 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80'),
('Engine Oil Filter', 'Yamaha', 'FZ V3', 'Engine', 650.00, 30, 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80');


CREATE TABLE IF NOT EXISTS shop_status (
  id INT PRIMARY KEY DEFAULT 1,
  is_override BOOLEAN DEFAULT FALSE, -- Admin විසින් Urgent Closed / Special Event දමා ඇත්දැයි පරීක්ෂා කිරීමට
  override_status VARCHAR(20) DEFAULT 'OPEN', -- 'OPEN', 'CLOSED', 'SPECIAL_EVENT'
  special_message TEXT DEFAULT '', -- Special announcement message එක
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);


INSERT INTO shop_status (id, is_override, override_status, special_message)
VALUES (1, FALSE, 'OPEN', '')
ON CONFLICT (id) DO NOTHING;