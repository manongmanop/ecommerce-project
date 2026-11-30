<template>
  <div class="shop-page">
    <!-- Hero Banner -->
    <section class="hero-banner">
      <div class="hero-copy">
        <span class="hero-badge">สูตรโฮลิสติก วัตถุดิบ Human-Grade</span>
        <h1>Paws &amp; Table</h1>
        <p class="subtitle">
          อาหารสุนัขและแมวเกรดพรีเมียม คัดสรรโปรตีนแท้ เพื่อสุขภาพที่ดีของลูกรัก พร้อมส่งทั่วประเทศ
        </p>
      </div>

      <div class="hero-stats">
        <div class="stat-pill">
          <strong>100%</strong>
          <span>เนื้อสัตว์แท้</span>
        </div>
        <div class="stat-pill">
          <strong>Grain-Free</strong>
          <span>ลดโอกาสแพ้</span>
        </div>
        <div class="stat-pill">
          <strong>ส่งไว</strong>
          <span>แพ็กสดใหม่ทุกวัน</span>
        </div>
      </div>
    </section>

    <!-- Search & Filter Bar -->
    <section class="toolbar card">
      <div class="toolbar-top">
        <div class="pet-pills" role="group" aria-label="ชนิดของสัตว์">
          <span class="filter-label">ชนิดสัตว์:</span>
          <button
            v-for="pet in petTypeOptions"
            :key="pet.value"
            type="button"
            class="pill-btn"
            :class="{ active: selectedPetType === pet.value }"
            @click="selectedPetType = pet.value"
          >
            {{ pet.label }}
          </button>
        </div>

        <div class="search-wrap">
          <input
            v-model.trim="searchQuery"
            type="text"
            class="input-control search-input"
            placeholder="ค้นหาชื่อสินค้า สูตรอาหาร หรือวัตถุดิบแบบเรียลไทม์..."
            aria-label="ค้นหาชื่อสินค้า"
          >
          <button
            v-if="searchQuery"
            type="button"
            class="clear-btn"
            aria-label="ล้างคำค้นหา"
            @click="searchQuery = ''"
          >
            &times;
          </button>
        </div>
      </div>

      <div class="toolbar-filters">
        <select v-model="selectedAgeStage" class="input-control" aria-label="กรองตามช่วงวัย">
          <option value="All">ช่วงวัย: ทั้งหมด</option>
          <option v-for="age in ageStageOptions" :key="age.value" :value="age.value">
            {{ age.label }}
          </option>
        </select>

        <select v-model="selectedFormula" class="input-control" aria-label="กรองตามสูตรอาหาร">
          <option value="All">สูตรอาหาร: ทั้งหมด</option>
          <option v-for="f in formulaOptions" :key="f.value" :value="f.value">
            {{ f.label }}
          </option>
        </select>

        <select v-model="selectedCategory" class="input-control" aria-label="กรองตามหมวดหมู่">
          <option value="All">หมวดหมู่: ทั้งหมด</option>
          <option v-for="cat in categories" :key="cat" :value="cat">
            {{ cat }}
          </option>
        </select>

        <select v-model="sortBy" class="input-control" aria-label="เรียงลำดับสินค้า">
          <option value="default">เรียงตามค่าเริ่มต้น</option>
          <option value="price-asc">ราคา: ต่ำไปสูง</option>
          <option value="price-desc">ราคา: สูงไปต่ำ</option>
        </select>
      </div>

      <div class="toolbar-meta">
        <span class="result-count">
          แสดง <strong>{{ filteredProducts.length }}</strong> จาก {{ safeProducts.length }} รายการ
        </span>
        <button
          v-if="hasActiveFilters"
          type="button"
          class="reset-link"
          @click="resetFilters"
        >
          ล้างตัวกรองทั้งหมด
        </button>
      </div>
    </section>

    <!-- Toast Notification -->
    <transition name="fade">
      <div v-if="toastMessage" class="toast" :class="{ 'toast-error': toastType === 'error' }">
        {{ toastMessage }}
      </div>
    </transition>

    <!-- Empty State -->
    <div v-if="filteredProducts.length === 0" class="card empty-state">
      <p class="empty-title">ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
      <p class="empty-sub">ลองเปลี่ยนหมวดหมู่หรือล้างคำค้นหาเพื่อดูรายการทั้งหมด</p>
      <button type="button" class="btn btn-primary reset-btn" @click="resetFilters">
        แสดงสินค้าทั้งหมด
      </button>
    </div>

    <!-- Product Grid -->
    <div v-else class="product-grid">
      <article
        v-for="product in filteredProducts"
        :key="product.id"
        class="card product-card"
      >
        <router-link
          :to="{ name: 'product-detail', params: { id: product.id } }"
          class="image-wrap"
        >
          <img
            :src="product.image || fallbackImage"
            :alt="product.name || 'สินค้าอาหารสัตว์เลี้ยง'"
            loading="lazy"
            @error="onImageError"
          >
          <span class="stock-badge" :class="{ 'out-of-stock': Number(product.stock) <= 0 }">
            {{ Number(product.stock) > 0 ? `พร้อมส่ง • เหลือ ${product.stock}` : 'สินค้าหมด' }}
          </span>
        </router-link>

        <div class="product-body">
          <span class="category-tag">{{ product.category || 'อาหารสัตว์เลี้ยง' }}</span>
          <router-link
            :to="{ name: 'product-detail', params: { id: product.id } }"
            class="product-title"
          >
            {{ product.name }}
          </router-link>
          <p class="product-desc">{{ product.description }}</p>

          <div class="product-meta">
            <span class="price">{{ safeFormatCurrency(product.price) }}</span>
          </div>

          <div class="product-actions">
            <router-link
              :to="{ name: 'product-detail', params: { id: product.id } }"
              class="btn btn-secondary"
            >
              รายละเอียด
            </router-link>
            <button
              type="button"
              class="btn btn-primary"
              :disabled="Number(product.stock) <= 0"
              @click="handleAddToCart(product)"
            >
              {{ Number(product.stock) > 0 ? 'เพิ่มลงตะกร้า' : 'สินค้าหมด' }}
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script>
import { store, addToCart, formatCurrency } from '../store/shopStore'

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 275">
      <rect width="400" height="275" fill="#F2EDE4"/>
      <circle cx="200" cy="122" r="42" fill="#3D6B58" opacity="0.15"/>
      <text x="200" y="132" text-anchor="middle" font-family="sans-serif" font-size="36" fill="#3D6B58">🐾</text>
      <text x="200" y="192" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#5E6863">Paws &amp; Table</text>
    </svg>`
  )

const PET_TYPE_KEYWORDS = {
  dog: ['สุนัข', 'หมา', 'dog', 'puppy', 'ลูกสุนัข'],
  cat: ['แมว', 'cat', 'kitten', 'ลูกแมว']
}

const AGE_STAGE_KEYWORDS = {
  junior: ['ลูกสุนัข', 'ลูกแมว', 'ลูกสัตว์', 'puppy', 'kitten', 'junior'],
  adult: ['โตเต็มวัย', 'adult'],
  senior: ['สูงวัย', 'senior', '7+', '11+']
}

const FORMULA_KEYWORDS = {
  holistic: ['โฮลิสติก', 'holistic'],
  'grain-free': ['grain-free', 'grain free', 'เกรนฟรี', 'ไร้ธัญพืช'],
  'skin-coat': ['บำรุงขน', 'ผิวหนัง', 'skin', 'coat', 'omega', 'โอเมก้า'],
  weight: ['ควบคุมน้ำหนัก', 'weight', 'indoor', 'light', 'ลดน้ำหนัก']
}

function matchesCriterion(product, selected, fieldName, keywordMap) {
  if (selected === 'All') return true
  const fieldVal = String(product[fieldName] || '').toLowerCase()
  const keywords = keywordMap[selected] || [selected.toLowerCase()]
  if (fieldVal && (fieldVal === selected.toLowerCase() || keywords.some(k => fieldVal.includes(k)))) {
    return true
  }
  const haystack = `${product.name || ''} ${product.description || ''} ${product.category || ''}`.toLowerCase()
  return keywords.some(k => haystack.includes(k))
}

export default {
  name: 'ShopView',
  data() {
    return {
      searchQuery: '',
      selectedPetType: 'All',
      selectedAgeStage: 'All',
      selectedFormula: 'All',
      selectedCategory: 'All',
      sortBy: 'default',
      toastMessage: '',
      toastType: 'success',
      toastTimer: null,
      fallbackImage: FALLBACK_IMAGE,
      petTypeOptions: [
        { value: 'All', label: 'ทั้งหมด' },
        { value: 'dog', label: 'สุนัข' },
        { value: 'cat', label: 'แมว' }
      ],
      ageStageOptions: [
        { value: 'junior', label: 'ลูกสุนัข / ลูกแมว' },
        { value: 'adult', label: 'โตเต็มวัย (Adult)' },
        { value: 'senior', label: 'สูงวัย (Senior)' }
      ],
      formulaOptions: [
        { value: 'holistic', label: 'โฮลิสติก (Holistic)' },
        { value: 'grain-free', label: 'Grain-Free (ไร้ธัญพืช)' },
        { value: 'skin-coat', label: 'บำรุงขน & ผิวหนัง' },
        { value: 'weight', label: 'ควบคุมน้ำหนัก / Indoor' }
      ]
    }
  },
  computed: {
    safeProducts() {
      return store && Array.isArray(store.products) ? store.products : []
    },
    hasActiveFilters() {
      return (
        this.searchQuery !== '' ||
        this.selectedPetType !== 'All' ||
        this.selectedAgeStage !== 'All' ||
        this.selectedFormula !== 'All' ||
        this.selectedCategory !== 'All' ||
        this.sortBy !== 'default'
      )
    },
    categories() {
      const set = new Set(
        this.safeProducts
          .map(p => (p && p.category ? String(p.category).trim() : ''))
          .filter(Boolean)
      )
      return Array.from(set)
    },
    filteredProducts() {
      const q = this.searchQuery.toLowerCase()
      const list = this.safeProducts.filter(p => {
        if (!p) return false
        const name = String(p.name || '').toLowerCase()
        const desc = String(p.description || '').toLowerCase()
        const cat = String(p.category || '')
        const extra = `${p.petType || ''} ${p.ageStage || ''} ${p.formula || ''}`.toLowerCase()

        const matchesCat = this.selectedCategory === 'All' || cat === this.selectedCategory
        const matchesPet = matchesCriterion(p, this.selectedPetType, 'petType', PET_TYPE_KEYWORDS)
        const matchesAge = matchesCriterion(p, this.selectedAgeStage, 'ageStage', AGE_STAGE_KEYWORDS)
        const matchesFormula = matchesCriterion(p, this.selectedFormula, 'formula', FORMULA_KEYWORDS)
        const matchesQuery =
          !q || name.includes(q) || desc.includes(q) || cat.toLowerCase().includes(q) || extra.includes(q)

        return matchesCat && matchesPet && matchesAge && matchesFormula && matchesQuery
      })

      if (this.sortBy === 'price-asc') {
        return [...list].sort((a, b) => Number(a.price || 0) - Number(b.price || 0))
      }
      if (this.sortBy === 'price-desc') {
        return [...list].sort((a, b) => Number(b.price || 0) - Number(a.price || 0))
      }
      return list
    }
  },
  beforeDestroy() {
    if (this.toastTimer) clearTimeout(this.toastTimer)
  },
  methods: {
    safeFormatCurrency(value) {
      const num = Number(value)
      if (Number.isNaN(num)) return '฿0'
      try {
        return typeof formatCurrency === 'function'
          ? formatCurrency(num)
          : `฿${num.toLocaleString('th-TH')}`
      } catch (err) {
        return `฿${num.toLocaleString('th-TH')}`
      }
    },
    onImageError(e) {
      if (!e || !e.target) return
      if (!e.target.dataset.fallback) {
        e.target.dataset.fallback = '1'
        e.target.src = this.fallbackImage
      }
    },
    resetFilters() {
      this.searchQuery = ''
      this.selectedPetType = 'All'
      this.selectedAgeStage = 'All'
      this.selectedFormula = 'All'
      this.selectedCategory = 'All'
      this.sortBy = 'default'
    },
    showToast(message, type = 'success') {
      this.toastMessage = message
      this.toastType = type
      if (this.toastTimer) clearTimeout(this.toastTimer)
      this.toastTimer = setTimeout(() => {
        this.toastMessage = ''
      }, 2400)
    },
    handleAddToCart(product) {
      if (!product || Number(product.stock) <= 0) {
        this.showToast('ขออภัย สินค้าหมดชั่วคราว', 'error')
        return
      }
      try {
        addToCart(product, 1)
        this.showToast(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`, 'success')
      } catch (err) {
        this.showToast('ไม่สามารถเพิ่มสินค้าได้ กรุณาลองใหม่อีกครั้ง', 'error')
      }
    }
  }
}
</script>

