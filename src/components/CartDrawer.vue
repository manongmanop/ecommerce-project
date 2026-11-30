<template>
  <transition name="drawer-fade">
    <div
      v-if="isOpen"
      class="cart-drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      @click.self="closeDrawer"
    >
      <aside class="cart-drawer-panel">
        <!-- Header -->
        <div class="drawer-header">
          <div class="drawer-title-wrap">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <h2 id="cart-drawer-title">ตะกร้าสินค้าของคุณ</h2>
          </div>
          <button type="button" class="drawer-close" aria-label="ปิดตะกร้าสินค้า" @click="closeDrawer">
            &times;
          </button>
        </div>

        <!-- Free Shipping Progress -->
        <div class="shipping-bar-wrap">
          <p class="shipping-text">
            <template v-if="remainingForFreeShipping > 0">
              ช้อปเพิ่มอีก <strong>฿{{ remainingForFreeShipping.toLocaleString('th-TH') }}</strong> เพื่อรับสิทธิ์ส่งฟรี
            </template>
            <template v-else>
              ยินดีด้วย! คุณได้รับสิทธิ์ <strong>ส่งฟรีทั่วประเทศ</strong> แล้ว
            </template>
          </p>
          <div class="progress-track">
            <div class="progress-fill" :style="{ width: freeShippingPercent + '%' }"></div>
          </div>
        </div>

        <!-- Body -->
        <div class="drawer-body">
          <div v-if="cart.length === 0" class="drawer-empty">
            <div class="empty-icon-box" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </div>
            <h3>ตะกร้าสินค้ายังว่างอยู่</h3>
            <p>เลือกสูตรอาหารที่เหมาะกับลูกรักได้เลยครับ</p>
          </div>

          <div v-else class="drawer-items">
            <div v-for="item in cart" :key="item.cartKey || item.productId" class="drawer-item-card">
              <img :src="item.image" :alt="item.name" class="drawer-thumb" @error="onImageError">
              <div class="drawer-item-info">
                <div class="drawer-item-name">{{ item.name }}</div>
                <div v-if="item.packLabel || item.isSub" class="drawer-item-tags">
                  <span v-if="item.packLabel" class="tag">{{ item.packLabel }}</span>
                  <span v-if="item.isSub" class="tag tag--sub">รายเดือน -10%</span>
                </div>
                <div class="drawer-item-bottom">
                  <div class="qty-stepper">
                    <button type="button" @click="changeQty(item.cartKey || item.productId, item.quantity - 1)">-</button>
                    <span>{{ item.quantity }}</span>
                    <button type="button" @click="changeQty(item.cartKey || item.productId, item.quantity + 1)">+</button>
                  </div>
                  <strong class="drawer-item-price">฿{{ (item.price * item.quantity).toLocaleString('th-TH') }}</strong>
                </div>
              </div>
              <button
                type="button"
                class="drawer-remove"
                aria-label="ลบสินค้า"
                @click="removeItem(item.cartKey || item.productId)"
              >
                &times;
              </button>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="drawer-footer">
          <form class="promo-row" @submit.prevent="applyPromo">
            <input
              v-model.trim="promoInput"
              type="text"
              placeholder="PAWS10"
              class="promo-input"
              aria-label="โค้ดส่วนลด"
            >
            <button type="submit" class="promo-btn">ใช้โค้ด</button>
          </form>
          <p v-if="promoMessage" class="promo-msg" :class="{ 'is-error': promoError }">
            {{ promoMessage }}
          </p>

          <div class="summary-rows">
            <div class="summary-row">
              <span>ยอดรวมสินค้า</span>
              <span>฿{{ subtotal.toLocaleString('th-TH') }}</span>
            </div>
            <div v-if="promoDiscount > 0" class="summary-row summary-discount">
              <span>ส่วนลด (PAWS10)</span>
              <span>-฿{{ promoDiscount.toLocaleString('th-TH') }}</span>
            </div>
            <div class="summary-row">
              <span>ค่าจัดส่ง</span>
              <span>฿{{ shippingFee.toLocaleString('th-TH') }}</span>
            </div>
            <div class="summary-row summary-net">
              <strong>ยอดสุทธิ</strong>
              <strong>฿{{ netTotal.toLocaleString('th-TH') }}</strong>
            </div>
          </div>

          <button
            type="button"
            class="checkout-cta"
            :disabled="cart.length === 0"
            @click="goToCheckout"
          >
            ดำเนินการสั่งซื้อ
          </button>
        </div>
      </aside>
    </div>
  </transition>
