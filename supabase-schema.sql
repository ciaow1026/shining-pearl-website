-- ===== 修复：用 IF NOT EXISTS 跳过已存在的表 =====

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_zh TEXT,
  name_ar TEXT,
  parent_id INTEGER REFERENCES categories(id),
  image TEXT,
  description_en TEXT,
  description_zh TEXT,
  description_ar TEXT,
  specs TEXT,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_zh TEXT,
  name_ar TEXT,
  category TEXT NOT NULL,
  description TEXT,
  features TEXT,
  specs TEXT,
  images TEXT,
  price TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  product TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS videos (
  id SERIAL PRIMARY KEY,
  title_en TEXT NOT NULL,
  title_zh TEXT,
  title_ar TEXT,
  url TEXT NOT NULL,
  description TEXT,
  thumbnail TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settings (
  id INTEGER PRIMARY KEY DEFAULT 1,
  hero_title_en TEXT DEFAULT 'Shining Pearl | Premium Building Materials',
  hero_title_zh TEXT DEFAULT 'Shining Pearl | 高端建筑装饰材料',
  hero_title_ar TEXT DEFAULT 'Shining Pearl | مواد البناء الفاخرة',
  contact_address_en TEXT DEFAULT 'Riyadh, Saudi Arabia',
  contact_address_zh TEXT DEFAULT '沙特阿拉伯，利雅得',
  contact_address_ar TEXT DEFAULT 'الرياض، المملكة العربية السعودية',
  contact_phone TEXT DEFAULT '+966 XX XXX XXXX',
  contact_email TEXT DEFAULT 'info@shiningpearl.com',
  contact_hours_en TEXT DEFAULT 'Sunday - Thursday: 8:00 AM - 6:00 PM',
  contact_hours_zh TEXT DEFAULT '周日至周四：上午8:00 - 下午6:00',
  contact_hours_ar TEXT DEFAULT 'الأحد - الخميس: 8:00 صباحاً - 6:00 مساءً',
  map_url TEXT DEFAULT '',
  about_brief_en TEXT DEFAULT '',
  about_brief_zh TEXT DEFAULT '',
  about_brief_ar TEXT DEFAULT '',
  about_intro_en TEXT DEFAULT '',
  about_intro_zh TEXT DEFAULT '',
  about_intro_ar TEXT DEFAULT ''
);

-- 插入默认分类（仅当表为空时）
INSERT INTO categories (name_en, name_zh, name_ar, parent_id, sort_order)
SELECT 'WPC Doors', 'WPC门', 'أبواب WPC', NULL, 1
WHERE NOT EXISTS (SELECT 1 FROM categories);

INSERT INTO categories (name_en, name_zh, name_ar, parent_id, sort_order)
SELECT 'Aluminum Windows & Doors', '铝合金门窗', 'نوافذ وأبواب ألومنيوم', NULL, 2
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name_en = 'Aluminum Windows & Doors');

INSERT INTO categories (name_en, name_zh, name_ar, parent_id, sort_order)
SELECT 'Office Partitions', '办公隔断', 'فواصل المكاتب', NULL, 3
WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name_en = 'Office Partitions');

-- 插入默认设置
INSERT INTO settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
