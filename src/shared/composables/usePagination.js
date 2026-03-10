import { ref, computed, watch, unref } from 'vue'

export const usePagination = (itemsRef, initialSize = 10) => {
  const currentPage = ref(1)
  const pageSize = ref(initialSize)

  const items = computed(() => unref(itemsRef) ?? [])

  const totalPages = computed(() => {
    return Math.max(1, Math.ceil(items.value.length / pageSize.value))
  })

  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * pageSize.value
    return items.value.slice(start, start + pageSize.value)
  })

  const setPage = (page) => {
    const parsed = Number(page)
    if (!Number.isNaN(parsed)) {
      currentPage.value = Math.min(Math.max(parsed, 1), totalPages.value)
    }
  }

  const nextPage = () => setPage(currentPage.value + 1)
  const prevPage = () => setPage(currentPage.value - 1)

  watch(items, () => {
    setPage(1)
  })

  return {
    currentPage,
    pageSize,
    totalPages,
    paginatedItems,
    setPage,
    nextPage,
    prevPage
  }
}
