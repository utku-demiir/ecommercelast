export function slugify(text) {
  if (!text) return 'tum'
  return String(text)
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function categoryDisplayName(cat) {
  if (!cat) return ''
  return cat.name ?? cat.title ?? cat.category_name ?? cat.label ?? ''
}

/**
 * @param product 
 * @param options
 * @param categories 
 */
export function productDetailPath(product, options = {}, categories = []) {
  if (!product || product.id == null) return '/shop'
  let gender = options.gender
  let categoryName = options.categoryName
  let categoryId = options.categoryId ?? product.categoryId ?? 0
  if (gender == null || categoryName == null) {
    const cat = (categories || []).find((c) => c.id === (product.categoryId ?? categoryId))
    if (cat) {
      gender = gender ?? cat.gender ?? 'tum'
      categoryName = categoryName ?? slugify(categoryDisplayName(cat))
      categoryId = cat.id
    }
  }
  gender = gender ?? 'tum'
  categoryName = categoryName ?? 'tum'
  const productNameSlug = slugify(product.name || '')
  return `/shop/${gender}/${categoryName}/${categoryId}/${productNameSlug}/${product.id}`
}
