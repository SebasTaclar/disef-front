import { ref, watch } from 'vue'

const FAVORITES_KEY = 'disef-favorites'

const favorites = ref<string[]>(loadFavorites())

function loadFavorites(): string[] {
  try {
    const stored = localStorage.getItem(FAVORITES_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.value))
}

watch(favorites, saveFavorites, { deep: true })

export function useFavorites() {
  const isFavorite = (productId: string): boolean => {
    return favorites.value.includes(productId)
  }

  const toggleFavorite = (productId: string) => {
    const index = favorites.value.indexOf(productId)
    if (index === -1) {
      favorites.value.push(productId)
    } else {
      favorites.value.splice(index, 1)
    }
  }

  return {
    favorites,
    isFavorite,
    toggleFavorite,
  }
}
