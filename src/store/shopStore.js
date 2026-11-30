import Vue from 'vue'

const STORAGE_KEYS = {
  CART: 'heroshop_cart_v1',
  CURRENT_USER: 'heroshop_current_user_v1'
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

async function apiRequest(url, options = {}) {
  const res = await fetch(url, {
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
  products: [],
  cart: loadJson(STORAGE_KEYS.CART, []),
  currentUser: loadJson(STORAGE_KEYS.CURRENT_USER, null),
  orders: [],
  loadingProducts: false,
  apiError: ''
})

export async function fetchProducts() {
  store.loadingProducts = true
  store.apiError = ''
  try {
    store.products = await apiRequest('/api/products')
  } catch (err) {
    store.apiError = err.message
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

export function addToCart(product, quantity = 1) {
  const qty = Math.max(1, Number(quantity) || 1)
  const existing = store.cart.find(item => item.productId === product.id)
  if (existing) {
    const maxQty = product.stock > 0 ? product.stock : existing.quantity + qty
    existing.quantity = Math.min(existing.quantity + qty, maxQty)
  } else {
    store.cart.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: Math.min(qty, product.stock || qty)
    })
  }
  saveJson(STORAGE_KEYS.CART, store.cart)
}

export function updateCartQuantity(productId, quantity) {
  const item = store.cart.find(i => i.productId === productId)
  if (!item) return
  const qty = Number(quantity)
  if (qty <= 0) {
    removeFromCart(productId)
    return
  }
  const product = store.products.find(p => p.id === productId)
  item.quantity = product && product.stock > 0 ? Math.min(qty, product.stock) : qty
  saveJson(STORAGE_KEYS.CART, store.cart)
}

export function removeFromCart(productId) {
  const idx = store.cart.findIndex(i => i.productId === productId)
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

export async function saveProduct(productData) {
  if (productData.id) {
    await apiRequest(`/api/products/${productData.id}`, {
      method: 'PUT',
      body: JSON.stringify(productData)
    })
  } else {
    await apiRequest('/api/products', {
      method: 'POST',
      body: JSON.stringify(productData)
    })
  }
  await fetchProducts()
}

export async function deleteProduct(productId) {
  await apiRequest(`/api/products/${productId}`, { method: 'DELETE' })
  await fetchProducts()
}

export async function updateOrderStatus(orderId, status) {
  await apiRequest(`/api/orders/${encodeURIComponent(orderId)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  })
  await fetchOrders()
}
