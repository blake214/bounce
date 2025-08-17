export const isValidDateRange = (
  start: Date,
  end: Date,
  maxDays = 7
): boolean => {
  const diffDays = Math.ceil((+end - +start) / (1000 * 60 * 60 * 24))
  return diffDays >= 0 && diffDays <= maxDays
}