<style scoped>
.shop-page {
  background: #faf8f5;
  color: #1e2421;
  padding: 20px 16px 48px;
  max-width: 1200px;
  margin: 0 auto;
}

.hero-banner {
  background: #f2ede4;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.hero-copy {
  max-width: 580px;
}

.hero-badge {
  display: inline-block;
  background: #ffffff;
  color: #3d6b58;
  border: 1px solid #e2dad0;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 12px;
  border-radius: 999px;
  margin-bottom: 12px;
}

.hero-banner h1 {
  margin: 0 0 8px;
  font-size: 2rem;
  font-weight: 700;
  color: #1e2421;
}

.subtitle {
  margin: 0;
  color: #5e6863;
  line-height: 1.6;
  font-size: 0.96rem;
}

.hero-stats {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.stat-pill {
  background: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 16px;
  padding: 12px 16px;
  min-width: 100px;
  text-align: center;
}

.stat-pill strong {
  display: block;
  font-size: 1rem;
  color: #3d6b58;
}

.stat-pill span {
  font-size: 0.75rem;
  color: #5e6863;
}

.toolbar {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 20px;
  margin-bottom: 22px;
}

.toolbar-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.pet-pills {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #5e6863;
  margin-right: 4px;
}

.toolbar-filters {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

@media (max-width: 900px) {
  .toolbar-filters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .toolbar-filters {
    grid-template-columns: 1fr;
  }
}

.toolbar-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: #5e6863;
  padding-top: 4px;
  border-top: 1px solid #f2ede4;
}

.result-count strong {
  color: #2b4d3f;
}

.reset-link {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: #c86d51;
  cursor: pointer;
}

.reset-link:hover {
  text-decoration: underline;
}

.pill-btn {
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #e2dad0;
  background: #ffffff;
  color: #4a534e;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pill-btn:hover {
  border-color: #3d6b58;
}

.pill-btn.active {
  background: #3d6b58;
  border-color: #3d6b58;
  color: #ffffff;
}

.filters {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
}

.input-control {
  padding: 9px 14px;
  border: 1px solid #e2dad0;
  border-radius: 12px;
  font-size: 0.9rem;
  background: #ffffff;
  color: #1e2421;
  outline: none;
}

.input-control:focus {
  border-color: #3d6b58;
}

.search-input {
  padding-right: 32px;
  min-width: 220px;
}

.clear-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #747e78;
  font-size: 1.1rem;
  cursor: pointer;
}

