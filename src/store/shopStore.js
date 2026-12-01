import Vue from 'vue'
import { MOCK_PRODUCTS } from '../data/mockProducts'

const STORAGE_KEYS = {
  CART: 'heroshop_cart_v1',
  CURRENT_USER: 'heroshop_current_user_v1'
}

function normalizeProduct(p) {
  const firstPack = Array.isArray(p.packs) && p.packs.length > 0 ? p.packs[0] : null
  const packs = Array.isArray(p.packs) ? p.packs.map(pk => ({ ...pk })) : []
  const totalPackStock = packs.reduce((sum, pk) => sum + Number(pk.stock || 0), 0)
  return {
    ...p,
    category: p.categoryLabel || p.category || 'ทั่วไป',
    rawCategory: p.category || '',
    petType: p.petType || (p.category === 'dog' || p.category === 'cat' ? p.category : ''),
    ageStage: p.ageStage || p.age || '',
    ageLabel: p.ageLabel || '',
    formula: p.formula || '',
    description: p.description || p.shortDesc || '',
    packs,
    nutrition: {
      protein: '28%',
      fat: '14%',
      fiber: '4%',
      moisture: '10%',
      ...(p.nutrition || {})
    },
    isActive: p.isActive !== false,
    price: p.price != null ? p.price : (firstPack ? firstPack.price : 0),
    stock: packs.length > 0 ? totalPackStock : (p.stock != null ? p.stock : (firstPack ? firstPack.stock : 0))
  }
}

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    // Ignore storage quota errors
  }
}

const API_BASE = (process.env.VUE_APP_API_URL || '').replace(/\/$/, '')

async function apiRequest(url, options = {}) {
  const targetUrl = url.startsWith('/') ? `${API_BASE}${url}` : url
  const res = await fetch(targetUrl, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(data.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์')
  }
  return data
}

export const store = Vue.observable({
  products: MOCK_PRODUCTS.map(normalizeProduct),
  adminProducts: [],
  adminOrders: [],
  adminUsers: [],
  cart: loadJson(STORAGE_KEYS.CART, []),
  currentUser: loadJson(STORAGE_KEYS.CURRENT_USER, null),
  orders: [],
  loadingProducts: false,
  apiError: '',
  isCartDrawerOpen: false,
  searchQuery: ''
})

export function openCartDrawer() {
  store.isCartDrawerOpen = true
}

export function closeCartDrawer() {
  store.isCartDrawerOpen = false
}

export async function fetchProducts() {
  store.loadingProducts = true
  store.apiError = ''
  try {
    const remote = await apiRequest('/api/products')
    if (Array.isArray(remote) && remote.some(p => Array.isArray(p.packs) && p.packs.length > 0)) {
      store.products = remote.map(normalizeProduct)
    } else if (store.products.length === 0) {
      store.products = MOCK_PRODUCTS.map(normalizeProduct)
    }
  } catch (err) {
    if (store.products.length === 0) {
      store.products = MOCK_PRODUCTS.map(normalizeProduct)
    }
  } finally {
    store.loadingProducts = false
  }
}

export async function fetchOrders() {
  if (!store.currentUser) {
    store.orders = []
    return
  }
  const query =
    store.currentUser.role === 'admin'
      ? ''
      : `?userId=${encodeURIComponent(store.currentUser.id)}`
  try {
    store.orders = await apiRequest(`/api/orders${query}`)
  } catch (err) {
    store.apiError = err.message
  }
}

export async function initStore() {
  await fetchProducts()
  if (store.currentUser) {
    await fetchOrders()
  }
}

export function formatCurrency(amount) {
  return Number(amount || 0).toLocaleString('th-TH') + ' ฿'
}

export function getCartCount() {
  return store.cart.reduce((sum, item) => sum + item.quantity, 0)
}

export function getCartTotal() {
  return store.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

function getPackInfo(product, packLabel) {
  const packs = Array.isArray(product && product.packs) ? product.packs : []
  if (packs.length > 0) {
    const matched = packLabel ? packs.find(p => p.label === packLabel) : packs[0]
    if (matched) return matched
  }
  return {
    label: packLabel || '',
    price: Number(product && product.price) || 0,
    stock: Number(product && product.stock) || 0
  }
}

export function addToCart(productOrPayload, quantity = 1) {
  let product = null
  let packLabel = ''
  let isSub = false
  let qty = 1

  if (productOrPayload && productOrPayload.productId && !productOrPayload.name) {
    product = store.products.find(p => String(p.id) === String(productOrPayload.productId))
    packLabel = productOrPayload.packLabel || ''
    isSub = Boolean(productOrPayload.isSub)
    qty = Math.max(1, Number(productOrPayload.qty || productOrPayload.quantity) || 1)
  } else {
    product = productOrPayload
    qty = Math.max(1, Number(quantity) || 1)
    if (product && Array.isArray(product.packs) && product.packs.length > 0) {
      packLabel = product.packs[0].label
    }
  }

  if (!product) return

  const pack = getPackInfo(product, packLabel)
  const unitPrice = isSub ? Math.round(pack.price * 0.9) : pack.price
  const effectivePackLabel = pack.label || ''
  const cartKey = `${product.id}::${effectivePackLabel}::${isSub ? 1 : 0}`

  const existing = store.cart.find(item => (item.cartKey || item.productId) === cartKey)
  if (existing) {
    const maxQty = pack.stock > 0 ? pack.stock : existing.quantity + qty
    existing.quantity = Math.min(existing.quantity + qty, maxQty)
  } else {
    store.cart.push({
      cartKey,
      productId: product.id,
      name: product.name,
      packLabel: effectivePackLabel,
      isSub,
      basePrice: pack.price,
      price: unitPrice,
      image: product.image,
      quantity: Math.min(qty, pack.stock || qty)
    })
  }
  saveJson(STORAGE_KEYS.CART, store.cart)
}

export function updateCartQuantity(keyOrProductId, quantity) {
  const item = store.cart.find(
    i => i.cartKey === keyOrProductId || i.productId === keyOrProductId
  )
  if (!item) return
  const qty = Number(quantity)
  if (qty <= 0) {
    removeFromCart(keyOrProductId)
    return
  }
  const product = store.products.find(p => p.id === item.productId)
  const pack = getPackInfo(product, item.packLabel)
  item.quantity = product && pack.stock > 0 ? Math.min(qty, pack.stock) : qty
  saveJson(STORAGE_KEYS.CART, store.cart)
}

export function removeFromCart(keyOrProductId) {
  const idx = store.cart.findIndex(
    i => i.cartKey === keyOrProductId || i.productId === keyOrProductId
  )
  if (idx !== -1) {
    store.cart.splice(idx, 1)
    saveJson(STORAGE_KEYS.CART, store.cart)
  }
}

export function clearCart() {
  store.cart.splice(0, store.cart.length)
  saveJson(STORAGE_KEYS.CART, store.cart)
}

export async function loginUser(username, password) {
  try {
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })
    store.currentUser = data.user
    saveJson(STORAGE_KEYS.CURRENT_USER, data.user)
    await fetchOrders()
    return { ok: true, user: data.user }
  } catch (err) {
    return { ok: false, message: err.message }
  }
}

