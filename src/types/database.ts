export type Locale = 'zh' | 'en' | 'ru'

export interface Category {
  id: string
  parent_id: string | null
  name_zh: string
  name_en: string
  name_ru: string
  slug: string
  description_zh: string | null
  description_en: string | null
  description_ru: string | null
  image_url: string | null
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Brand {
  id: string
  name_zh: string
  name_en: string
  name_ru: string
  slug: string
  logo_url: string | null
  description_zh: string | null
  description_en: string | null
  description_ru: string | null
  website: string | null
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  category_id: string | null
  brand_id: string | null
  name_zh: string
  name_en: string
  name_ru: string
  slug: string
  oem_code: string | null
  product_code: string | null
  description_zh: string | null
  description_en: string | null
  description_ru: string | null
  specs: Record<string, any>
  applicable_models: string[] | null
  images: string[]
  cover_image: string | null
  price_range: string | null
  stock_status: 'in_stock' | 'out_of_stock' | 'pre_order'
  is_featured: boolean
  is_active: boolean
  sort_order: number
  view_count: number
  created_at: string
  updated_at: string
  // joined
  category?: Category | null
  brand?: Brand | null
}

export interface Banner {
  id: string
  title_zh: string | null
  title_en: string | null
  title_ru: string | null
  subtitle_zh: string | null
  subtitle_en: string | null
  subtitle_ru: string | null
  image_url: string
  link_url: string | null
  button_text_zh: string | null
  button_text_en: string | null
  button_text_ru: string | null
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Certificate {
  id: string
  title_zh: string
  title_en: string
  title_ru: string
  image_url: string
  description_zh: string | null
  description_en: string | null
  description_ru: string | null
  sort_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface InquiryItem {
  product_id: string
  name: string
  oem_code?: string
  product_code?: string
  quantity: number
  note?: string
}

export interface Inquiry {
  id: string
  inquiry_no: string
  company_name: string | null
  contact_name: string
  email: string | null
  phone: string | null
  country: string | null
  message: string | null
  items: InquiryItem[]
  status: 'pending' | 'processing' | 'replied' | 'closed'
  admin_note: string | null
  created_at: string
  updated_at: string
}

export interface SiteSettings {
  id: number
  company_name_zh: string
  company_name_en: string
  company_name_ru: string
  phone: string | null
  email: string | null
  whatsapp: string | null
  address_zh: string | null
  address_en: string | null
  address_ru: string | null
  about_zh: string | null
  about_en: string | null
  about_ru: string | null
  stat_countries: number
  stat_customers: number
  stat_products: number
  stat_years: number
  facebook: string | null
  instagram: string | null
  youtube: string | null
  updated_at: string
}

export interface Post {
  id: string
  title_zh: string
  title_en: string
  title_ru: string
  slug: string
  content_zh: string | null
  content_en: string | null
  content_ru: string | null
  cover_image: string | null
  is_published: boolean
  published_at: string | null
  sort_order: number
  created_at: string
  updated_at: string
}
