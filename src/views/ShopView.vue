<template>
  <div class="shop-page">
    <!-- Hero Bento Section -->
    <section id="hero" class="hero-bento">
      <!-- Left Copy Card -->
      <div class="hero-copy-card">
        <div class="hero-copy-top">
          <span class="hero-badge">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" class="badge-icon" aria-hidden="true">
              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            </svg>
            สูตรโฮลิสติก วัตถุดิบ Human-Grade
          </span>

          <h1 class="hero-title">
            มื้ออร่อยที่ใส่ใจ<br />เพื่อสุขภาพที่ดีของลูกรัก
          </h1>

          <p class="subtitle">
            อาหารสุนัขและแมวเกรดพรีเมียม ปราศจากธัญพืช (Grain-Free) อุดมด้วยโปรตีนแท้และโพรไบโอติกส์ พร้อมระบบจัดส่งรายเดือนที่ปรับเปลี่ยนได้ตามใจ
          </p>
        </div>

        <div class="hero-copy-bottom">
          <div class="hero-cta-row">
            <a href="#catalog" class="btn btn-primary hero-btn">
              <span>เลือกซื้อสินค้า</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
            <a href="#calculator" class="btn btn-secondary hero-btn-outline">
              คำนวณปริมาณอาหาร
            </a>
          </div>

          <div class="hero-stats">
            <div class="stat-item">
              <strong>100%</strong>
              <span>เนื้อสัตว์แท้ไม่ผสมผลพลอยได้</span>
            </div>
            <div class="stat-item">
              <strong>24 ชม.</strong>
              <span>จัดส่งด่วนจากคลังควบคุมอุณหภูมิ</span>
            </div>
            <div class="stat-item">
              <strong>-10%</strong>
              <span>เมื่อเลือกสั่งซื้อรายเดือน</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Hero Image -->
      <div class="hero-visual-card">
        <img src="/img/paws-club-hero.svg" alt="Paws & Table Holistic Pet Nutrition" class="hero-img">
        <div class="hero-floating-pill">
          <span class="dot"></span>
          <span>Paws Club • โภชนาการที่สัตวแพทย์แนะนำ</span>
        </div>
      </div>
    </section>

    <!-- Quick Categories (#categories) -->
    <section id="categories" class="categories-strip">
      <button
        type="button"
        class="bento-card cat-card"
        :class="{ 'is-selected': selectedPetType === 'All' && selectedFormula === 'All' }"
        @click="resetFilters"
      >
        <span class="cat-icon">🐾</span>
        <div>
          <strong>สินค้าทั้งหมด</strong>
          <span>{{ safeProducts.length }} รายการ</span>
        </div>
      </button>

      <button
        type="button"
        class="bento-card cat-card"
        :class="{ 'is-selected': selectedPetType === 'dog' }"
        @click="selectQuickPet('dog')"
      >
        <span class="cat-icon">🐶</span>
        <div>
          <strong>อาหารสุนัข</strong>
          <span>โปรตีนแท้ ย่อยง่าย</span>
        </div>
      </button>

      <button
        type="button"
        class="bento-card cat-card"
        :class="{ 'is-selected': selectedPetType === 'cat' }"
        @click="selectQuickPet('cat')"
      >
        <span class="cat-icon">🐱</span>
        <div>
          <strong>อาหารแมว</strong>
          <span>บำรุงขน ลดก้อนขน</span>
        </div>
      </button>

      <button
        type="button"
        class="bento-card cat-card"
        :class="{ 'is-selected': selectedFormula === 'grain-free' }"
        @click="selectQuickFormula('grain-free')"
      >
        <span class="cat-icon">🌿</span>
        <div>
          <strong>Grain-Free</strong>
          <span>ไร้ธัญพืช ลดโอกาสแพ้</span>
        </div>
      </button>
    </section>

    <!-- Search & Multi-Filter Bar (#catalog) -->
    <section id="catalog" class="catalog-section">
      <div class="section-head">
        <div>
          <h2>รายการอาหารและสินค้า</h2>
          <p class="section-sub">ค้นหาและกรองตามชนิดสัตว์ ช่วงวัย และสูตรอาหารได้แบบเรียลไทม์</p>
        </div>
      </div>

      <div class="toolbar card">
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
      </div>

      <!-- Empty State -->
      <div v-if="filteredProducts.length === 0" class="card empty-state">
        <p class="empty-title">ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
        <p class="empty-sub">ลองเปลี่ยนหมวดหมู่หรือล้างคำค้นหาเพื่อดูรายการทั้งหมด</p>
        <button type="button" class="btn btn-primary" @click="resetFilters">
          แสดงสินค้าทั้งหมด
        </button>
      </div>

      
      <!-- Product Grid -->
      <div v-else class="product-grid">
        <article
          v-for="product in filteredProducts"
          :key="product.id"
          class="card bento-card product-card"
        >
          <!-- 1. ส่วนรูปภาพและป้ายกำกับด้านบน (4:3) -->
          <div class="image-wrap">
            <router-link :to="{ name: 'product-detail', params: { id: product.id } }" class="image-link">
              <img
                :src="product.image || fallbackImage"
                :alt="product.name || 'สินค้าอาหารสัตว์เลี้ยง'"
                loading="lazy"
                @error="onImageError"
              >
            </router-link>

            <span class="audience-badge">
              {{ getAudienceBadge(product) }}
            </span>

            <button
              type="button"
              class="nutrition-btn"
              @click="openNutritionModal(product)"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>ดูข้อมูลโภชนาการ</span>
            </button>
          </div>

          <div class="product-body">
            <!-- 2. ส่วนข้อมูลสินค้า -->
            <span class="category-label">{{ product.category || 'อาหารสัตว์เลี้ยง' }}</span>
            <router-link
              :to="{ name: 'product-detail', params: { id: product.id } }"
              class="product-title"
            >
              {{ product.name }}
            </router-link>
            <p class="product-desc">{{ product.description }}</p>

            <!-- 3. ส่วนเลือกตัวเลือกขนาดและโปรโมชันรายเดือน -->
            <div class="pack-pills" role="group" aria-label="เลือกขนาดบรรจุภัณฑ์">
              <button
                v-for="pack in getProductPacks(product)"
                :key="pack.label"
                type="button"
                class="pack-btn"
                :class="{
                  active: getActivePack(product).label === pack.label,
                  'is-empty': Number(pack.stock) <= 0
                }"
                @click="selectPack(product.id, pack.label)"
              >
                {{ pack.label }}
              </button>
            </div>

            <label class="sub-box">
              <span class="sub-left">
                <input
                  type="checkbox"
                  :checked="isCardSub(product.id)"
                  @change="toggleCardSub(product.id, $event.target.checked)"
                >
                <span>สั่งซื้อรายเดือนอัตโนมัติ</span>
              </span>
              <span class="sub-discount-pill">ลด 10%</span>
            </label>

            <!-- 4. ส่วนราคาและปุ่มสั่งซื้อ -->
            <div class="product-footer">
              <div class="price-col">
                <span class="price">฿{{ getCardPrice(product).toLocaleString('th-TH') }}</span>
                <span v-if="isCardSub(product.id)" class="price-strike">
                  ฿{{ Number(getActivePack(product).price || 0).toLocaleString('th-TH') }}
                </span>
              </div>

              <button
                type="button"
                class="btn btn-primary add-btn"
                :disabled="Number(getActivePack(product).stock) <= 0"
                @click="handleAddToCart(product)"
              >
                {{ Number(getActivePack(product).stock) > 0 ? '+ เพิ่มลงตะกร้า' : 'สินค้าหมด' }}
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- Nutrition Modal -->
    <div
      v-if="nutritionModalProduct"
      class="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nutrition-modal-title"
      @click.self="closeNutritionModal"
    >
      <div class="nutrition-modal">
        <!-- ฝั่งซ้าย: รูปภาพสินค้าขนาดใหญ่บนพื้นหลังสีครีม Soft Sand -->
        <div class="modal-image-panel">
          <img
            :src="nutritionModalProduct.image || fallbackImage"
            :alt="nutritionModalProduct.name"
            @error="onImageError"
          >
        </div>

        <!-- ฝั่งขวา: ข้อมูลสินค้า โภชนาการ 3 ช่อง และปุ่มสั่งซื้อ -->
        <div class="modal-content-panel">
          <div class="modal-head">
            <span class="modal-tag">
              {{ nutritionModalProduct.category || 'อาหารสัตว์เลี้ยง' }} &bull; {{ getAudienceBadge(nutritionModalProduct) }}
            </span>
            <button type="button" class="modal-close" aria-label="ปิดหน้าต่าง" @click="closeNutritionModal">
              &times;
            </button>
          </div>

          <h3 id="nutrition-modal-title" class="modal-title">{{ nutritionModalProduct.name }}</h3>
          <p class="modal-desc">{{ nutritionModalProduct.description }}</p>

          <div class="nutrition-grid">
            <div class="nutri-item">
              <span>โปรตีน</span>
              <strong>{{ getNutrition(nutritionModalProduct).protein }}</strong>
            </div>
            <div class="nutri-item">
              <span>ไขมัน</span>
              <strong>{{ getNutrition(nutritionModalProduct).fat }}</strong>
            </div>
            <div class="nutri-item">
              <span>ไฟเบอร์</span>
              <strong>{{ getNutrition(nutritionModalProduct).fiber }}</strong>
            </div>
          </div>

          <div class="modal-footer">
            <div class="modal-price-info">
              <div class="price-col">
                <span class="price">฿{{ getCardPrice(nutritionModalProduct).toLocaleString('th-TH') }}</span>
                <span v-if="isCardSub(nutritionModalProduct.id)" class="price-strike">
                  ฿{{ Number(getActivePack(nutritionModalProduct).price || 0).toLocaleString('th-TH') }}
                </span>
              </div>
              <span class="modal-pack-meta">
                ขนาด {{ getActivePack(nutritionModalProduct).label }}
                <template v-if="isCardSub(nutritionModalProduct.id)"> &bull; รายเดือน (-10%)</template>
              </span>
            </div>

            <button
              type="button"
              class="btn btn-primary add-btn"
              :disabled="Number(getActivePack(nutritionModalProduct).stock) <= 0"
              @click="addFromNutritionModal"
            >
              {{ Number(getActivePack(nutritionModalProduct).stock) > 0 ? '+ เพิ่มลงตะกร้า' : 'สินค้าหมด' }}
            </button>
          </div>
        </div>
      </div>
    </div>

   

    <!-- Feeding & Monthly Order Calculator (#calculator) -->
    <section id="calculator" class="card calculator-card">
      <div class="calc-info">
        <span class="calc-badge">Feeding &amp; Monthly Plan</span>
        <h2>คำนวณปริมาณอาหารต่อวัน &amp; แนะนำการสั่งซื้อรายเดือน</h2>
        <p>ปรับชนิดสัตว์ น้ำหนัก ช่วงวัย และระดับกิจกรรม เพื่อคำนวณปริมาณที่เหมาะสมและแพ็กเกจรายเดือน (ลด 10%)</p>

        <div class="calc-controls">
          <div class="pet-pills">
            <span class="filter-label">ชนิดสัตว์:</span>
            <button
              type="button"
              class="pill-btn"
              :class="{ active: calcPet === 'dog' }"
              @click="calcPet = 'dog'"
            >
              สุนัข
            </button>
            <button
              type="button"
              class="pill-btn"
              :class="{ active: calcPet === 'cat' }"
              @click="calcPet = 'cat'"
            >
              แมว
            </button>
          </div>

          <div class="range-field">
            <div class="range-head">
              <span>น้ำหนักสัตว์เลี้ยง: <strong>{{ calcWeight }} กก.</strong></span>
              <input
                v-model.number="calcWeight"
                type="number"
                min="1"
                max="45"
                step="0.5"
                class="weight-number"
                aria-label="น้ำหนักสัตว์เลี้ยงเป็นกิโลกรัม"
              >
            </div>
            <input v-model.number="calcWeight" type="range" min="1" max="45" step="0.5">
          </div>

          <div class="calc-select-grid">
            <label class="range-field">
              <span>ช่วงวัย</span>
              <select v-model="calcAgeStage" class="input-control">
                <option value="junior">ลูกสัตว์ (ต้องการพลังงานสูง)</option>
                <option value="adult">โตเต็มวัย (Adult)</option>
                <option value="senior">สูงวัย (Senior)</option>
              </select>
            </label>

            <label class="range-field">
              <span>ระดับกิจกรรม</span>
              <select v-model="calcActivity" class="input-control">
                <option value="low">น้อย / เลี้ยงในบ้าน</option>
                <option value="moderate">ปานกลาง / เดินเล่นทุกวัน</option>
                <option value="high">พลังงานสูง / ออกกำลังกายมาก</option>
              </select>
            </label>

            <label class="range-field">
              <span>ขนาดถุงที่ต้องการคำนวณ</span>
              <select v-model.number="calcBagSizeKg" class="input-control">
                <option :value="1.5">ถุง 1.5 กก.</option>
                <option :value="2">ถุง 2 กก.</option>
                <option :value="5">ถุง 5 กก.</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      <div class="calc-result">
        <span class="result-label">ปริมาณอาหารที่แนะนำต่อวัน</span>
        <strong class="result-grams">{{ recommendedGrams }} กรัม / วัน</strong>
        <p class="result-meals">
          แบ่งให้ {{ calcPet === 'cat' ? '2-3 มื้อ/วัน' : '2 มื้อ/วัน' }} • รวมต่อเดือน {{ monthlyKg }} กก.
        </p>

        <div class="monthly-box">
          <span class="monthly-title">แนะนำการสั่งซื้อรายเดือน (-10%)</span>
          <strong class="monthly-bags">
            {{ recommendedBags }} ถุง / เดือน (ขนาด {{ calcBagSizeKg }} กก.)
          </strong>
          <span class="monthly-note">
            1 รอบใช้ได้ประมาณ {{ daysPerOrder }} วัน • ประหยัด 10% เมื่อสั่งรายเดือน
          </span>
        </div>

        <div class="calc-actions">
          <button type="button" class="btn btn-primary" @click="selectQuickPet(calcPet)">
            ดูสูตรสำหรับ{{ calcPet === 'dog' ? 'สุนัข' : 'แมว' }}
          </button>
          <button
            v-if="recommendedProduct"
            type="button"
            class="btn btn-secondary calc-add-btn"
            @click="addMonthlyRecommendation"
          >
            สั่ง {{ recommendedBags }} ชิ้นตามแนะนำ
          </button>
        </div>
      </div>
    </section>

    <!-- Toast Notification -->
    <transition name="fade">
      <div v-if="toastMessage" class="toast" :class="{ 'toast-error': toastType === 'error' }">
        {{ toastMessage }}
      </div>
    </transition>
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
      calcPet: 'dog',
      calcWeight: 8,
      calcAgeStage: 'adult',
      calcActivity: 'moderate',
      calcBagSizeKg: 2,
      selectedPacks: {},
      selectedSubs: {},
      nutritionModalProduct: null,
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
    },
    recommendedGrams() {
      const weight = Math.max(1, Number(this.calcWeight) || 1)
      const basePerKg = this.calcPet === 'cat' ? 18 : 22
      const ageFactor =
        this.calcAgeStage === 'junior' ? 1.3 : this.calcAgeStage === 'senior' ? 0.9 : 1.0
      const activityFactor =
        this.calcActivity === 'low' ? 0.85 : this.calcActivity === 'high' ? 1.25 : 1.0
      return Math.round(weight * basePerKg * ageFactor * activityFactor)
    },
    monthlyGrams() {
      return this.recommendedGrams * 30
    },
    monthlyKg() {
      return (this.monthlyGrams / 1000).toFixed(1)
    },
    recommendedBags() {
      const bagGrams = (Number(this.calcBagSizeKg) || 2) * 1000
      return Math.max(1, Math.ceil(this.monthlyGrams / bagGrams))
    },
    daysPerOrder() {
      const totalGrams = this.recommendedBags * (Number(this.calcBagSizeKg) || 2) * 1000
      return Math.max(1, Math.round(totalGrams / this.recommendedGrams))
    },
    recommendedProduct() {
      return (
        this.safeProducts.find(
          p =>
            Number(p.stock) > 0 &&
            matchesCriterion(p, this.calcPet, 'petType', PET_TYPE_KEYWORDS)
        ) ||
        this.safeProducts.find(p => Number(p.stock) > 0) ||
        null
      )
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
    selectQuickPet(pet) {
      this.selectedPetType = pet
      const el = document.getElementById('catalog')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    },
    selectQuickFormula(formula) {
      this.selectedFormula = formula
      const el = document.getElementById('catalog')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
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
      const activePack = this.getActivePack(product)
      if (!product || Number(activePack.stock) <= 0) {
        this.showToast('ขออภัย สินค้าหมดชั่วคราว', 'error')
        return
      }
      const isSub = this.isCardSub(product.id)
      try {
        addToCart({
          productId: product.id,
          packLabel: activePack.label,
          isSub,
          qty: 1
        })
        this.showToast(
          `เพิ่ม "${product.name}" (${activePack.label}${isSub ? ' • รายเดือน -10%' : ''}) ลงตะกร้าแล้ว`,
          'success'
        )
      } catch (err) {
        this.showToast('ไม่สามารถเพิ่มสินค้าได้ กรุณาลองใหม่อีกครั้ง', 'error')
      }
    },
    getProductPacks(product) {
      if (product && Array.isArray(product.packs) && product.packs.length > 0) {
        return product.packs
      }
      return [
        {
          label: 'มาตรฐาน',
          price: Number(product && product.price) || 0,
          stock: Number(product && product.stock) || 0
        }
      ]
    },
    getActivePack(product) {
      const packs = this.getProductPacks(product)
      const chosen = this.selectedPacks[product.id]
      return packs.find(p => p.label === chosen) || packs[0]
    },
    selectPack(productId, packLabel) {
      this.$set(this.selectedPacks, productId, packLabel)
    },
    isCardSub(productId) {
      return Boolean(this.selectedSubs[productId])
    },
    toggleCardSub(productId, checked) {
      this.$set(this.selectedSubs, productId, Boolean(checked))
    },
    getCardPrice(product) {
      const pack = this.getActivePack(product)
      const base = Number(pack.price || 0)
      return this.isCardSub(product.id) ? Math.round(base * 0.9) : base
    },
    getAudienceBadge(product) {
      const age = product.ageStage || 'ทุกช่วงวัย'
      const pet =
        product.petType === 'dog'
          ? 'สุนัข'
          : product.petType === 'cat'
            ? 'แมว'
            : product.petType || 'สุนัข/แมว'
      return `${age} (${pet})`
    },
    openNutritionModal(product) {
      this.nutritionModalProduct = product
    },
    closeNutritionModal() {
      this.nutritionModalProduct = null
    },
    addFromNutritionModal() {
      if (!this.nutritionModalProduct) return
      this.handleAddToCart(this.nutritionModalProduct)
      this.closeNutritionModal()
    },
    getNutrition(product) {
      const n = (product && product.nutrition) || {}
      return {
        protein: n.protein || '28%',
        fat: n.fat || '14%',
        fiber: n.fiber || '4%',
        moisture: n.moisture || '10%'
      }
    },
    addMonthlyRecommendation() {
      const product = this.recommendedProduct
      if (!product || Number(product.stock) <= 0) {
        this.showToast('ขออภัย สินค้าแนะนำหมดชั่วคราว', 'error')
        return
      }
      const qty = Math.min(this.recommendedBags, Number(product.stock))
      addToCart(product, qty)
      this.showToast(`เพิ่มแพ็กเกจรายเดือน "${product.name}" x${qty} ลงตะกร้าแล้ว`, 'success')
    }
  }
}
</script>

