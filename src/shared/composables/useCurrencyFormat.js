export const useCurrencyFormat = (locale = 'es-CO', currency = 'COP') => {
  const formatCurrency = (value = 0) => {
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 0
    })

    return formatter.format(Number(value) || 0)
  }

  return { formatCurrency }
}
