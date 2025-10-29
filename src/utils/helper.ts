export const mdShortenString = (original: string) => {
  if (original.length < 4) return original

  const prefix = original.slice(0, 6)
  const middle = '....'
  const suffix = original.slice(-6)

  return `${prefix}${middle}${suffix}`
}

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)

  return `${date.getUTCFullYear()}/${String(date.getUTCMonth() + 1).padStart(2, '0')}/${String(
    date.getUTCDate()
  ).padStart(2, '0')}`
}

export const capitalizeFirstLetter = (type: string): string => {
  if (!type) {
    return type
  }

  return type.charAt(0).toUpperCase() + type.slice(1)
}