<style scoped>
.shop-page {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* Hero Bento */
.hero-bento {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: 20px;
  align-items: stretch;
}

.hero-copy-card {
  background-color: #F2EDE4;
  border: 1px solid #E6DFD3;
  border-radius: 24px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: #FFFFFF;
  color: #3D6B58;
  font-size: 0.78rem;
  font-weight: 600;
  border: 1px solid #E2DAD0;
  margin-bottom: 14px;
}

.badge-icon {
  color: #C86D51;
}

.hero-title {
  margin: 0 0 12px;
  font-size: 2rem;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #1E2421;
}

.subtitle {
  margin: 0;
  color: #5E6863;
  line-height: 1.65;
  font-size: 0.95rem;
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 18px;
}

.hero-btn {
  padding: 12px 20px;
  border-radius: 16px;
}

.hero-btn-outline {
  background-color: #FFFFFF;
  border-color: #DFD5C5;
  padding: 12px 20px;
  border-radius: 16px;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid #E2DAD0;
}

.stat-item strong {
  display: block;
  font-size: 1.1rem;
  color: #1E2421;
}

.stat-item span {
  font-size: 0.75rem;
  color: #5E6863;
  line-height: 1.35;
  display: block;
}

.hero-visual-card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid #E6DFD3;
  background-color: #2B4D3F;
  min-height: 340px;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-floating-pill {
  position: absolute;
  bottom: 16px;
  left: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  background-color: rgba(43, 77, 63, 0.9);
  color: #FAF8F5;
  font-size: 0.82rem;
  font-weight: 600;
  backdrop-filter: blur(6px);
}

.hero-floating-pill .dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background-color: #C86D51;
}