.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: #1e2421;
  color: #ffffff;
  padding: 12px 18px;
  border-radius: 14px;
  box-shadow: 0 10px 24px rgba(30, 36, 33, 0.2);
  font-size: 0.9rem;
  z-index: 50;
}

.toast-error {
  background: #b91c1c;
}

.card {
  background: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 20px;
}

.empty-state {
  text-align: center;
  padding: 48px 24px;
}

.empty-title {
  font-weight: 700;
  font-size: 1.05rem;
  margin: 0 0 6px;
}

.empty-sub {
  color: #5e6863;
  font-size: 0.9rem;
  margin: 0 0 16px;
}

.reset-btn {
  display: inline-block;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(265px, 1fr));
  gap: 20px;
}

.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px -10px rgba(30, 36, 33, 0.12);
}

.image-wrap {
  position: relative;
  display: block;
  background: #f2ede4;
  aspect-ratio: 16 / 11;
  overflow: hidden;
}

.image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.stock-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: rgba(255, 255, 255, 0.95);
  color: #2b4d3f;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}

.stock-badge.out-of-stock {
  color: #dc2626;
}

.product-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.category-tag {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.74rem;
  font-weight: 600;
  color: #c86d51;
  background: #fdf2ee;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.product-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: #1e2421;
  text-decoration: none;
  margin-bottom: 6px;
  line-height: 1.4;
}

.product-title:hover {
  color: #3d6b58;
}

.product-desc {
  font-size: 0.88rem;
  color: #5e6863;
  margin: 0 0 16px;
  line-height: 1.5;
  flex: 1;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.price {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1e2421;
}

.product-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 12px;
  border-radius: 12px;
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease, opacity 0.2s ease;
}

.btn-primary {
  background: #3d6b58;
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background: #2b4d3f;
}

.btn-primary:disabled {
  background: #cbd5e1;
  color: #64748b;
  cursor: not-allowed;
}

.btn-secondary {
  background: #f2ede4;
  color: #1e2421;
}

.btn-secondary:hover {
  background: #e7dfd1;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