</template>

<script>
import {
  store,
  closeCartDrawer,
  getCartTotal,
  updateCartQuantity,
  removeFromCart
} from '../store/shopStore'

const FREE_SHIPPING_THRESHOLD = 890
const SHIPPING_FEE = 50

export default {
  name: 'CartDrawer',
  data() {
    return {
      promoInput: '',
      appliedPromo: '',
      promoMessage: '',
      promoError: false
    }
  },
  computed: {
    isOpen() {
      return store.isCartDrawerOpen
    },
    cart() {
      return store.cart
    },
    subtotal() {
      return getCartTotal()
    },
    remainingForFreeShipping() {
      return Math.max(0, FREE_SHIPPING_THRESHOLD - this.subtotal)
    },
    freeShippingPercent() {
      return Math.min(100, Math.round((this.subtotal / FREE_SHIPPING_THRESHOLD) * 100))
    },
    promoDiscount() {
      if (this.appliedPromo === 'PAWS10' && this.subtotal > 0) {
        return Math.round(this.subtotal * 0.1)
      }
      return 0
    },
    shippingFee() {
      if (this.cart.length === 0 || this.subtotal >= FREE_SHIPPING_THRESHOLD) {
        return 0
      }
      return SHIPPING_FEE
    },
    netTotal() {
      return Math.max(0, this.subtotal - this.promoDiscount + this.shippingFee)
    }
  },
  methods: {
    closeDrawer() {
      closeCartDrawer()
    },
    onImageError(e) {
      if (!e.target.dataset.fallback) {
        e.target.dataset.fallback = '1'
        e.target.src = '/img/arc-reactor.svg'
      }
    },
    changeQty(key, qty) {
      updateCartQuantity(key, qty)
    },
    removeItem(key) {
      removeFromCart(key)
    },
    applyPromo() {
      const code = this.promoInput.toUpperCase()
      if (!code) {
        this.appliedPromo = ''
        this.promoMessage = ''
        this.promoError = false
        return
      }
      if (code === 'PAWS10') {
        this.appliedPromo = 'PAWS10'
        this.promoMessage = 'ใช้โค้ด PAWS10 สำเร็จ! ลดเพิ่ม 10%'
        this.promoError = false
      } else {
        this.promoMessage = 'ไม่พบโค้ดส่วนลดนี้ (ลองใช้ PAWS10)'
        this.promoError = true
      }
    },
    goToCheckout() {
      if (this.cart.length === 0) return
      closeCartDrawer()
      if (this.$route.path !== '/cart') {
        this.$router.push('/cart').catch(() => {})
      }
    }
  }
}
</script>

<style scoped>
.cart-drawer-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(30, 36, 33, 0.45);
  z-index: 70;
  display: flex;
  justify-content: flex-end;
}

.cart-drawer-panel {
  width: 100%;
  max-width: 420px;
  height: 100%;
  background-color: #FAF8F5;
  display: flex;
  flex-direction: column;
  box-shadow: -12px 0 36px rgba(30, 36, 33, 0.18);
  font-family: 'Noto Sans Thai', 'Inter', sans-serif;
}

.drawer-header {
  background-color: #FFFFFF;
  padding: 18px 20px;
  border-bottom: 1px solid #E6DFD3;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.drawer-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #1E2421;
}

.drawer-title-wrap h2 {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.drawer-close {
  border: none;
  background: transparent;
  color: #5E6863;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  padding: 4px 6px;
  border-radius: 8px;
}

.drawer-close:hover {
  background-color: #F2EDE4;
  color: #1E2421;
}

.shipping-bar-wrap {
  background-color: #F4F7F5;
  padding: 12px 20px;
  border-bottom: 1px solid #E6DFD3;
}

.shipping-text {
  margin: 0 0 8px;
  font-size: 0.82rem;
  color: #4A534E;
}

.shipping-text strong {
  color: #2B4D3F;
}

.progress-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background-color: #FFFFFF;
  border: 1px solid #E2DAD0;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #3D6B58;
  transition: width 0.25s ease;
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
}