export async function registerUser({ username, password, name, email }) {
  try {
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password, name, email })
    })
    store.currentUser = data.user
    saveJson(STORAGE_KEYS.CURRENT_USER, data.user)
    await fetchOrders()
    return { ok: true, user: data.user }
  } catch (err) {
    return { ok: false, message: err.message }
  }
}

export function logoutUser() {
  store.currentUser = null
  store.orders = []
  saveJson(STORAGE_KEYS.CURRENT_USER, null)
}

export async function placeOrder({ shippingName, shippingAddress, shippingPhone }) {
  if (!store.currentUser) {
    return { ok: false, message: 'กรุณาเข้าสู่ระบบก่อนสั่งซื้อ' }
  }
  if (store.cart.length === 0) {
    return { ok: false, message: 'ตะกร้าสินค้าว่างเปล่า' }
  }

  try {
    const data = await apiRequest('/api/orders', {
      method: 'POST',
      body: JSON.stringify({
        userId: store.currentUser.id,
        username: store.currentUser.username,
        shippingName,
        shippingAddress,
        shippingPhone,
        items: store.cart.map(i => ({
          productId: i.productId,
          name: i.name,
          packLabel: i.packLabel || '',
          isSub: Boolean(i.isSub),
          quantity: i.quantity
        }))
      })
    })
    clearCart()
    await fetchProducts()
    await fetchOrders()
    return { ok: true, order: data.order }
  } catch (err) {
    return { ok: false, message: err.message }
  }
}

export async function fetchAdminProducts() {
  try {
    const remote = await apiRequest('/api/admin/products')
    if (Array.isArray(remote)) {
      store.adminProducts = remote.map(normalizeProduct)
    }
  } catch (err) {
    store.apiError = err.message
    if (store.adminProducts.length === 0) {
      store.adminProducts = [...store.products]
    }
  }
}

export async function saveProduct(productData) {
  if (productData.id) {
    await apiRequest(`/api/admin/products/${productData.id}`, {
      method: 'PUT',
      body: JSON.stringify(productData)
    })
  } else {
    await apiRequest('/api/admin/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    })
  }
  await Promise.all([fetchAdminProducts(), fetchProducts()])
}

export async function toggleProductStatus(productId, isActive) {
  await apiRequest(`/api/admin/products/${productId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ isActive })
  })
  await Promise.all([fetchAdminProducts(), fetchProducts()])
}

export async function updateProductStock(productId, payload) {
  await apiRequest(`/api/admin/products/${productId}/stock`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  })
  await Promise.all([fetchAdminProducts(), fetchProducts()])
}

export async function deleteProduct(productId) {
  await apiRequest(`/api/products/${productId}`, { method: 'DELETE' })
  await Promise.all([fetchAdminProducts(), fetchProducts()])
}

export async function fetchAdminOrders({ status = 'all', q = '' } = {}) {
  const params = new URLSearchParams()
  if (status && status !== 'all') params.set('status', status)
  if (q && String(q).trim()) params.set('q', String(q).trim())
  const query = params.toString() ? `?${params.toString()}` : ''
  const data = await apiRequest(`/api/admin/orders${query}`)
  store.adminOrders = Array.isArray(data) ? data : []
  return store.adminOrders
}

export async function updateAdminOrderStatus(orderId, payload) {
  const updated = await apiRequest(`/api/admin/orders/${encodeURIComponent(orderId)}/status`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  })
  await Promise.all([fetchOrders(), fetchAdminProducts(), fetchProducts()])
  return updated
}

export async function updateOrderStatus(orderId, status) {
  await apiRequest(`/api/orders/${encodeURIComponent(orderId)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  })
  await fetchOrders()
}

export async function fetchAdminUsers() {
  const data = await apiRequest('/api/admin/users')
  store.adminUsers = Array.isArray(data) ? data : []
  return store.adminUsers
}

export async function approveAdminUser(userId, isApproved) {
  const data = await apiRequest(`/api/admin/users/${encodeURIComponent(userId)}/approve`, {
    method: 'PATCH',
    body: JSON.stringify({ isApproved: Boolean(isApproved), isApprove: Boolean(isApproved) })
  })
  await fetchAdminUsers()
  return data.user
}
