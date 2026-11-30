<template>
  <div>
    <div class="back-row">
      <router-link to="/" class="btn btn-secondary">&larr; กลับไปหน้าร้านค้า</router-link>
    </div>

    <div v-if="!product" class="card not-found">
      <h2>ไม่พบสินค้าที่ต้องการ</h2>
      <router-link to="/" class="btn btn-primary">ดูสินค้าทั้งหมด</router-link>
    </div>

    <div v-else class="card detail-card">
      <div class="detail-image">
        <img :src="product.image" :alt="product.name" @error="onImageError">
      </div>

      <div class="detail-info">
        <span class="category-tag">{{ product.category }}</span>
        <h1>{{ product.name }}</h1>
        <p class="price">{{ formatCurrency(product.price) }}</p>
        <p class="stock" :class="{ 'out-of-stock': product.stock <= 0 }">
          {{ product.stock > 0 ? `มีสินค้าพร้อมส่ง (${product.stock} ชิ้น)` : 'สินค้าหมดชั่วคราว' }}
        </p>
        <p class="description">{{ product.description }}</p>

        <div class="buy-row">
          <label class="qty-label">
            จำนวน:
            <input
              v-model.number="quantity"
              type="number"
              min="1"
              :max="Math.max(1, product.stock)"
              class="qty-input"
              :disabled="product.stock <= 0"
            >
          </label>
          <button
            class="btn btn-primary"
            :disabled="product.stock <= 0"
            @click="handleAdd"
          >
            เพิ่มลงตะกร้า
          </button>
          <router-link to="/cart" class="btn btn-secondary">ไปที่ตะกร้า</router-link>
        </div>

        <p v-if="addedNotice" class="added-notice">{{ addedNotice }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { store, addToCart, formatCurrency } from '../store/shopStore'

export default {
  name: 'ProductDetailView',
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    return {
      quantity: 1,
      addedNotice: ''
    }
  },
  computed: {
    product() {
      return store.products.find(p => String(p.id) === String(this.id)) || null
    }
  },
  methods: {
    formatCurrency,
    onImageError(e) {
      if (!e.target.dataset.fallback) {
        e.target.dataset.fallback = '1'
        e.target.src = '/img/arc-reactor.svg'
      }
    },
    handleAdd() {
      if (!this.product || this.product.stock <= 0) return
      const qty = Math.min(Math.max(1, this.quantity || 1), this.product.stock)
      addToCart(this.product, qty)
      this.addedNotice = `เพิ่ม "${this.product.name}" จำนวน ${qty} ชิ้น ลงตะกร้าแล้ว`
    }
  }
}
</script>

<style scoped>
.back-row {
  margin-bottom: 16px;
}

.not-found {
  text-align: center;
  padding: 40px;
}

.detail-card {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 28px;
  align-items: start;
}

@media (max-width: 768px) {
  .detail-card {
    grid-template-columns: 1fr;
  }
}

.detail-image {
  border-radius: 10px;
  overflow: hidden;
  background: #0f172a;
}

.detail-image img {
  width: 100%;
  display: block;
}

.category-tag {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #2563eb;
  background: #eff6ff;
  padding: 4px 10px;
  border-radius: 999px;
}

.detail-info h1 {
  margin: 10px 0 8px;
}

.price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563eb;
  margin: 0 0 8px;
}

.stock {
  font-weight: 600;
  color: #16a34a;
  margin: 0 0 16px;
}

.out-of-stock {
  color: #dc2626;
}

.description {
  color: #4b5563;
  line-height: 1.6;
  margin-bottom: 24px;
}

.buy-row {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.qty-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.qty-input {
  width: 72px;
  padding: 8px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 1rem;
}

.added-notice {
  margin-top: 14px;
  color: #15803d;
  font-weight: 600;
}
</style>
