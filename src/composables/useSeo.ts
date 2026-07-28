import { useHead, useSeoMeta } from '@unhead/vue'
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { BRAND } from '@/config/brand'

const SITE_URL = 'https://www.disef.com.co'
const DEFAULT_OG_IMAGE = '/images/logof.png'
const TWITTER_HANDLE = '@disefcolombia'

interface SeoConfig {
  title?: string
  description?: string
  canonical?: string
  ogImage?: string
  ogUrl?: string
  robots?: string
  jsonLd?: Record<string, unknown>
}

const routeSeoMap: Record<string, SeoConfig> = {
  '/': {
    title: `${BRAND.name} | Soluciones de Ingeniería y Diseño`,
    description:
      'DISEF: soluciones de ingeniería, diseño y desarrollo de software a medida. Transformamos ideas en tecnología.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: BRAND.name,
      url: SITE_URL,
      logo: `${SITE_URL}/images/logof.png`,
      description:
        'Soluciones de ingeniería, diseño y desarrollo de software a medida.',
      sameAs: [
        'https://www.facebook.com/disefcolombia/',
        'https://www.instagram.com/disefcolombia/',
        'https://www.tiktok.com/@disefcolombia',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+57 3229118168',
        contactType: 'customer service',
        areaServed: 'CO',
        availableLanguage: 'Spanish',
      },
    },
  },
  '/servicios': {
    title: 'Servicios | DISEF Comercializadora Industrial',
    description:
      'Soluciones integrales para la industria: mantenimiento, diagnóstico, reparación de equipos eléctricos y más.',
    robots: 'index, follow',
  },
  '/productos': {
    title: 'Productos | DISEF Comercializadora Industrial',
    description:
      'Explora nuestro catálogo completo de productos industriales, eléctricos y de tecnología.',
    robots: 'index, follow',
  },
  '/terms-and-conditions': {
    title: 'Políticas y Términos | DISEF',
    description:
      'Políticas de envío, cambios, devoluciones, garantía y términos de uso de DISEF Comercializadora Industrial.',
    robots: 'index, follow',
  },
  '/login': {
    title: 'Iniciar Sesión | DISEF',
    robots: 'noindex, nofollow',
  },
  '/admin/products': {
    title: 'Panel Admin | DISEF',
    robots: 'noindex, nofollow',
  },
}

function formatCategorySlug(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
}

export function useSeo() {
  const route = useRoute()

  const currentSeo = computed<SeoConfig>(() => {
    const path = route.path

    if (routeSeoMap[path]) {
      return routeSeoMap[path]
    }

    if (path.startsWith('/payment/')) {
      return {
        title: 'Procesando Pago | DISEF',
        robots: 'noindex, nofollow',
      }
    }

    const slug = route.params.slug as string | undefined
    if (slug) {
      const categoryTitle = formatCategorySlug(slug)
      return {
        title: `${categoryTitle} | DISEF Comercializadora Industrial`,
        description: `Explora productos de ${categoryTitle} en DISEF. Soluciones industriales de calidad.`,
        robots: 'index, follow',
      }
    }

    return {
      title: `${BRAND.name} | Soluciones de Ingeniería y Diseño`,
      description:
        'DISEF: soluciones de ingeniería, diseño y desarrollo de software a medida.',
      robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    }
  })

  const pageTitle = computed(() => currentSeo.value.title || BRAND.name)
  const pageDescription = computed(
    () =>
      currentSeo.value.description ||
      'DISEF: soluciones de ingeniería, diseño y desarrollo de software a medida.',
  )
  const canonicalUrl = computed(
    () => currentSeo.value.canonical || `${SITE_URL}${route.path}`,
  )
  const ogImageUrl = computed(() => {
    const img = currentSeo.value.ogImage || DEFAULT_OG_IMAGE
    return img.startsWith('http') ? img : `${SITE_URL}${img}`
  })
  const ogUrl = computed(() => currentSeo.value.ogUrl || canonicalUrl.value)

  useHead({
    title: pageTitle,
    htmlAttrs: { lang: 'es' },
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
    ],
  })

  useSeoMeta({
    title: pageTitle,
    description: pageDescription,
    robots: () => currentSeo.value.robots || 'index, follow',
    ogTitle: pageTitle,
    ogDescription: pageDescription,
    ogImage: ogImageUrl,
    ogUrl: ogUrl,
    ogType: 'website',
    ogLocale: 'es_CO',
    ogSiteName: BRAND.name,
    twitterCard: 'summary_large_image',
    twitterTitle: pageTitle,
    twitterDescription: pageDescription,
    twitterImage: ogImageUrl,
    twitterSite: TWITTER_HANDLE,
  })

  const SCRIPT_ID = 'jsonld-seo'

  function removeJsonLd() {
    const existing = document.getElementById(SCRIPT_ID)
    if (existing) existing.remove()
  }

  function insertJsonLd(data: Record<string, unknown>) {
    removeJsonLd()
    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
  }

  watch(
    currentSeo,
    (seo) => {
      if (seo.jsonLd) {
        insertJsonLd(seo.jsonLd)
      } else {
        removeJsonLd()
      }
    },
    { immediate: true },
  )

  function updateSeo(config: Partial<SeoConfig>) {
    const path = route.path
    routeSeoMap[path] = { ...(routeSeoMap[path] || {}), ...config }
  }

  return {
    currentSeo,
    pageTitle,
    pageDescription,
    canonicalUrl,
    ogImageUrl,
    updateSeo,
    SITE_URL,
    DEFAULT_OG_IMAGE,
  }
}
