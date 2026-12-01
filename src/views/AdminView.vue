<template>
  <div class="admin-shell">
    <main class="admin-main">
      <div v-if="currentView !== 'hub'" class="subview-back-row">
        <button type="button" class="btn-back-hub" @click="navigate('hub')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m12 19-7-7 7-7" />
            <path d="M19 12H5" />
          </svg>
          กลับหน้าเมนูการ์ด
        </button>
      </div>
      <!-- VIEW 1: ADMIN MENU CARDS HUB -->
      <section v-if="currentView === 'hub'" class="hub-section">
        <div class="hub-header">
          <div>
            <p class="eyebrow">ศูนย์ควบคุมร้านค้า</p>
            <h1 class="page-title">เลือกเมนูที่ต้องการจัดการ</h1>
            <p class="page-sub">คลิกที่การ์ดแต่ละหมวดเพื่อเข้าไปเพิ่มสินค้า อัปเดตสต็อก หรือจัดการคำสั่งซื้อ</p>
          </div>

          <div class="kpi-grid">
            <div class="kpi-card">
              <p class="kpi-label">ยอดขายรวม</p>
              <p class="kpi-value is-sage">{{ formatCurrency(totalSales) }}</p>
            </div>
            <div class="kpi-card">
              <p class="kpi-label">รอตรวจสอบ/จัดส่ง</p>
              <p class="kpi-value is-terracotta">{{ pendingOrderCount }} รายการ</p>
            </div>
            <div class="kpi-card kpi-span-mobile">
              <p class="kpi-label">สินค้าสต็อกต่ำ</p>
              <p class="kpi-value is-amber">{{ lowStockCount }} รายการ</p>
            </div>
          </div>
        </div>

        <div class="menu-cards-grid">
          <!-- Card 1: Products -->
          <button type="button" class="menu-card" @click="navigate('products')">
            <div class="menu-card-top">
              <div class="menu-card-head">
                <div class="menu-icon is-sage">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m7.5 4.27 9 5.15" />
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    <path d="m3.3 7 8.7 5 8.7-5" />
                    <path d="M12 22V12" />
                  </svg>
                </div>
                <span class="card-badge is-amber">{{ lowStockCount }} สต็อกต่ำ</span>
              </div>
              <div>
                <h2 class="menu-card-title">จัดการสินค้าและสต็อก</h2>
                <p class="menu-card-desc">เพิ่มสูตรอาหาร ปรับราคาแยกตามขนาดถุง เปิด-ปิดการขาย และเติมสต็อกสินค้า</p>
              </div>
            </div>
            <div class="menu-card-foot is-sage">
              <span>เข้าสู่การจัดการสินค้า</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>

          <!-- Card 2: Orders -->
          <button type="button" class="menu-card" @click="navigate('orders')">
            <div class="menu-card-top">
              <div class="menu-card-head">
                <div class="menu-icon is-terracotta">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
                <span class="card-badge is-terracotta">{{ pendingOrderCount }} รอดำเนินการ</span>
              </div>
              <div>
                <h2 class="menu-card-title">จัดการคำสั่งซื้อ</h2>
                <p class="menu-card-desc">ตรวจสลิปยืนยันยอด กรอกเลขพัสดุจัดส่ง และยกเลิกออเดอร์พร้อมคืนสต็อกอัตโนมัติ</p>
              </div>
            </div>
            <div class="menu-card-foot is-terracotta">
              <span>ดูรายการคำสั่งซื้อ</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>

          <!-- Card 3: Promos -->
          <button type="button" class="menu-card" @click="navigate('promos')">
            <div class="menu-card-top">
              <div class="menu-card-head">
                <div class="menu-icon is-sand">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                    <path d="M13 5v2" /><path d="M13 17v2" /><path d="M13 11v2" />
                  </svg>
                </div>
                <span class="card-badge is-sage">{{ activePromoCount }} โค้ดเปิดอยู่</span>
              </div>
              <div>
                <h2 class="menu-card-title">โปรโมชันและโค้ดส่วนลด</h2>
                <p class="menu-card-desc">สร้างโค้ดส่วนลด กำหนดยอดขั้นต่ำ เปิด-ปิดแคมเปญตามเทศกาล</p>
              </div>
            </div>
            <div class="menu-card-foot is-sage">
              <span>จัดการโค้ดส่วนลด</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>

          <!-- Card 4: Users Approval -->
          <button type="button" class="menu-card" @click="navigate('users')">
            <div class="menu-card-top">
              <div class="menu-card-head">
                <div class="menu-icon is-sage">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <polyline points="16 11 18 13 22 9" />
                  </svg>
                </div>
                <span class="card-badge" :class="pendingUsersCount > 0 ? 'is-terracotta' : 'is-sage'">
                  {{ pendingUsersCount > 0 ? `${pendingUsersCount} รออนุมัติ` : `${adminUsers.length} สมาชิก` }}
                </span>
              </div>
              <div>
                <h2 class="menu-card-title">จัดการอนุมัติสมาชิก</h2>
                <p class="menu-card-desc">ตรวจสอบรายชื่อสมาชิกจากตาราง users และกดอนุมัติ (isApproved) หรือระงับสิทธิ์การเข้าใช้งาน</p>
              </div>
            </div>
            <div class="menu-card-foot is-sage">
              <span>จัดการสมาชิก ({{ adminUsers.length }})</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>

          <!-- Card 5: Reports -->
          <button type="button" class="menu-card" @click="navigate('reports')">
            <div class="menu-card-top">
              <div class="menu-card-head">
                <div class="menu-icon is-amber">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 3v18h18" /><path d="M18 17V9" /><path d="M13 17V5" /><path d="M8 17v-3" />
                  </svg>
                </div>
                <span class="card-badge is-neutral">อัปเดตล่าสุด</span>
              </div>
              <div>
                <h2 class="menu-card-title">รายงานและยอดขาย</h2>
                <p class="menu-card-desc">สรุปหมวดหมู่สินค้าขายดี ยอดสั่งซื้อรายวัน และสัดส่วนลูกค้าสุนัขเทียบกับแมว</p>
              </div>
            </div>
            <div class="menu-card-foot is-sage">
              <span>เปิดดูรายงานสรุป</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>

          <!-- Card 6: Settings -->
          <button type="button" class="menu-card" @click="navigate('settings')">
            <div class="menu-card-top">
              <div class="menu-card-head">
                <div class="menu-icon is-sand">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <span class="card-badge is-sage">ค่าส่งฟรี ฿{{ settings.freeShippingMin }}</span>
              </div>
              <div>
                <h2 class="menu-card-title">ตั้งค่าร้านค้า</h2>
                <p class="menu-card-desc">กำหนดขั้นต่ำส่งฟรี ค่าจัดส่งมาตรฐาน และส่วนลดสำหรับการสั่งซื้อรายเดือน</p>
              </div>
            </div>
            <div class="menu-card-foot is-sage">
              <span>แก้ไขการตั้งค่า</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>
      </section>

      <!-- VIEW 2: PRODUCTS MANAGEMENT -->
      <section v-else-if="currentView === 'products'" class="view-section">
        <div class="view-header">
          <div>
            <h1 class="page-title">จัดการสินค้าและสต็อก</h1>
            <p class="page-sub">เพิ่มสินค้า แยกขนาดถุง โภชนาการ ปรับสต็อกด่วน และเปิด-ปิดการแสดงผลหน้าร้าน</p>
          </div>
          <button type="button" class="btn-sage" @click="openNewProductModal">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M5 12h14" /><path d="M12 5v14" />
            </svg>
            เพิ่มสินค้าใหม่
          </button>
        </div>

        <div class="filter-bar">
          <input
            v-model.trim="prodSearch"
            type="text"
            placeholder="ค้นหาชื่อสินค้าหรือหมวดหมู่..."
            class="search-input-box"
          />
          <label class="low-only-check">
            <input v-model="prodLowOnly" type="checkbox" />
            <span>แสดงเฉพาะสต็อกต่ำ (&le; 5)</span>
          </label>
        </div>

        <div v-if="filteredProducts.length === 0" class="empty-card">
          ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
        </div>

        <div v-else class="products-grid">
          <article
            v-for="product in filteredProducts"
            :key="product.id"
            class="product-admin-card"
            :class="{
              'is-low-border': getMinStock(product) <= 5,
              'is-inactive-card': product.isActive === false
            }"
          >
            <div class="pac-top">
              <div>
                <span class="pac-meta">
                  {{ product.sku || product.petType || 'PT' }} &bull; {{ product.category }}
                </span>
                <h3 class="pac-title">{{ product.name }}</h3>
                <p v-if="product.nutrition" class="pac-sub">
                  โปรตีน {{ product.nutrition.protein || '-' }} &bull; ไขมัน {{ product.nutrition.fat || '-' }} &bull; ไฟเบอร์ {{ product.nutrition.fiber || '-' }}
                </p>
              </div>

              <label class="toggle-pill-wrap" :title="product.isActive !== false ? 'ปิดการขายชั่วคราว' : 'เปิดขาย'">
                <input
                  type="checkbox"
                  class="sr-only-input"
                  :checked="product.isActive !== false"
                  :disabled="busyId === product.id"
                  @change="handleToggleStatus(product)"
                />
                <span class="status-toggle-pill" :class="product.isActive !== false ? 'is-on' : 'is-off'">
                  {{ product.isActive !== false ? 'เปิดขายอยู่' : 'ปิดการขาย' }}
                </span>
              </label>
            </div>

            <!-- Packs & Quick Stock -->
            <div class="pac-packs">
              <template v-if="product.packs && product.packs.length > 0">
                <div
                  v-for="pk in product.packs"
                  :key="pk.label"
                  class="pac-pack-row"
                  :class="{ 'is-low-pack': pk.stock <= 5 }"
                >
                  <div class="pac-pack-info">
                    <span class="pac-pack-label">{{ pk.label }}</span>
                    <span class="pac-pack-price">{{ formatCurrency(pk.price) }}</span>
                    <span class="pac-pack-stock" :class="{ 'text-alert': pk.stock <= 5 }">
                      คงเหลือ {{ pk.stock }} ชิ้น {{ pk.stock <= 5 ? '(สต็อกต่ำ)' : '' }}
                    </span>
                  </div>
                  <div class="pac-pack-actions">
                    <button
                      type="button"
                      class="btn-mini-stock"
                      :disabled="pk.stock <= 0 || busyId === product.id"
                      @click="adjustStock(product, -1, pk.label)"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      class="btn-mini-stock is-plus"
                      :disabled="busyId === product.id"
                      @click="adjustStock(product, 10, pk.label)"
                    >
                      +10 สต็อก
                    </button>
                  </div>
                </div>
              </template>
              <template v-else>
                <div class="pac-pack-row" :class="{ 'is-low-pack': product.stock <= 5 }">
                  <div class="pac-pack-info">
                    <span class="pac-pack-price">{{ formatCurrency(product.price) }}</span>
                    <span class="pac-pack-stock" :class="{ 'text-alert': product.stock <= 5 }">
                      คงเหลือ {{ product.stock }} ชิ้น {{ product.stock <= 5 ? '(สต็อกต่ำ)' : '' }}
                    </span>
                  </div>
                  <div class="pac-pack-actions">
                    <button
                      type="button"
                      class="btn-mini-stock"
                      :disabled="product.stock <= 0 || busyId === product.id"
                      @click="adjustStock(product, -1)"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      class="btn-mini-stock is-plus"
                      :disabled="busyId === product.id"
                      @click="adjustStock(product, 10)"
                    >
                      +10 สต็อก
                    </button>
                  </div>
                </div>
              </template>
            </div>

            <div class="pac-foot">
              <span class="pac-total-stock" :class="{ 'text-alert': getMinStock(product) <= 5 }">
                สต็อกรวม: {{ product.stock }} ชิ้น
              </span>
              <button type="button" class="btn-edit-card" @click="openEditProductModal(product)">
                แก้ไขข้อมูล / ขนาดถุง
              </button>
            </div>
          </article>
        </div>
      </section>

      <!-- VIEW 3: ORDERS MANAGEMENT -->
      <section v-else-if="currentView === 'orders'" class="view-section">
        <div class="view-header">
          <div>
            <h1 class="page-title">จัดการคำสั่งซื้อ</h1>
            <p class="page-sub">ตรวจสอบยอดเงิน กรอกเลขพัสดุ และยกเลิกออเดอร์พร้อมคืนสต็อกอัตโนมัติ</p>
          </div>

          <form class="order-search-form" @submit.prevent="loadAdminOrders">
            <input
              v-model.trim="orderSearchQuery"
              type="text"
              placeholder="ค้นหาเลข Order หรืออีเมลลูกค้า..."
              class="search-input-box"
            />
            <button type="submit" class="btn-sage btn-sm">ค้นหา</button>
            <button
              v-if="orderSearchQuery"
              type="button"
              class="btn-outline-pill btn-sm"
              @click="clearOrderSearch"
            >
              ล้าง
            </button>
          </form>
        </div>

        <div class="order-tabs-row">
          <button
            v-for="tab in orderStatusTabs"
            :key="tab.value"
            type="button"
            class="order-tab-btn"
            :class="{ 'is-active': orderStatusFilter === tab.value }"
            @click="setOrderStatusFilter(tab.value)"
          >
            {{ tab.label }}
          </button>
        </div>

        <div v-if="loadingOrders" class="empty-card">กำลังโหลดรายการคำสั่งซื้อ...</div>
        <div v-else-if="orders.length === 0" class="empty-card">ไม่พบคำสั่งซื้อตามเงื่อนไขที่เลือก</div>

        <div v-else class="orders-card-list">
          <div v-for="order in orders" :key="order.id" class="order-row-card">
            <div class="order-row-left">
              <div class="order-row-badges">
                <span class="order-id-text">{{ order.orderNumber || ('#' + String(order.id).slice(-6).toUpperCase()) }}</span>
                <span class="order-status-badge" :class="`st-${order.status}`">
                  {{ getOrderStatusLabel(order.status) }}
                </span>
                <span class="pay-mini-badge" :class="order.paymentStatus === 'verified' ? 'is-verified' : 'is-unpaid'">
                  {{ order.paymentStatus === 'verified' ? 'ยืนยันยอดแล้ว' : 'รอตรวจยอด' }}
                </span>
              </div>
              <p class="order-row-meta">
                ลูกค้า: {{ order.shippingName || order.username }}
                <span v-if="order.userEmail"> ({{ order.userEmail }})</span>
                &bull; {{ order.items.length }} รายการ
                <span v-if="order.trackingNumber">
                  &bull; พัสดุ: {{ order.shippingCarrier ? order.shippingCarrier + ' ' : '' }}{{ order.trackingNumber }}
                </span>
              </p>
            </div>

            <div class="order-row-right">
              <span class="order-row-total">{{ formatCurrency(order.total) }}</span>
              <button type="button" class="btn-sage btn-sm" @click="openOrderModal(order)">
                จัดการออเดอร์
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW 4: PROMOS -->
      <section v-else-if="currentView === 'promos'" class="view-section">
        <div class="view-header">
          <div>
            <h1 class="page-title">โปรโมชันและโค้ดส่วนลด</h1>
            <p class="page-sub">จัดการโค้ดส่วนลดสำหรับใช้ในตะกร้าสินค้า</p>
          </div>
        </div>

        <form class="promo-create-card" @submit.prevent="addPromo">
          <label class="field-box">
            <span>รหัสโค้ด</span>
            <input v-model.trim="newPromo.code" type="text" required placeholder="เช่น PET20" class="input-soft uppercase" />
          </label>
          <label class="field-box">
            <span>ส่วนลด (%)</span>
            <input v-model.number="newPromo.pct" type="number" min="5" max="50" required class="input-soft" />
          </label>
          <label class="field-box">
            <span>ยอดขั้นต่ำ (บาท)</span>
            <input v-model.number="newPromo.min" type="number" min="0" required class="input-soft" />
          </label>
          <button type="submit" class="btn-sage">สร้างโค้ดใหม่</button>
        </form>

        <div class="promos-grid">
          <div v-for="pr in promos" :key="pr.code" class="promo-card">
            <div>
              <p class="promo-code">{{ pr.code }}</p>
              <p class="promo-desc">ลด {{ pr.pct }}% (ขั้นต่ำ {{ formatCurrency(pr.min) }})</p>
            </div>
            <button
              type="button"
              class="status-toggle-pill"
              :class="pr.active ? 'is-on' : 'is-off'"
              @click="togglePromo(pr)"
            >
              {{ pr.active ? 'เปิดใช้งาน' : 'ปิดอยู่' }}
            </button>
          </div>
        </div>
      </section>

      <!-- VIEW 5: USERS APPROVAL -->
      <section v-else-if="currentView === 'users'" class="view-section">
        <div class="view-header">
          <div>
            <h1 class="page-title">จัดการอนุมัติสมาชิก (Users)</h1>
            <p class="page-sub">ข้อมูลสมาชิกจากตาราง users — อนุมัติหรือระงับสิทธิ์การเข้าใช้งานผ่าน API (isApproved)</p>
          </div>
          <input
            v-model.trim="userSearchQuery"
            type="text"
            placeholder="ค้นหาชื่อผู้ใช้หรืออีเมล..."
            class="search-input-box"
          />
        </div>

        <div class="order-tabs-row">
          <button
            type="button"
            class="order-tab-btn"
            :class="{ 'is-active': userApprovalFilter === 'all' }"
            @click="userApprovalFilter = 'all'"
          >
            ทั้งหมด ({{ adminUsers.length }})
          </button>
          <button
            type="button"
            class="order-tab-btn"
            :class="{ 'is-active': userApprovalFilter === 'pending' }"
            @click="userApprovalFilter = 'pending'"
          >
            รออนุมัติ ({{ pendingUsersCount }})
          </button>
          <button
            type="button"
            class="order-tab-btn"
            :class="{ 'is-active': userApprovalFilter === 'approved' }"
            @click="userApprovalFilter = 'approved'"
          >
            อนุมัติแล้ว ({{ adminUsers.length - pendingUsersCount }})
          </button>
        </div>

        <div v-if="loadingUsers" class="empty-card">กำลังโหลดข้อมูลสมาชิก...</div>
        <div v-else-if="filteredUsers.length === 0" class="empty-card">ไม่พบสมาชิกตามเงื่อนไขที่เลือก</div>

        <div v-else class="orders-card-list">
          <div v-for="u in filteredUsers" :key="u.id" class="order-row-card">
            <div class="order-row-left">
              <div class="order-row-badges">
                <span class="order-id-text">{{ u.name || u.username }}</span>
                <span class="pay-mini-badge" :class="u.role === 'admin' ? 'is-verified' : 'is-unpaid'">
                  {{ u.role || 'customer' }}
                </span>
                <span class="order-status-badge" :class="u.isApproved !== false ? 'st-shipped' : 'st-pending'">
                  {{ u.isApproved !== false ? 'อนุมัติแล้ว' : 'รออนุมัติ' }}
                </span>
              </div>
              <p class="order-row-meta">
                Username: {{ u.username }} &bull; อีเมล: {{ u.email || '-' }}
              </p>
            </div>

            <div class="order-row-right">
              <button
                type="button"
                class="status-toggle-pill"
                :class="u.isApproved !== false ? 'is-off' : 'is-on'"
                :disabled="busyUserId === u.id || u.role === 'admin'"
                :title="u.role === 'admin' ? 'ไม่สามารถระงับบัญชีแอดมินได้' : ''"
                @click="handleApproveUser(u)"
              >
                {{
                  u.role === 'admin'
                    ? 'แอดมิน (อนุมัติอัตโนมัติ)'
                    : u.isApproved !== false
                      ? 'ยกเลิกอนุมัติ'
                      : 'อนุมัติสมาชิก'
                }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- VIEW 6: REPORTS -->
      <section v-else-if="currentView === 'reports'" class="view-section">
        <div class="view-header">
          <div>
            <h1 class="page-title">รายงานและยอดขายสรุป</h1>
            <p class="page-sub">ภาพรวมหมวดหมู่ขายดีและสัดส่วนการสั่งซื้อ</p>
          </div>
        </div>

        <div class="reports-grid">
          <div class="report-card">
            <h2 class="report-card-title">สัดส่วนยอดขายตามหมวดหมู่</h2>
            <div class="bars-list">
              <div v-for="cat in categoryReport" :key="cat.label">
                <div class="bar-head">
                  <span>{{ cat.label }}</span>
                  <strong>{{ cat.pct }}%</strong>
                </div>
                <div class="bar-track">
                  <div class="bar-fill" :style="{ width: cat.pct + '%', backgroundColor: cat.color }"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="bestseller-card">
            <div>
              <p class="bestseller-eyebrow">สินค้าขายดีอันดับ 1</p>
              <h2 class="bestseller-title">{{ topProductName }}</h2>
              <p class="bestseller-desc">
                ขนาดถุงที่ลูกค้าเลือกมากที่สุดคือ <strong>3 กก.</strong> และมีลูกค้าสั่งซื้อแบบรายเดือนอย่างต่อเนื่อง
              </p>
            </div>
            <button type="button" class="btn-white-pill" @click="navigate('products')">
              ไปเช็กสต็อกสินค้า
            </button>
          </div>
        </div>
      </section>

      <!-- VIEW 7: SETTINGS -->
      <section v-else-if="currentView === 'settings'" class="view-section">
        <div class="view-header">
          <div>
            <h1 class="page-title">ตั้งค่าร้านค้า</h1>
            <p class="page-sub">กำหนดเงื่อนไขค่าจัดส่งและส่วนลดสมาชิก</p>
          </div>
        </div>

        <form class="settings-card" @submit.prevent="saveSettings">
          <label class="field-box">
            <span>ยอดขั้นต่ำส่งฟรี (บาท)</span>
            <input v-model.number="settings.freeShippingMin" type="number" min="0" class="input-soft" />
          </label>
          <label class="field-box">
            <span>ค่าจัดส่งมาตรฐาน (บาท)</span>
            <input v-model.number="settings.standardShippingFee" type="number" min="0" class="input-soft" />
          </label>
          <label class="field-box">
            <span>ส่วนลดสั่งซื้อรายเดือน (%)</span>
            <input v-model.number="settings.subDiscountPct" type="number" min="0" max="50" class="input-soft" />
          </label>
          <button type="submit" class="btn-sage">บันทึกการตั้งค่า</button>
        </form>
      </section>
    </main>

    <!-- Product Add/Edit Modal (with Basic, Nutrition, Packs Table) -->
    <div v-if="showProductModal" class="modal-backdrop" role="dialog" aria-modal="true" @click.self="closeProductModal">
      <div class="modal-card modal-lg">
        <div class="modal-head">
          <div>
            <h3>{{ productForm.id ? 'แก้ไขข้อมูลสินค้า' : 'เพิ่มสินค้าใหม่' }}</h3>
            <p class="page-sub">กรอกข้อมูลพื้นฐาน โภชนาการ และขนาดถุง (packs)</p>
          </div>
          <button type="button" class="modal-close-btn" @click="closeProductModal">&times;</button>
        </div>

        <form class="modal-form" @submit.prevent="handleSaveProduct">
          <div class="modal-section">
            <h4 class="modal-sec-title">1. ข้อมูลพื้นฐาน</h4>
            <div class="form-grid-2">
              <label class="field-box span-2">
                <span>ชื่อสินค้า *</span>
                <input v-model.trim="productForm.name" type="text" required placeholder="เช่น Holistic Salmon & Sweet Potato" class="input-soft" />
              </label>

              <label class="field-box">
                <span>หมวดหมู่</span>
                <select v-model="productForm.category" class="input-soft">
                  <option value="อาหารสุนัข">อาหารสุนัข</option>
                  <option value="อาหารแมว">อาหารแมว</option>
                  <option value="ขนมฟรีซดราย">ขนมฟรีซดราย</option>
                  <option value="ทั่วไป">ทั่วไป</option>
                </select>
              </label>

              <label class="field-box">
                <span>ชนิดสัตว์เลี้ยง</span>
                <select v-model="productForm.petType" class="input-soft">
                  <option value="dog">สุนัข (dog)</option>
                  <option value="cat">แมว (cat)</option>
                  <option value="all">สุนัขและแมว (all)</option>
                </select>
              </label>

              <label class="field-box">
                <span>ช่วงวัย</span>
                <select v-model="productForm.ageStage" class="input-soft">
                  <option value="puppy">ลูกสัตว์ (puppy)</option>
                  <option value="adult">โตเต็มวัย (adult)</option>
                  <option value="senior">สูงวัย (senior)</option>
                  <option value="all">ทุกช่วงวัย (all)</option>
                </select>
              </label>

              <label class="field-box">
                <span>สูตรอาหาร</span>
                <input v-model.trim="productForm.formula" type="text" placeholder="เช่น Holistic, Indoor" class="input-soft" />
              </label>

              <label class="field-box span-2">
                <span>URL รูปภาพ</span>
                <input v-model.trim="productForm.image" type="text" placeholder="/images/products/dog-salmon.jpg" class="input-soft" />
              </label>

              <label class="field-box span-2">
                <span>รายละเอียดสินค้า</span>
                <textarea v-model.trim="productForm.description" rows="2" class="input-soft"></textarea>
              </label>
            </div>
          </div>

          <div class="modal-section">
            <h4 class="modal-sec-title">2. ข้อมูลโภชนาการ</h4>
            <div class="form-grid-4">
              <label class="field-box">
                <span>โปรตีน</span>
                <input v-model.trim="productForm.nutrition.protein" type="text" placeholder="28%" class="input-soft" />
              </label>
              <label class="field-box">
                <span>ไขมัน</span>
                <input v-model.trim="productForm.nutrition.fat" type="text" placeholder="14%" class="input-soft" />
              </label>
              <label class="field-box">
                <span>ไฟเบอร์</span>
                <input v-model.trim="productForm.nutrition.fiber" type="text" placeholder="4%" class="input-soft" />
              </label>
              <label class="field-box">
                <span>ความชื้น</span>
                <input v-model.trim="productForm.nutrition.moisture" type="text" placeholder="10%" class="input-soft" />
              </label>
            </div>
          </div>

          <div class="modal-section">
            <div class="packs-head">
              <h4 class="modal-sec-title">3. ขนาดถุง ราคา และสต็อก (Packs)</h4>
              <button type="button" class="btn-outline-pill btn-sm" @click="addPackRow">+ เพิ่มขนาดถุง</button>
            </div>

            <div class="packs-table-wrap">
              <table class="packs-table">
                <thead>
                  <tr>
                    <th>ขนาดถุง</th>
                    <th>ราคา (บาท)</th>
                    <th>สต็อก</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(pk, idx) in productForm.packs" :key="idx">
                    <td><input v-model.trim="pk.label" type="text" required placeholder="1.5 กก." class="input-soft" /></td>
                    <td><input v-model.number="pk.price" type="number" min="0" required class="input-soft" /></td>
                    <td><input v-model.number="pk.stock" type="number" min="0" required class="input-soft" /></td>
                    <td>
                      <button type="button" class="btn-remove-pack" :disabled="productForm.packs.length <= 1" @click="removePackRow(idx)">
                        &times;
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="modal-foot">
            <label class="low-only-check">
              <input v-model="productForm.isActive" type="checkbox" />
              <span>เปิดขายสินค้านี้</span>
            </label>
            <div class="modal-foot-btns">
              <button type="button" class="btn-outline-pill" @click="closeProductModal">ยกเลิก</button>
              <button type="submit" class="btn-sage" :disabled="isSavingProduct">
                {{ isSavingProduct ? 'กำลังบันทึก...' : 'บันทึกสินค้า' }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Order Detail Modal -->
    <div v-if="selectedOrder" class="modal-backdrop" role="dialog" aria-modal="true" @click.self="closeOrderModal">
      <div class="modal-card">
        <div class="modal-head">
          <div>
            <h3>{{ selectedOrder.orderNumber || ('#' + String(selectedOrder.id).slice(-6).toUpperCase()) }}</h3>
            <p class="page-sub">
              ลูกค้า: {{ selectedOrder.shippingName || selectedOrder.username }}
              <span v-if="selectedOrder.userEmail">({{ selectedOrder.userEmail }})</span>
              &bull; ยอดสุทธิ {{ formatCurrency(selectedOrder.total) }}
            </p>
          </div>
          <button type="button" class="modal-close-btn" @click="closeOrderModal">&times;</button>
        </div>

        <div class="order-modal-items">
          <div v-for="(item, idx) in selectedOrder.items" :key="idx" class="om-item-row">
            <span>
              {{ item.name }}
              <span v-if="item.packLabel" class="muted">({{ item.packLabel }})</span>
              &times; {{ item.quantity }}
            </span>
            <strong>{{ formatCurrency(item.price * item.quantity) }}</strong>
          </div>
          <div v-if="selectedOrder.shippingAddress && selectedOrder.shippingAddress !== '-'" class="om-addr">
            จัดส่งที่: {{ selectedOrder.shippingAddress }} ({{ selectedOrder.shippingPhone }})
          </div>
        </div>

        <div class="form-grid-2">
          <label class="field-box">
            <span>บริษัทขนส่ง</span>
            <select v-model="orderModalForm.shippingCarrier" class="input-soft">
              <option value="">-- เลือกขนส่ง --</option>
              <option value="Flash Express">Flash Express</option>
              <option value="Kerry Express">Kerry Express</option>
              <option value="J&T Express">J&amp;T Express</option>
              <option value="Thailand Post (EMS)">Thailand Post (EMS)</option>
            </select>
          </label>
          <label class="field-box">
            <span>เลขพัสดุ (Tracking Number)</span>
            <input v-model.trim="orderModalForm.trackingNumber" type="text" placeholder="เช่น TH0123456789" class="input-soft" />
          </label>
        </div>

        <div class="om-actions">
          <button
            type="button"
            class="btn-om is-paid"
            :disabled="isUpdatingOrder"
            @click="applyOrderAction('paid')"
          >
            ยืนยันชำระเงิน
          </button>
          <button
            type="button"
            class="btn-om is-ship"
            :disabled="isUpdatingOrder"
            @click="applyOrderAction('shipped')"
          >
            บันทึกจัดส่งแล้ว
          </button>
          <button
            v-if="selectedOrder.status !== 'cancelled'"
            type="button"
            class="btn-om is-cancel"
            :disabled="isUpdatingOrder"
            @click="applyOrderAction('cancelled')"
          >
            ยกเลิก + คืนสต็อก
          </button>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div v-if="toastMessage" class="toast-pill" role="status">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8CE0B3" stroke-width="2.5">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="m9 11 3 3L22 4" />
      </svg>
      <span>{{ toastMessage }}</span>
    </div>
  </div>
</template>

<script>
import {
  store,
  fetchAdminProducts,
  fetchAdminOrders,
  fetchAdminUsers,
  approveAdminUser,
  saveProduct,
  toggleProductStatus,
  updateProductStock,
  updateAdminOrderStatus,
  formatCurrency
} from '../store/shopStore'

const emptyProductForm = () => ({
  id: null,
  name: '',
  category: 'อาหารสุนัข',
  petType: 'dog',
  ageStage: 'adult',
  formula: '',
  image: '/images/products/dog-salmon.jpg',
  description: '',
  isActive: true,
  nutrition: {
    protein: '28%',
    fat: '14%',
    fiber: '4%',
    moisture: '10%'
  },
  packs: [{ label: '1.5 กก.', price: 590, stock: 20 }]
})

export default {
  name: 'AdminView',
  data() {
    return {
      currentView: 'hub',
      prodSearch: '',
      prodLowOnly: false,
      showProductModal: false,
      productForm: emptyProductForm(),
      isSavingProduct: false,
      busyId: null,

      orderStatusFilter: 'all',
      orderSearchQuery: '',
      loadingOrders: false,
      selectedOrder: null,
      orderModalForm: {
        shippingCarrier: '',
        trackingNumber: ''
      },
      isUpdatingOrder: false,
      orderStatusTabs: [
        { value: 'all', label: 'ทั้งหมด' },
        { value: 'pending', label: 'รอตรวจยอด' },
        { value: 'paid', label: 'รอจัดส่ง' },
        { value: 'shipped', label: 'จัดส่งแล้ว' },
        { value: 'completed', label: 'สำเร็จ' },
        { value: 'cancelled', label: 'ยกเลิก' }
      ],

      newPromo: { code: '', pct: 15, min: 500 },
      promos: [
        { code: 'PAWS10', pct: 10, min: 0, active: true },
        { code: 'WELCOME15', pct: 15, min: 1000, active: true }
      ],
      userApprovalFilter: 'all',
      userSearchQuery: '',
      loadingUsers: false,
      busyUserId: null,
      settings: {
        freeShippingMin: 890,
        standardShippingFee: 60,
        subDiscountPct: 10
      },
      toastMessage: '',
      toastTimer: null
    }
  },
  created() {
    fetchAdminProducts()
    this.loadAdminOrders()
    this.loadAdminUsers()
  },
  computed: {
    adminDisplayName() {
      return (store.currentUser && (store.currentUser.name || store.currentUser.username)) || 'แอดมิน'
    },
    products() {
      return store.adminProducts.length > 0 ? store.adminProducts : store.products
    },
    filteredProducts() {
      const q = this.prodSearch.toLowerCase()
      return this.products.filter(p => {
        if (this.prodLowOnly && this.getMinStock(p) > 5) return false
        if (q) {
          const name = String(p.name || '').toLowerCase()
          const cat = String(p.category || '').toLowerCase()
          const sku = String(p.sku || '').toLowerCase()
          if (!name.includes(q) && !cat.includes(q) && !sku.includes(q)) return false
        }
        return true
      })
    },
    orders() {
      return store.adminOrders
    },
    adminUsers() {
      return store.adminUsers
    },
    pendingUsersCount() {
      return this.adminUsers.filter(u => u.isApproved === false).length
    },
    filteredUsers() {
      const q = this.userSearchQuery.toLowerCase()
      return this.adminUsers.filter(u => {
        if (this.userApprovalFilter === 'pending' && u.isApproved !== false) return false
        if (this.userApprovalFilter === 'approved' && u.isApproved === false) return false
        if (q) {
          const username = String(u.username || '').toLowerCase()
          const name = String(u.name || '').toLowerCase()
          const email = String(u.email || '').toLowerCase()
          if (!username.includes(q) && !name.includes(q) && !email.includes(q)) return false
        }
        return true
      })
    },
    lowStockCount() {
      return this.products.filter(p => this.getMinStock(p) <= 5).length
    },
    pendingOrderCount() {
      return this.orders.filter(o => o.status === 'pending' || o.status === 'paid').length
    },
    totalSales() {
      return this.orders
        .filter(o => o.status !== 'cancelled')
        .reduce((sum, o) => sum + Number(o.total || 0), 0)
    },
    activePromoCount() {
      return this.promos.filter(p => p.active).length
    },
    topProductName() {
      return (this.products[0] && this.products[0].name) || 'Holistic Salmon & Sweet Potato'
    },
    categoryReport() {
      return [
        { label: 'อาหารสุนัข', pct: 52, color: '#3D6B58' },
        { label: 'อาหารแมว', pct: 34, color: '#C86D51' },
        { label: 'ขนมฟรีซดราย', pct: 14, color: '#B87D14' }
      ]
    }
  },
  methods: {
    formatCurrency,
    showToast(msg) {
      this.toastMessage = msg
      clearTimeout(this.toastTimer)
      this.toastTimer = setTimeout(() => {
        this.toastMessage = ''
      }, 2600)
    },
    navigate(view) {
      this.currentView = view
      if (view === 'orders') {
        this.loadAdminOrders()
      } else if (view === 'products') {
        fetchAdminProducts()
      } else if (view === 'users') {
        this.loadAdminUsers()
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    getMinStock(product) {
      if (Array.isArray(product.packs) && product.packs.length > 0) {
        return Math.min(...product.packs.map(pk => Number(pk.stock || 0)))
      }
      return Number(product.stock || 0)
    },
    openNewProductModal() {
      this.productForm = emptyProductForm()
      this.showProductModal = true
    },
    openEditProductModal(product) {
      const packs =
        Array.isArray(product.packs) && product.packs.length > 0
          ? product.packs.map(pk => ({
              label: pk.label,
              price: Number(pk.price || 0),
              stock: Number(pk.stock || 0)
            }))
          : [{ label: 'ขนาดมาตรฐาน', price: Number(product.price || 0), stock: Number(product.stock || 0) }]

      this.productForm = {
        id: product.id,
        name: product.name || '',
        category: product.category || 'อาหารสุนัข',
        petType: product.petType || 'dog',
        ageStage: product.ageStage || 'adult',
        formula: product.formula || '',
        image: product.image || '/images/products/dog-salmon.jpg',
        description: product.description || '',
        isActive: product.isActive !== false,
        nutrition: {
          protein: (product.nutrition && product.nutrition.protein) || '28%',
          fat: (product.nutrition && product.nutrition.fat) || '14%',
          fiber: (product.nutrition && product.nutrition.fiber) || '4%',
          moisture: (product.nutrition && product.nutrition.moisture) || '10%'
        },
        packs
      }
      this.showProductModal = true
    },
    closeProductModal() {
      if (this.isSavingProduct) return
      this.showProductModal = false
    },
    addPackRow() {
      this.productForm.packs.push({ label: '', price: 0, stock: 0 })
    },
    removePackRow(idx) {
      if (this.productForm.packs.length <= 1) return
      this.productForm.packs.splice(idx, 1)
    },
    async handleSaveProduct() {
      if (this.isSavingProduct) return
      this.isSavingProduct = true
      try {
        const cleanedPacks = this.productForm.packs
          .filter(pk => pk.label && String(pk.label).trim() !== '')
          .map(pk => ({
            label: String(pk.label).trim(),
            price: Number(pk.price || 0),
            stock: Math.max(0, parseInt(pk.stock, 10) || 0)
          }))

        const payload = {
          id: this.productForm.id,
          name: this.productForm.name,
          category: this.productForm.category,
          petType: this.productForm.petType,
          ageStage: this.productForm.ageStage,
          formula: this.productForm.formula,
          image: this.productForm.image || '/images/products/dog-salmon.jpg',
          description: this.productForm.description,
          isActive: this.productForm.isActive !== false,
          nutrition: { ...this.productForm.nutrition },
          packs: cleanedPacks,
          price: cleanedPacks.length > 0 ? cleanedPacks[0].price : 0,
          stock: cleanedPacks.reduce((sum, pk) => sum + pk.stock, 0)
        }

        const isEdit = Boolean(payload.id)
        await saveProduct(payload)
        this.showProductModal = false
        this.showToast(isEdit ? 'บันทึกการแก้ไขสินค้าแล้ว' : 'เพิ่มสินค้าใหม่เรียบร้อยแล้ว')
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถบันทึกสินค้าได้')
      } finally {
        this.isSavingProduct = false
      }
    },
    async handleToggleStatus(product) {
      if (this.busyId) return
      const nextStatus = product.isActive === false
      this.busyId = product.id
      try {
        await toggleProductStatus(product.id, nextStatus)
        this.showToast(`${product.name}: ${nextStatus ? 'เปิดขายแล้ว' : 'ปิดการขายแล้ว'}`)
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถเปลี่ยนสถานะสินค้าได้')
      } finally {
        this.busyId = null
      }
    },
    async adjustStock(product, delta, packLabel) {
      if (this.busyId) return
      this.busyId = product.id
      try {
        await updateProductStock(product.id, packLabel ? { packLabel, delta } : { delta })
        this.showToast(`อัปเดตสต็อก ${product.name} แล้ว`)
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถปรับยอดสต็อกได้')
      } finally {
        this.busyId = null
      }
    },
    async loadAdminOrders() {
      this.loadingOrders = true
      try {
        await fetchAdminOrders({
          status: this.orderStatusFilter,
          q: this.orderSearchQuery
        })
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถโหลดรายการคำสั่งซื้อได้')
      } finally {
        this.loadingOrders = false
      }
    },
    setOrderStatusFilter(status) {
      this.orderStatusFilter = status
      this.loadAdminOrders()
    },
    clearOrderSearch() {
      this.orderSearchQuery = ''
      this.loadAdminOrders()
    },
    getOrderStatusLabel(status) {
      const map = {
        pending: 'รอตรวจยอด',
        paid: 'รอจัดส่ง',
        shipped: 'จัดส่งแล้ว',
        completed: 'สำเร็จ',
        cancelled: 'ยกเลิก'
      }
      return map[status] || status
    },
    openOrderModal(order) {
      this.selectedOrder = order
      this.orderModalForm = {
        shippingCarrier: order.shippingCarrier || '',
        trackingNumber: order.trackingNumber || ''
      }
    },
    closeOrderModal() {
      if (this.isUpdatingOrder) return
      this.selectedOrder = null
    },
    async applyOrderAction(nextStatus) {
      if (!this.selectedOrder || this.isUpdatingOrder) return
      if (nextStatus === 'shipped' && !this.orderModalForm.trackingNumber) {
        this.showToast('กรุณากรอกเลขพัสดุก่อนบันทึกจัดส่ง')
        return
      }
      if (
        nextStatus === 'cancelled' &&
        !window.confirm(`ยืนยันยกเลิกออเดอร์ ${this.selectedOrder.orderNumber || ''} และคืนสต็อกสินค้าใช่หรือไม่?`)
      ) {
        return
      }
      this.isUpdatingOrder = true
      try {
        const payload = {
          status: nextStatus,
          paymentVerified: nextStatus === 'paid' || nextStatus === 'shipped' ? true : undefined,
          shippingCarrier: this.orderModalForm.shippingCarrier,
          trackingNumber: this.orderModalForm.trackingNumber
        }
        await updateAdminOrderStatus(this.selectedOrder.id, payload)
        await this.loadAdminOrders()
        this.selectedOrder = null
        this.showToast(
          nextStatus === 'cancelled'
            ? 'ยกเลิกออเดอร์และคืนสต็อกสินค้าเรียบร้อยแล้ว'
            : 'อัปเดตสถานะคำสั่งซื้อเรียบร้อยแล้ว'
        )
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถอัปเดตคำสั่งซื้อได้')
      } finally {
        this.isUpdatingOrder = false
      }
    },
    addPromo() {
      if (!this.newPromo.code) return
      const code = this.newPromo.code.toUpperCase()
      this.promos.unshift({ code, pct: this.newPromo.pct, min: this.newPromo.min, active: true })
      this.newPromo.code = ''
      this.showToast(`สร้างโค้ด ${code} เรียบร้อยแล้ว`)
    },
    togglePromo(pr) {
      pr.active = !pr.active
      this.showToast(`อัปเดตสถานะโค้ด ${pr.code} แล้ว`)
    },
    async loadAdminUsers() {
      this.loadingUsers = true
      try {
        await fetchAdminUsers()
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถโหลดข้อมูลสมาชิกได้')
      } finally {
        this.loadingUsers = false
      }
    },
    async handleApproveUser(user) {
      if (this.busyUserId || user.role === 'admin') return
      const nextApproved = user.isApproved === false
      this.busyUserId = user.id
      try {
        await approveAdminUser(user.id, nextApproved)
        this.showToast(`${user.username}: ${nextApproved ? 'อนุมัติสมาชิกแล้ว' : 'ยกเลิกการอนุมัติแล้ว'}`)
      } catch (err) {
        this.showToast(err.message || 'ไม่สามารถอัปเดตสถานะสมาชิกได้')
      } finally {
        this.busyUserId = null
      }
    },
    saveSettings() {
      this.showToast('บันทึกการตั้งค่าร้านค้าเรียบร้อยแล้ว')
    }
  }
}
</script>

<style scoped>
.admin-shell {
  min-height: calc(100vh - 80px);
  background-color: #faf8f5;
  color: #1e2421;
}

.admin-topbar {
  background-color: rgba(250, 248, 245, 0.95);
  border-bottom: 1px solid #e6dfd3;
}

.admin-topbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.hub-logo-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
}

.hub-logo-icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background-color: #3d6b58;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hub-logo-title {
  display: block;
  font-weight: 700;
  font-size: 1rem;
  color: #1e2421;
  line-height: 1.2;
}

.hub-logo-sub {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  color: #c86d51;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-back-hub {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  background-color: #ffffff;
  border: 1px solid #dfd5c5;
  color: #1e2421;
  font-size: 0.84rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-back-hub:hover {
  background-color: #f2ede4;
}

.admin-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px;
  border-radius: 999px;
  background-color: #eaf1ed;
  color: #2b4d3f;
  font-size: 0.8rem;
  font-weight: 600;
}

.admin-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #3d6b58;
}

.admin-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 16px 56px;
}

