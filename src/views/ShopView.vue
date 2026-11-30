<template>
  <div class="shop-page">
    <section class="shop-header">
      <div>
        <h1>HeroShop Collectibles</h1>
        <p class="subtitle">ของสะสมซูเปอร์ฮีโร่ลิขสิทธิ์แท้ พร้อมส่งทั่วประเทศ</p>
      </div>
      <div class="filters">
        <input
          v-model.trim="searchQuery"
          type="text"
          class="input-control"
          placeholder="ค้นหาสินค้า..."
        >
        <select v-model="selectedCategory" class="input-control">
          <option value="All">ทุกหมวดหมู่</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>
    </section>

    <div v-if="toastMessage" class="toast">{{ toastMessage }}</div>

    <div v-if="filteredProducts.length === 0" class="card empty-state">
      <p>ไม่พบสินค้าที่ตรงกับคำค้นหา</p>
    </div>

    <div v-else class="product-grid">
      <article v-for="product in filteredProducts" :key="product.id" class="card product-card">
        <router-link :to="{ name: 'product-detail', params: { id: product.id } }" class="image-wrap">
          <img :src="product.image" :alt="product.name" @error="onImageError">
        </router-link>

        <div class="product-body">
          <span class="category-tag">{{ product.category }}</span>
          <router-link :to="{ name: 'product-detail', params: { id: product.id } }" class="product-title">
            {{ product.name }}
          </router-link>
          <p class="product-desc">{{ product.description }}</p>

          <div class="product-meta">
            <span class="price">{{ formatCurrency(product.price) }}</span>
            <span class="stock" :class="{ 'out-of-stock': product.stock <= 0 }">
              {{ product.stock > 0 ? `คงเหลือ ${product.stock}` : 'สินค้าหมด' }}
            </span>
          </div>

          <div class="product-actions">
            <router-link
              :to="{ name: 'product-detail', params: { id: product.id } }"
              class="btn btn-secondary"
            >
              รายละเอียด
            </router-link>
            <button
              class="btn btn-primary"
              :disabled="product.stock <= 0"
              @click="handleAddToCart(product)"
            >
              เพิ่มลงตะกร้า
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script>
import { store, addToCart, formatCurrency } from '../store/shopStore'

export default {
  name: 'ShopView',
  data() {
    return {
      searchQuery: '',
      selectedCategory: 'All',
      toastMessage: '',
      toastTimer: null
    }
  },
  computed: {
    categories() {
      const set = new Set(store.products.map(p => p.category))
      return Array.from(set)
    },
    filteredProducts() {
      const q = this.searchQuery.toLowerCase()
      return store.products.filter(p => {
        const matchesCat = this.selectedCategory === 'All' || p.category === this.selectedCategory
        const matchesQuery =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        return matchesCat && matchesQuery
      })
    }
  },
  beforeDestroy() {
    if (this.toastTimer) clearTimeout(this.toastTimer)
  },
  methods: {
    formatCurrency,
    onImageError(e) {
      if (!e.target.dataset.fallback) {
        e.target.dataset.fallback = '1'
        e.target.src = '/img/arc-reactor.svg'
      }
    },
    handleAddToCart(product) {
      addToCart(product, 1)
      this.toastMessage = `เพิ่ม "${product.name}" ลงตะกร้าแล้ว`
      if (this.toastTimer) clearTimeout(this.toastTimer)
      this.toastTimer = setTimeout(() => {
        this.toastMessage = ''
      }, 2200)
    }
  }
}
</script>

<style scoped>
.shop-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.shop-header h1 {
  margin: 0 0 6px;
  font-size: 1.8rem;
}

.subtitle {
  margin: 0;
  color: #6b7280;
}

.filters {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.input-control {
  padding: 9px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
  background: #ffffff;
}

.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: #111827;
  color: #ffffff;
  padding: 12px 18px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.2);
  z-index: 50;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #6b7280;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

.product-card {
  display: flex;
  flex-direction: column;
  padding: 0;
  overflow: hidden;
}

.image-wrap {
  display: block;
  background: #0f172a;
  aspect-ratio: 16 / 11;
  overflow: hidden;
}

.image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.product-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.category-tag {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 600;
  color: #2563eb;
  background: #eff6ff;
  padding: 3px 8px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.product-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #111827;
  text-decoration: none;
  margin-bottom: 6px;
}

.product-title:hover {
  color: #2563eb;
}

.product-desc {
  font-size: 0.9rem;
  color: #4b5563;
  margin: 0 0 14px;
  flex: 1;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.price {
  font-size: 1.15rem;
  font-weight: 700;
  color: #111827;
}

.stock {
  font-size: 0.85rem;
  color: #16a34a;
  font-weight: 600;
}

.out-of-stock {
  color: #dc2626;
}

.product-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
</style>