.drawer-empty {
  margin: auto;
  text-align: center;
  padding: 24px 12px;
}

.empty-icon-box {
  width: 56px;
  height: 56px;
  margin: 0 auto 14px;
  border-radius: 16px;
  background-color: #F2EDE4;
  color: #5E6863;
  display: flex;
  align-items: center;
  justify-content: center;
}

.drawer-empty h3 {
  margin: 0 0 6px;
  font-size: 1rem;
  color: #1E2421;
}

.drawer-empty p {
  margin: 0;
  font-size: 0.85rem;
  color: #5E6863;
}

.drawer-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.drawer-item-card {
  background-color: #FFFFFF;
  border: 1px solid #E6DFD3;
  border-radius: 14px;
  padding: 12px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  position: relative;
}

.drawer-thumb {
  width: 64px;
  height: 64px;
  border-radius: 10px;
  object-fit: cover;
  background-color: #F2EDE4;
  flex-shrink: 0;
}

.drawer-item-info {
  flex: 1;
  min-width: 0;
}

.drawer-item-name {
  font-weight: 700;
  font-size: 0.9rem;
  color: #1E2421;
  padding-right: 18px;
}

.drawer-item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}

.tag {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 999px;
  background-color: #EAF1ED;
  color: #2B4D3F;
}

.tag--sub {
  background-color: #FDF2EE;
  color: #C86D51;
}

.drawer-item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
}

.qty-stepper {
  display: inline-flex;
  align-items: center;
  border: 1px solid #E2DAD0;
  border-radius: 8px;
  background-color: #FAF8F5;
}

.qty-stepper button {
  border: none;
  background: transparent;
  width: 26px;
  height: 26px;
  cursor: pointer;
  font-weight: 700;
  color: #1E2421;
}

.qty-stepper span {
  min-width: 24px;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 600;
}

.drawer-item-price {
  color: #1E2421;
  font-size: 0.95rem;
}

.drawer-remove {
  position: absolute;
  top: 8px;
  right: 8px;
  border: none;
  background: transparent;
  color: #8A938E;
  font-size: 1.1rem;
  cursor: pointer;
}

.drawer-remove:hover {
  color: #C86D51;
}

.drawer-footer {
  background-color: #FFFFFF;
  border-top: 1px solid #E6DFD3;
  padding: 16px 20px 20px;
}

.promo-row {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.promo-input {
  flex: 1;
  padding: 9px 12px;
  border: 1px solid #E2DAD0;
  border-radius: 10px;
  background-color: #FAF8F5;
  font-size: 0.88rem;
  color: #1E2421;
  font-family: inherit;
  outline: none;
}

.promo-input:focus {
  border-color: #3D6B58;
  background-color: #FFFFFF;
}

.promo-btn {
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid #E2DAD0;
  background-color: #F2EDE4;
  color: #1E2421;
  font-size: 0.85rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.promo-btn:hover {
  background-color: #E7DFD1;
}

.promo-msg {
  margin: 0 0 10px;
  font-size: 0.78rem;
  color: #2B4D3F;
  font-weight: 600;
}

.promo-msg.is-error {
  color: #C86D51;
}

.summary-rows {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  color: #5E6863;
}

.summary-discount {
  color: #C86D51;
  font-weight: 600;
}

.summary-net {
  padding-top: 8px;
  border-top: 1px solid #E6DFD3;
  font-size: 1.05rem;
  color: #1E2421;
}

.checkout-cta {
  width: 100%;
  padding: 13px 16px;
  border: none;
  border-radius: 14px;
  background-color: #3D6B58;
  color: #FFFFFF;
  font-size: 0.95rem;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}

.checkout-cta:hover:not(:disabled) {
  background-color: #2B4D3F;
}

.checkout-cta:disabled {
  background-color: #9FB5AC;
  cursor: not-allowed;
}

.drawer-fade-enter-active,
.drawer-fade-leave-active {
  transition: opacity 0.2s ease;
}

.drawer-fade-enter,
.drawer-fade-leave-to {
  opacity: 0;
}
</style>
