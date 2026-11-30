<template>
  <div class="cart-page">
    <div class="page-head">
      <h1>ตะกร้าสินค้า</h1>
      <p class="page-sub">ตรวจสอบรายการอาหารและของใช้สำหรับลูกรักก่อนยืนยันคำสั่งซื้อ</p>
    </div>

    <div v-if="cart.length === 0" class="card empty-cart">
      <p>ยังไม่มีสินค้าในตะกร้า</p>
      <router-link to="/" class="btn btn-primary">เลือกซื้อสินค้า</router-link>
    </div>

    <div v-else class="cart-layout">
      <div class="card cart-items">
        <div v-for="item in cart" :key="item.cartKey || item.productId" class="cart-row">
          <img :src="item.image" :alt="item.name" class="thumb" @error="onImageError">
          <div class="item-info">
            <router-link :to="{ name: 'product-detail', params: { id: item.productId } }" class="item-name">
              {{ item.name }}
            </router-link>
            <div class="item-tags" v-if="item.packLabel || item.isSub">
              <span v-if="item.packLabel" class="item-tag">{{ item.packLabel }}</span>
              <span v-if="item.isSub" class="item-tag item-tag--sub">รายเดือน -10%</span>
            </div>
            <div class="item-price">{{ formatCurrency(item.price) }}</div>
          </div>

          <div class="item-qty">
            <button class="btn btn-secondary btn-sm" @click="changeQty(item.cartKey || item.productId, item.quantity - 1)">-</button>
            <span class="qty-val">{{ item.quantity }}</span>
            <button class="btn btn-secondary btn-sm" @click="changeQty(item.cartKey || item.productId, item.quantity + 1)">+</button>
          </div>

          <div class="item-subtotal">{{ formatCurrency(item.price * item.quantity) }}</div>

          <button class="btn btn-danger btn-sm" @click="removeItem(item.cartKey || item.productId)">ลบ</button>
        </div>
      </div>

      <div class="card checkout-box">
        <h2>สรุปคำสั่งซื้อ</h2>
        <div class="summary-line">
          <span>ยอดรวมสินค้า</span>
          <strong class="summary-total">{{ formatCurrency(cartTotal) }}</strong>
        </div>

        <hr class="divider">

        <div v-if="!currentUser" class="login-prompt">
          <p>กรุณาเข้าสู่ระบบเพื่อดำเนินการสั่งซื้อ</p>
          <router-link :to="{ name: 'login', query: { redirect: '/cart' } }" class="btn btn-primary full-width">
            เข้าสู่ระบบ
          </router-link>
        </div>

        <form v-else @submit.prevent="handleCheckout" class="checkout-form">
          <h3>ข้อมูลการจัดส่ง</h3>
          <label class="field">
            <span>ชื่อผู้รับ</span>
            <input v-model.trim="shippingName" type="text" required class="input-control">
          </label>
          <label class="field">
            <span>เบอร์โทรศัพท์</span>
            <input v-model.trim="shippingPhone" type="tel" required class="input-control">
          </label>
          <label class="field">
            <span>ที่อยู่จัดส่ง</span>
            <textarea v-model.trim="shippingAddress" rows="3" required class="input-control"></textarea>
          </label>

          <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

          <button type="submit" class="btn btn-success full-width">ยืนยันการสั่งซื้อ</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import {
  store,
  getCartTotal,
  updateCartQuantity,
  removeFromCart,
  placeOrder,
  formatCurrency
} from '../store/shopStore'

export default {
  name: 'CartView',
  data() {
    return {
      shippingName: store.currentUser ? store.currentUser.name : '',
      shippingPhone: '',
      shippingAddress: '',
      errorMessage: ''
    }
  },
  computed: {
    cart() {
      return store.cart
    },
    cartTotal() {
      return getCartTotal()
    },
    currentUser() {
      return store.currentUser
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
    changeQty(productId, qty) {
      updateCartQuantity(productId, qty)
    },
    removeItem(productId) {
      removeFromCart(productId)
    },
    async handleCheckout() {
      this.errorMessage = ''
      const res = await placeOrder({
        shippingName: this.shippingName,
        shippingPhone: this.shippingPhone,
        shippingAddress: this.shippingAddress
      })
      if (!res.ok) {
        this.errorMessage = res.message
        return
      }
      this.$router.push('/orders')
    }
  }
}
</script>

<style scoped>
.page-head {
  margin-bottom: 20px;
}

.page-head h1 {
  margin: 0 0 6px;
  color: #1E2421;
}

.page-sub {
  margin: 0;
  color: #5E6863;
  font-size: 0.95rem;
}

.empty-cart {
  text-align: center;
  padding: 48px 24px;
  color: #5E6863;
}

.cart-layout {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 20px;
  align-items: start;
}

@media (max-width: 860px) {
  .cart-layout {
    grid-template-columns: 1fr;
  }
}

.cart-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-bottom: 1px solid #E6DFD3;
  flex-wrap: wrap;
}

.cart-row:last-child {
  border-bottom: none;
}

.thumb {
  width: 76px;
  height: 56px;
  object-fit: cover;
  border-radius: 10px;
  background: #F2EDE4;
  border: 1px solid #E6DFD3;
}

.item-info {
  flex: 1;
  min-width: 150px;
}

.item-name {
  font-weight: 700;
  color: #1E2421;
  text-decoration: none;
}

.item-name:hover {
  color: #3D6B58;
}

.item-price {
  color: #5E6863;
  font-size: 0.9rem;
  margin-top: 2px;
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
}

.item-tag {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: #EAF1ED;
  color: #2B4D3F;
}

.item-tag--sub {
  background: #FDF2EE;
  color: #C86D51;
}

.item-qty {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qty-val {
  min-width: 24px;
  text-align: center;
  font-weight: 600;
}

.item-subtotal {
  font-weight: 700;
  color: #2B4D3F;
  min-width: 90px;
  text-align: right;
}

.btn-sm {
  padding: 5px 11px;
  font-size: 0.85rem;
}

.checkout-box h2 {
  margin: 0 0 14px;
  color: #1E2421;
  font-size: 1.25rem;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 1.05rem;
  margin-bottom: 12px;
}

.summary-total {
  color: #3D6B58;
  font-size: 1.2rem;
}

.divider {
  border: none;
  border-top: 1px solid #E6DFD3;
  margin: 16px 0;
}

.login-prompt p {
  color: #5E6863;
  margin: 0 0 12px;
  font-size: 0.94rem;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkout-form h3 {
  margin: 0;
  font-size: 1rem;
  color: #2B4D3F;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #1E2421;
}

.input-control {
  padding: 10px 12px;
  border: 1px solid #E2DAD0;
  background-color: #FAF8F5;
  border-radius: 12px;
  font-size: 0.95rem;
  color: #1E2421;
  font-family: inherit;
}

.input-control:focus {
  outline: none;
  border-color: #3D6B58;
  background-color: #FFFFFF;
}

.full-width {
  width: 100%;
}

.error-text {
  padding: 10px 12px;
  border-radius: 12px;
  background-color: #FDF2EE;
  border: 1px solid #F3C5B6;
  color: #A8492E;
  margin: 0;
  font-size: 0.9rem;
}
</style>
