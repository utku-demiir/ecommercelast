import api from '../../api/axios'

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x300?text=Urun'
const API_BASE_URL = api.defaults.baseURL || 'https://workintech-fe-ecommerce.onrender.com'

function resolveImageUrl(value) {
  if (value == null || value === '') return null
  const str = String(value).trim()
  if (!str) return null
  if (/^https?:\/\//i.test(str)) return str
  if (str.startsWith('//')) return `https:${str}`
  const base = API_BASE_URL.replace(/\/$/, '')
  const path = str.startsWith('/') ? str : `/${str}`
  return `${base}${path}`
}

function getRawImageUrl(raw) {
  const v =
    raw?.image ??
    raw?.image_url ??
    raw?.imageUrl ??
    raw?.img ??
    raw?.photo ??
    raw?.thumbnail ??
    raw?.picture
  if (v != null && v !== '') {
    if (typeof v === 'string') return v
    if (typeof v === 'object' && (v.url || v.src)) return v.url || v.src
  }
  const arr = raw?.images
  if (Array.isArray(arr) && arr.length > 0) {
    const first = arr[0]
    return typeof first === 'string' ? first : first?.url ?? first?.src ?? null
  }
  return null
}

export function normalizeProduct(raw) {
  if (!raw) return null
  const categoryStr =
    typeof raw.category === 'string'
      ? raw.category
      : raw.category?.name ?? raw.categoryName ?? ''
  const rawImage = getRawImageUrl(raw)
  const image = rawImage ? resolveImageUrl(rawImage) : null
  return {
    id: raw.id,
    name: raw.name ?? raw.title ?? '',
    price: Number(raw.price) || 0,
    image: image || PLACEHOLDER_IMAGE,
    description: raw.description ?? raw.desc ?? '',
    category: categoryStr,
    categoryId: raw.category_id ?? raw.categoryId ?? null,
    stock: Number(raw.stock) ?? Number(raw.stock_count) ?? 0
  }
}

export function parseProductsResponse(data) {
  const total = data?.total ?? 0
  const raw = data?.products ?? data?.data ?? data
  const arr = Array.isArray(raw) ? raw : []
  const products = arr.map(normalizeProduct).filter(Boolean)
  return { total, products }
}
