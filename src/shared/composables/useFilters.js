import { reactive, computed, unref } from 'vue'

export const useFilters = (itemsRef, initialFilters = {}, matcher) => {
  const filters = reactive({ ...initialFilters })

  const defaultMatcher = (item) => {
    return Object.entries(filters).every(([key, value]) => {
      if (value === '' || value === null || value === undefined) return true
      const target = item[key]
      if (typeof value === 'string') {
        return String(target ?? '').toLowerCase().includes(value.toLowerCase())
      }
      if (Array.isArray(value)) {
        return value.includes(target)
      }
      return target === value
    })
  }

  const filterLogic = matcher || defaultMatcher

  const filteredItems = computed(() => {
    const items = unref(itemsRef) ?? []
    return items.filter((item) => filterLogic(item, filters))
  })

  const setFilter = (key, value) => {
    filters[key] = value
  }

  const resetFilters = () => {
    Object.keys(filters).forEach((key) => {
      filters[key] = initialFilters[key] ?? ''
    })
  }

  return {
    filters,
    filteredItems,
    setFilter,
    resetFilters
  }
}
