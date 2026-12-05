-- =============================================
-- 乌鲁木齐汽配公司 - 数据库结构
-- 请在 Supabase → SQL Editor 中执行此文件
-- =============================================

-- 启用 UUID 扩展
create extension if not exists "uuid-ossp";

-- =============================================
-- 1. 分类表 (支持多级)
-- =============================================
create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  parent_id uuid references categories(id) on delete set null,
  name_zh text not null,
  name_en text not null,
  name_ru text not null default '',
  slug text unique not null,
  description_zh text,
  description_en text,
  description_ru text,
  image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============================================
-- 2. 品牌表
-- =============================================
create table if not exists brands (
  id uuid primary key default uuid_generate_v4(),
  name_zh text not null,
  name_en text not null,
  name_ru text not null default '',
  slug text unique not null,
  logo_url text,
  description_zh text,
  description_en text,
  description_ru text,
  website text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============================================
-- 3. 产品表
-- =============================================
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references categories(id) on delete set null,
  brand_id uuid references brands(id) on delete set null,
  name_zh text not null,
  name_en text not null,
  name_ru text not null default '',
  slug text unique not null,
  oem_code text,                          -- OEM 号
  product_code text,                      -- 我们自己的产品编码
  description_zh text,
  description_en text,
  description_ru text,
  specs jsonb default '{}',               -- 规格参数
  applicable_models text[],               -- 适用车型数组
  images text[] default '{}',             -- 产品图片 URL 数组
  cover_image text,                       -- 封面图
  price_range text,                       -- 价格区间（可选显示）
  stock_status text default 'in_stock',   -- in_stock / out_of_stock / pre_order
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order int not null default 0,
  view_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 产品搜索索引
create index if not exists idx_products_oem on products(oem_code);
create index if not exists idx_products_code on products(product_code);
create index if not exists idx_products_category on products(category_id);
create index if not exists idx_products_brand on products(brand_id);
create index if not exists idx_products_active on products(is_active);

-- =============================================
-- 4. 首页轮播图
-- =============================================
create table if not exists banners (
  id uuid primary key default uuid_generate_v4(),
  title_zh text,
  title_en text,
  title_ru text,
  subtitle_zh text,
  subtitle_en text,
  subtitle_ru text,
  image_url text not null,
  link_url text,
  button_text_zh text,
  button_text_en text,
  button_text_ru text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============================================
-- 5. 证书表
-- =============================================
create table if not exists certificates (
  id uuid primary key default uuid_generate_v4(),
  title_zh text not null,
  title_en text not null,
  title_ru text not null default '',
  image_url text not null,
  description_zh text,
  description_en text,
  description_ru text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============================================
-- 6. 询价单
-- =============================================
create table if not exists inquiries (
  id uuid primary key default uuid_generate_v4(),
  inquiry_no text unique not null,        -- 询价单号
  company_name text,
  contact_name text not null,
  email text,
  phone text,
  country text,
  message text,
  items jsonb not null default '[]',      -- 询价产品列表 [{product_id, name, oem, qty, note}]
  status text not null default 'pending', -- pending / processing / replied / closed
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inquiries_status on inquiries(status);
create index if not exists idx_inquiries_created on inquiries(created_at desc);

-- =============================================
-- 7. 网站设置（单行配置）
-- =============================================
create table if not exists site_settings (
  id int primary key default 1 check (id = 1),
  company_name_zh text default '乌鲁木齐汽配公司',
  company_name_en text default 'Urumqi Auto Parts Company',
  company_name_ru text default 'Автозапчасти Урумчи',
  phone text,
  email text,
  whatsapp text,
  address_zh text,
  address_en text,
  address_ru text,
  about_zh text,
  about_en text,
  about_ru text,
  -- 统计数字
  stat_countries int default 0,
  stat_customers int default 0,
  stat_products int default 0,
  stat_years int default 0,
  -- 社交媒体
  facebook text,
  instagram text,
  youtube text,
  updated_at timestamptz not null default now()
);

-- 插入默认设置
insert into site_settings (id) values (1) on conflict (id) do nothing;

-- =============================================
-- 8. 新闻/文章（可选）
-- =============================================
create table if not exists posts (
  id uuid primary key default uuid_generate_v4(),
  title_zh text not null,
  title_en text not null,
  title_ru text not null default '',
  slug text unique not null,
  content_zh text,
  content_en text,
  content_ru text,
  cover_image text,
  is_published boolean not null default false,
  published_at timestamptz,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- =============================================
-- Storage Buckets（需要在 Storage 页面手动创建，或执行下面）
-- =============================================
-- 建议创建以下 buckets（public）：
-- 1. banners
-- 2. products
-- 3. brands
-- 4. certificates
-- 5. posts
-- 6. general

-- =============================================
-- RLS 策略（简化版，后台用 service_role 绕过）
-- =============================================

alter table categories enable row level security;
alter table brands enable row level security;
alter table products enable row level security;
alter table banners enable row level security;
alter table certificates enable row level security;
alter table inquiries enable row level security;
alter table site_settings enable row level security;
alter table posts enable row level security;

-- 公开读
create policy "Public read categories" on categories for select using (is_active = true);
create policy "Public read brands" on brands for select using (is_active = true);
create policy "Public read products" on products for select using (is_active = true);
create policy "Public read banners" on banners for select using (is_active = true);
create policy "Public read certificates" on certificates for select using (is_active = true);
create policy "Public read settings" on site_settings for select using (true);
create policy "Public read posts" on posts for select using (is_published = true);

-- 允许任何人提交询价
create policy "Anyone can insert inquiry" on inquiries for insert with check (true);

-- 注意：写操作（insert/update/delete）建议只通过 service_role（后台）进行
