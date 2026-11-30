<template>
  <div>
    <h1>ตะกร้าสินค้า</h1>

    <div v-if="cart.length === 0" class="card empty-cart">
      <p>ยังไม่มีสินค้าในตะกร้า</p>
      <router-link to="/" class="btn btn-primary">เลือกซื้อสินค้า</router-link>
    </div>

    <div v-else class="cart-layout">
      <div class="card cart-items">
        <div v-for="item in cart" :key="item.productId" class="cart-row">
          <img :src="item.image" :alt="item.name" class="thumb">
          <div class="item-info">
            <router-link :to="{ name: 'product-detail', params: { id: item.productId } }" class="item-name">
              {{ item.name }}
            </router-link>
            <div class="item-price">{{ formatCurrency(item.price) }}</div>
          </div>

          <div class="item-qty">
            <button class="btn btn-secondary btn-sm" @click="changeQty(item.productId, item.quantity - 1)">-</button>
            <span class="qty-val">{{ item.quantity }}</span>
            <button class="btn btn-secondary btn-sm" @click="changeQty(item.productId, item.quantity + 1)">+</button>
          </div>

          <div class="item-subtotal">{{ formatCurrency(item.price * item.quantity) }}</div>

          <button class="btn btn-danger btn-sm" @click="removeItem(item.productId)">ลบ</button>
        </div>
      </div>

      <div class="card checkout-box">
        <h2>สรุปคำสั่งซื้อ</h2>
        <div class="summary-line">
          <span>ยอดรวมสินค้า</span>
          <strong>{{ formatCurrency(cartTotal) }}</strong>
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
.empty-cart {
  text-align: center;
  padding: 40px;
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
  padding: 12px 0;
  border-bottom: 1px solid #e5e7eb;
  flex-wrap: wrap;
}

.cart-row:last-child {
  border-bottom: none;
}

.thumb {
  width: 72px;
  height: 52px;
  object-fit: cover;
  border-radius: 6px;
  background: #0f172a;
}

.item-info {
  flex: 1;
  min-width: 150px;
}

.item-name {
  font-weight: 700;
  color: #111827;
  text-decoration: none;
}

.item-price {
  color: #6b7280;
  font-size: 0.9rem;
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
  min-width: 90px;
  text-align: right;
}

.btn-sm {
  padding: 4px 10px;
  font-size: 0.85rem;
}

.summary-line {
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
  margin-bottom: 12px;
}

.divider {
  border: none;
  border-top: 1px solid #e5e7eb;
  margin: 16px 0;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.checkout-form h3 {
  margin: 0;
  font-size: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.9rem;
  font-weight: 600;
}

.input-control {
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
  font-family: inherit;
}

.full-width {
  width: 100%;
}

.error-text {
  color: #dc2626;
  margin: 0;
  font-size: 0.9rem;
}
</style>
