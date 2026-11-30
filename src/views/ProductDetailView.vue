<template>
  <div class="detail-page">
    <div class="back-row">
      <router-link to="/" class="btn btn-secondary">&larr; กลับไปหน้าร้านค้า</router-link>
    </div>

    <div v-if="!product" class="card not-found">
      <h2>ไม่พบสินค้าที่ต้องการ</h2>
      <p class="muted">สินค้าอาจถูกลบหรือย้ายหมวดหมู่แล้ว</p>
      <router-link to="/" class="btn btn-primary">ดูสินค้าทั้งหมด</router-link>
    </div>

    <div v-else class="card detail-card">
      <div class="detail-image">
        <img :src="product.image" :alt="product.name" @error="onImageError">
      </div>

      <div class="detail-info">
        <span class="category-tag">{{ product.category || 'ทั่วไป' }}</span>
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
  margin-bottom: 18px;
}

.not-found {
  text-align: center;
  padding: 48px 24px;
}

.muted {
  color: #5E6863;
  margin-bottom: 20px;
}

.detail-card {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 32px;
  align-items: start;
}

@media (max-width: 768px) {
  .detail-card {
    grid-template-columns: 1fr;
  }
}

.detail-image {
  border-radius: 16px;
  overflow: hidden;
  background: #F2EDE4;
  border: 1px solid #E6DFD3;
}

.detail-image img {
  width: 100%;
  display: block;
  object-fit: cover;
}

.category-tag {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #2B4D3F;
  background: #EAF1ED;
  padding: 4px 12px;
  border-radius: 999px;
}

.detail-info h1 {
  margin: 12px 0 8px;
  color: #1E2421;
  font-size: 1.75rem;
}

.price {
  font-size: 1.6rem;
  font-weight: 700;
  color: #3D6B58;
  margin: 0 0 8px;
}

.stock {
  font-weight: 600;
  font-size: 0.92rem;
  color: #2B4D3F;
  margin: 0 0 18px;
}

.out-of-stock {
  color: #C86D51;
}

.description {
  color: #5E6863;
  line-height: 1.7;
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
  color: #1E2421;
}

.qty-input {
  width: 76px;
  padding: 9px 12px;
  border: 1px solid #E2DAD0;
  background-color: #FAF8F5;
  border-radius: 12px;
  font-size: 1rem;
  color: #1E2421;
}

.qty-input:focus {
  outline: none;
  border-color: #3D6B58;
  background-color: #FFFFFF;
}

.added-notice {
  margin-top: 16px;
  padding: 10px 14px;
  border-radius: 12px;
  background-color: #EAF1ED;
  color: #2B4D3F;
  font-weight: 600;
  font-size: 0.92rem;
}
</style>