.subview-back-row {
  margin-bottom: 14px;
}

.eyebrow {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #c86d51;
}

.page-title {
  margin: 4px 0 0;
  font-size: 1.65rem;
  font-weight: 700;
  color: #1e2421;
}

.page-sub {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: #5e6863;
}

.hub-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 28px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(120px, 1fr));
  gap: 10px;
}

@media (max-width: 640px) {
  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
    width: 100%;
  }
  .kpi-span-mobile {
    grid-column: span 2;
  }
}

.kpi-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 16px;
  padding: 10px 16px;
}

.kpi-label {
  margin: 0;
  font-size: 0.72rem;
  color: #5e6863;
}

.kpi-value {
  margin: 2px 0 0;
  font-size: 1rem;
  font-weight: 700;
}

.kpi-value.is-sage { color: #3d6b58; }
.kpi-value.is-terracotta { color: #c86d51; }
.kpi-value.is-amber { color: #b87d14; }

.menu-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 1024px) {
  .menu-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .menu-cards-grid {
    grid-template-columns: 1fr;
  }
}

.menu-card {
  text-align: left;
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.menu-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px -12px rgba(30, 36, 33, 0.1);
  border-color: #3d6b58;
}

.menu-card-top {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.menu-card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.menu-icon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-icon.is-sage { background-color: #eaf1ed; color: #3d6b58; }
.menu-icon.is-terracotta { background-color: #fdf2ee; color: #c86d51; }
.menu-icon.is-sand { background-color: #f2ede4; color: #2b4d3f; }
.menu-icon.is-amber { background-color: #fff7e6; color: #b87d14; }

.card-badge {
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
}

.card-badge.is-amber { background-color: #fff7e6; color: #b87d14; }
.card-badge.is-terracotta { background-color: #fdf2ee; color: #c86d51; }
.card-badge.is-sage { background-color: #eaf1ed; color: #3d6b58; }
.card-badge.is-neutral { background-color: #f2ede4; color: #4a534e; }

.menu-card-title {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 700;
  color: #1e2421;
}

.menu-card-desc {
  margin: 6px 0 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: #5e6863;
}

.menu-card-foot {
  padding-top: 14px;
  border-top: 1px solid #f2ede4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.88rem;
  font-weight: 600;
}

.menu-card-foot.is-sage { color: #3d6b58; }
.menu-card-foot.is-terracotta { color: #c86d51; }

.view-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.btn-sage {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 14px;
  border: none;
  background-color: #3d6b58;
  color: #ffffff;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-sage:hover:not(:disabled) {
  background-color: #2b4d3f;
}

.btn-sage:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-sm {
  padding: 8px 14px;
  font-size: 0.82rem;
}

.btn-outline-pill {
  padding: 8px 14px;
  border-radius: 12px;
  border: 1px solid #e2dad0;
  background-color: #ffffff;
  color: #1e2421;
  font-size: 0.84rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.search-input-box {
  flex: 1;
  min-width: 220px;
  padding: 9px 14px;
  border-radius: 12px;
  border: 1px solid #e2dad0;
  background-color: #ffffff;
  font-size: 0.88rem;
  font-family: inherit;
}

.search-input-box:focus {
  outline: none;
  border-color: #3d6b58;
}

.low-only-check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 12px;
  background-color: #ffffff;
  border: 1px solid #e2dad0;
  font-size: 0.86rem;
  cursor: pointer;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

@media (max-width: 768px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}

.product-admin-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.product-admin-card.is-low-border {
  border-color: #f3c5b6;
}

.product-admin-card.is-inactive-card {
  opacity: 0.72;
}

.pac-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.pac-meta {
  font-size: 0.72rem;
  font-weight: 600;
  color: #c86d51;
}

.pac-title {
  margin: 2px 0 0;
  font-size: 1rem;
  font-weight: 700;
  color: #1e2421;
}

.pac-sub {
  margin: 4px 0 0;
  font-size: 0.76rem;
  color: #5e6863;
}

.sr-only-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-pill-wrap {
  cursor: pointer;
  flex-shrink: 0;
}

.status-toggle-pill {
  display: inline-block;
  padding: 5px 12px;
  border-radius: 999px;
  border: none;
  font-size: 0.75rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
}

.status-toggle-pill.is-on {
  background-color: #eaf1ed;
  color: #3d6b58;
}

.status-toggle-pill.is-off {
  background-color: #f2ede4;
  color: #5e6863;
}

.pac-packs {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pac-pack-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 12px;
  background-color: #faf8f5;
  border: 1px solid #ede6da;
}

.pac-pack-row.is-low-pack {
  background-color: #fff7ed;
  border-color: #f3c5b6;
}

.pac-pack-info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
}

.pac-pack-label {
  font-weight: 700;
}

.pac-pack-price {
  color: #3d6b58;
  font-weight: 600;
}

.pac-pack-stock {
  color: #5e6863;
}

.text-alert {
  color: #c86d51 !important;
  font-weight: 700;
}

.pac-pack-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.btn-mini-stock {
  padding: 4px 10px;
  border-radius: 8px;
  border: 1px solid #e2dad0;
  background-color: #ffffff;
  font-size: 0.74rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-mini-stock:hover:not(:disabled) {
  border-color: #3d6b58;
}

.btn-mini-stock:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.pac-foot {
  padding-top: 12px;
  border-top: 1px solid #f2ede4;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.pac-total-stock {
  font-size: 0.85rem;
  font-weight: 700;
}

.btn-edit-card {
  padding: 6px 12px;
  border-radius: 10px;
  border: 1px solid #e2dad0;
  background-color: #faf8f5;
  color: #1e2421;
  font-size: 0.78rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-edit-card:hover {
  border-color: #3d6b58;
}

.order-search-form {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.order-tabs-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.order-tab-btn {
  padding: 8px 16px;
  border-radius: 12px;
  border: 1px solid #e2dad0;
  background-color: #ffffff;
  color: #4a534e;
  font-size: 0.82rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.order-tab-btn.is-active {
  background-color: #3d6b58;
  border-color: #3d6b58;
  color: #ffffff;
}

.orders-card-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-row-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 22px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.order-row-badges {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.order-id-text {
  font-weight: 700;
  font-size: 0.92rem;
  color: #1e2421;
  margin: 0;
}

.order-status-badge {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
}

.st-pending { background-color: #fff7e6; color: #b87d14; }
.st-paid { background-color: #fdf2ee; color: #c86d51; }
.st-shipped { background-color: #eaf1ed; color: #3d6b58; }
.st-completed { background-color: #dcfce7; color: #166534; }
.st-cancelled { background-color: #f2ede4; color: #5e6863; }

.pay-mini-badge {
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 600;
}

.pay-mini-badge.is-verified { background-color: #eaf1ed; color: #2b4d3f; }
.pay-mini-badge.is-unpaid { background-color: #fff7e6; color: #b87d14; }

.order-row-meta {
  margin: 4px 0 0;
  font-size: 0.78rem;
  color: #5e6863;
}

.order-row-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.order-row-total {
  font-weight: 700;
  font-size: 1rem;
  color: #3d6b58;
}

.promo-create-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 20px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  align-items: end;
}

@media (max-width: 768px) {
  .promo-create-card {
    grid-template-columns: 1fr;
  }
}

.promos-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

@media (max-width: 640px) {
  .promos-grid {
    grid-template-columns: 1fr;
  }
}

.promo-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 22px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.promo-code {
  margin: 0;
  font-weight: 700;
  font-size: 1rem;
}

.promo-desc {
  margin: 2px 0 0;
  font-size: 0.78rem;
  color: #5e6863;
}

.reports-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .reports-grid {
    grid-template-columns: 1fr;
  }
}

.report-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 24px;
}

.report-card-title {
  margin: 0 0 16px;
  font-size: 1rem;
  font-weight: 700;
}

.bars-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.bar-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.86rem;
  margin-bottom: 4px;
}

.bar-track {
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background-color: #f2ede4;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
}

.bestseller-card {
  background-color: #2b4d3f;
  color: #ffffff;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
}

.bestseller-eyebrow {
  margin: 0;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #b9ccc2;
}

.bestseller-title {
  margin: 4px 0 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.bestseller-desc {
  margin: 8px 0 0;
  font-size: 0.88rem;
  color: #d7e2dc;
}

.btn-white-pill {
  align-self: flex-start;
  padding: 8px 16px;
  border-radius: 12px;
  border: none;
  background-color: #ffffff;
  color: #1e2421;
  font-size: 0.78rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
}

.settings-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 24px;
  max-width: 520px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field-box {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #5e6863;
}

.input-soft {
  padding: 9px 12px;
  border-radius: 12px;
  border: 1px solid #e2dad0;
  background-color: #faf8f5;
  color: #1e2421;
  font-size: 0.88rem;
  font-family: inherit;
}

.input-soft.uppercase {
  text-transform: uppercase;
}

.empty-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 20px;
  padding: 28px;
  text-align: center;
  color: #5e6863;
  font-size: 0.9rem;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-card {
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-card.modal-lg {
  max-width: 680px;
}

.modal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e6dfd3;
}

.modal-head h3 {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
}

.modal-close-btn {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  border: none;
  background-color: #faf8f5;
  font-size: 1.2rem;
  cursor: pointer;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.modal-section {
  background-color: #faf8f5;
  border: 1px solid #e6dfd3;
  border-radius: 16px;
  padding: 14px;
}

.modal-sec-title {
  margin: 0 0 10px;
  font-size: 0.88rem;
  font-weight: 700;
  color: #2b4d3f;
}

.form-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.form-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

@media (max-width: 640px) {
  .form-grid-2,
  .form-grid-4 {
    grid-template-columns: 1fr;
  }
}

.span-2 {
  grid-column: 1 / -1;
}

.packs-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.packs-table-wrap {
  overflow-x: auto;
}

.packs-table {
  width: 100%;
  border-collapse: collapse;
}

.packs-table th,
.packs-table td {
  padding: 6px 4px;
  text-align: left;
  font-size: 0.8rem;
}

.btn-remove-pack {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid #e2dad0;
  background-color: #ffffff;
  color: #c86d51;
  cursor: pointer;
}

.modal-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.modal-foot-btns {
  display: flex;
  gap: 8px;
}

.order-modal-items {
  background-color: #faf8f5;
  border: 1px solid #e6dfd3;
  border-radius: 16px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.88rem;
}

.om-item-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.om-addr {
  padding-top: 8px;
  border-top: 1px solid #e6dfd3;
  font-size: 0.78rem;
  color: #5e6863;
}

.muted {
  color: #5e6863;
  font-size: 0.8rem;
}

.om-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.btn-om {
  flex: 1;
  min-width: 120px;
  padding: 10px 12px;
  border-radius: 12px;
  border: none;
  font-size: 0.8rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
}

.btn-om.is-paid {
  background-color: #eaf1ed;
  color: #2b4d3f;
}

.btn-om.is-ship {
  background-color: #3d6b58;
  color: #ffffff;
}

.btn-om.is-cancel {
  background-color: #fdf2ee;
  color: #a8492e;
}

.btn-om:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.toast-pill {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 200;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  background-color: #1e2421;
  color: #ffffff;
  font-size: 0.86rem;
  font-weight: 500;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.2);
}
</style>