@media (max-width: 960px) {
  .hero-bento {
    grid-template-columns: 1fr;
  }
}

/* Quick Category Cards */
.categories-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 820px) {
  .categories-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.cat-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border-radius: 18px;
  background: #FFFFFF;
  border: 1px solid #E6DFD3;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
}

.cat-card.is-selected {
  border-color: #3D6B58;
  background-color: #EAF1ED;
}

.cat-icon {
  font-size: 1.5rem;
}

.cat-card strong {
  display: block;
  font-size: 0.95rem;
  color: #1E2421;
}

.cat-card span {
  font-size: 0.78rem;
  color: #5E6863;
}

.bento-card {
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.bento-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px -10px rgba(30, 36, 33, 0.1);
}

/* Section Head & Toolbar */
.section-head {
  margin-bottom: 14px;
}

.section-head h2 {
  margin: 0 0 4px;
  font-size: 1.5rem;
  color: #1E2421;
}

.section-sub {
  margin: 0;
  color: #5E6863;
  font-size: 0.92rem;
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
  color: #5E6863;
  margin-right: 4px;
}

.pill-btn {
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid #E2DAD0;
  background: #FFFFFF;
  color: #4A534E;
  font-size: 0.85rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pill-btn:hover {
  border-color: #3D6B58;
}

.pill-btn.active {
  background: #3D6B58;
  border-color: #3D6B58;
  color: #FFFFFF;
}

.search-wrap {
  position: relative;
  flex: 1;
  min-width: 240px;
  max-width: 380px;
}

.input-control {
  width: 100%;
  padding: 9px 14px;
  border: 1px solid #E2DAD0;
  border-radius: 12px;
  font-size: 0.9rem;
  font-family: inherit;
  background: #FAF8F5;
  color: #1E2421;
  outline: none;
}

.input-control:focus {
  border-color: #3D6B58;
  background: #FFFFFF;
}

.search-input {
  padding-right: 32px;
}

.clear-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  font-size: 1.2rem;
  color: #747E78;
  cursor: pointer;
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
  color: #5E6863;
  padding-top: 8px;
  border-top: 1px solid #F2EDE4;
}

