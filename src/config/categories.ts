export interface CategorySeo {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  ogUrl: string
  twitterCard: string
  twitterImage: string
}

export interface CategoryFilters {
  /** Keywords to match category from backend (cat.name.includes) */
  categoryKeywords: string[]
  /** Keywords to filter showcase products for carousel */
  showcaseKeywords: string[]
  /** Allowed product statuses */
  statusFilter: Array<'available' | 'coming-soon' | 'out-of-stock'>
  /** Default sort order: 'price-desc' | 'price-asc' | 'name' | 'name-desc' */
  sortOrder: 'price-desc' | 'price-asc' | 'name' | 'name-desc'
}

export interface CategoryHero {
  label: string
  title: string
  description: string
  btnText: string
}

export interface CategoryCarousel {
  autoplayIntervalMs: number
  /** Static fallback images if no showcase products available */
  fallbackImages: string[]
}

export interface CategoryInfo {
  title: string
  text: string
}

export interface CategoryImages {
  og: string
  /** Hero fallback images (tries each on error) */
  heroFallbacks: string[]
}

export interface CategoryUi {
  /** 'sidebar' = filters + pagination (CategoryProducts default), 'featured' = carousel + modal */
  mode: 'sidebar' | 'featured'
  productsPerPage: number
  defaultSort: 'featured' | 'name' | 'name-desc'
  /** Whether to show the info section below products */
  showInfoSection: boolean
  /** Whether to show the WhatsApp help section */
  showWhatsappHelp: boolean
}

export interface CategoryConfig {
  slug: string
  nombre: string
  seo: CategorySeo
  filters: CategoryFilters
  hero: CategoryHero
  carousel: CategoryCarousel
  info: CategoryInfo
  images: CategoryImages
  ui: CategoryUi
}

export const categoriesConfig: Record<string, CategoryConfig> = {}

/** All available category slugs */
export const categorySlugs = Object.keys(categoriesConfig) as Array<keyof typeof categoriesConfig>

/** Get config for a slug, or undefined if not found */
export function getCategoryConfig(slug: string): CategoryConfig | undefined {
  return categoriesConfig[slug]
}