.result-count strong {
  color: #2B4D3F;
}

.reset-link {
  background: none;
  border: none;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 600;
  color: #C86D51;
  cursor: pointer;
}

.reset-link:hover {
  text-decoration: underline;
}

/* Product Grid */
.empty-state {
  text-align: center;
  padding: 44px 20px;
}

.empty-title {
  margin: 0 0 6px;
  font-weight: 700;
  font-size: 1.1rem;
}

.empty-sub {
  margin: 0 0 18px;
  color: #5E6863;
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
  position: relative;
  display: block;
  background: #F2EDE4;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.image-link {
  display: block;
  width: 100%;
  height: 100%;
}

.image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.audience-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.94);
  color: #1E2421;
  font-size: 0.75rem;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(30, 36, 33, 0.08);
}

.nutrition-btn {
  position: absolute;
  bottom: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid #E6DFD3;
  background-color: rgba(255, 255, 255, 0.96);
  color: #1E2421;
  font-size: 0.76rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(30, 36, 33, 0.1);
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.nutrition-btn:hover {
  background-color: #FFFFFF;
  transform: translateY(-1px);
}

.product-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.category-label {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #C86D51;
  margin-bottom: 4px;
}

.product-title {
  font-size: 1.08rem;
  font-weight: 700;
  color: #1E2421;
  text-decoration: none;
  margin-bottom: 6px;
}

.product-title:hover {
  color: #3D6B58;
}

.product-desc {
  font-size: 0.86rem;
  color: #5E6863;
  margin: 0 0 14px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.pack-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.pack-btn {
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px solid #E2DAD0;
  background-color: #FAF8F5;
  color: #4A534E;
  font-size: 0.8rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s ease;
}

.pack-btn.active {
  background-color: #3D6B58;
  border-color: #3D6B58;
  color: #FFFFFF;
}

.pack-btn.is-empty {
  opacity: 0.5;
}

.sub-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #E6DFD3;
  background-color: #FFFFFF;
  margin-bottom: 16px;
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 500;
  color: #1E2421;
}

.sub-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sub-left input[type='checkbox'] {
  accent-color: #3D6B58;
  width: 15px;
  height: 15px;
}

.sub-discount-pill {
  padding: 2px 8px;
  border-radius: 999px;
  background-color: #FDF2EE;
  color: #C86D51;
  font-size: 0.74rem;
  font-weight: 700;
}

.product-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.price-col {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1E2421;
}

.price-strike {
  font-size: 0.85rem;
  color: #8A938E;
  text-decoration: line-through;
}

.add-btn {
  padding: 10px 16px;
  border-radius: 14px;
}

/* Nutrition Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(30, 36, 33, 0.45);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 60;
}

.nutrition-modal {
  width: 100%;
  max-width: 760px;
  background-color: #FFFFFF;
  border: 1px solid #E6DFD3;
  border-radius: 24px;
  box-shadow: 0 24px 48px rgba(30, 36, 33, 0.2);
  overflow: hidden;
  display: grid;
  grid-template-columns: 5fr 7fr;
}

.modal-image-panel {
  background-color: #F2EDE4;
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-image-panel img {
  width: 100%;
  max-height: 320px;
  object-fit: cover;
  border-radius: 16px;
  display: block;
}

.modal-content-panel {
  padding: 28px;
  display: flex;
  flex-direction: column;
}

.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.modal-tag {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #C86D51;
  background-color: #FDF2EE;
  padding: 4px 12px;
  border-radius: 999px;
}

.modal-close {
  border: none;
  background: #F2EDE4;
  color: #1E2421;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  font-size: 1.2rem;
  cursor: pointer;
  flex-shrink: 0;
}

.modal-title {
  margin: 0 0 8px;
  font-size: 1.35rem;
  color: #1E2421;
}

.modal-desc {
  margin: 0 0 20px;
  font-size: 0.9rem;
  color: #5E6863;
  line-height: 1.6;
}

.nutrition-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 24px;
}

.nutri-item {
  background-color: #FAF8F5;
  border: 1px solid #E6DFD3;
  border-radius: 14px;
  padding: 12px 10px;
  text-align: center;
}

.nutri-item span {
  display: block;
  font-size: 0.78rem;
  color: #5E6863;
  margin-bottom: 4px;
}

.nutri-item strong {
  font-size: 1.15rem;
  color: #3D6B58;
}

.modal-footer {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid #E6DFD3;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.modal-price-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.modal-pack-meta {
  font-size: 0.78rem;
  color: #5E6863;
}

@media (max-width: 720px) {
  .nutrition-modal {
    grid-template-columns: 1fr;
  }

  .modal-image-panel {
    padding: 18px;
  }

  .modal-image-panel img {
    max-height: 220px;
  }

  .modal-content-panel {
    padding: 20px;
  }
}

/* Feeding Calculator */
.calculator-card {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 24px;
  align-items: center;
  background: linear-gradient(135deg, #FFFFFF, #FAF8F5);
}

@media (max-width: 768px) {
  .calculator-card {
    grid-template-columns: 1fr;
  }
}

.calc-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background-color: #EAF1ED;
  color: #2B4D3F;
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.calc-info h2 {
  margin: 0 0 6px;
  font-size: 1.4rem;
}

.calc-info p {
  margin: 0 0 16px;
  color: #5E6863;
  font-size: 0.92rem;
}

.calc-controls {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.range-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.9rem;
  color: #1E2421;
}

.range-field input[type='range'] {
  accent-color: #3D6B58;
}

.calc-result {
  background-color: #2B4D3F;
  color: #FAF8F5;
  border-radius: 18px;
  padding: 28px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.result-label {
  font-size: 0.85rem;
  color: #D7E2DC;
}

.result-grams {
  font-size: 2rem;
  color: #F6C8B6;
}

.result-meals {
  margin: 0 0 8px;
  font-size: 0.88rem;
  color: #D7E2DC;
}

.calc-result .btn-primary {
  background-color: #C86D51;
}

.calc-result .btn-primary:hover {
  background-color: #A8492E;
}

.range-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.weight-number {
  width: 78px;
  padding: 5px 8px;
  border: 1px solid #E2DAD0;
  border-radius: 10px;
  background: #FAF8F5;
  color: #1E2421;
  font-size: 0.9rem;
  font-family: inherit;
  text-align: center;
}

.calc-select-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

@media (max-width: 640px) {
  .calc-select-grid {
    grid-template-columns: 1fr;
  }
}

.monthly-box {
  width: 100%;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 14px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 4px;
}

.monthly-title {
  font-size: 0.78rem;
  color: #F6C8B6;
  font-weight: 600;
}

.monthly-bags {
  font-size: 1.08rem;
  color: #FFFFFF;
}

.monthly-note {
  font-size: 0.78rem;
  color: #D7E2DC;
}

.calc-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.calc-add-btn {
  background-color: #FAF8F5;
  color: #2B4D3F;
}

/* Toast */
.toast {
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: #2B4D3F;
  color: #FAF8F5;
  padding: 12px 18px;
  border-radius: 14px;
  box-shadow: 0 10px 24px rgba(30, 36, 33, 0.22);
  z-index: 50;
  font-weight: 500;
}

.toast-error {
  background: #A8492E;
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
