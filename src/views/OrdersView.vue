<template>
  <div class="orders-page">
    <div class="page-head">
      <h1>ประวัติคำสั่งซื้อ</h1>
      <p class="page-sub">ติดตามสถานะการจัดส่งและรายการสั่งซื้อย้อนหลังของคุณ</p>
    </div>

    <div v-if="userOrders.length === 0" class="card empty-orders">
      <p>คุณยังไม่มีคำสั่งซื้อ</p>
      <router-link to="/" class="btn btn-primary">ไปเลือกซื้อสินค้า</router-link>
    </div>

    <div v-else class="orders-list">
      <div v-for="order in userOrders" :key="order.id" class="card order-card">
        <div class="order-header">
          <div>
            <strong class="order-id">เลขที่คำสั่งซื้อ: #{{ order.id.slice(-8) }}</strong>
            <div class="order-date">{{ formatDate(order.createdAt) }}</div>
          </div>
          <span class="status-badge" :class="statusClass(order.status)">{{ order.status }}</span>
        </div>

        <div class="shipping-info">
          จัดส่งถึง: {{ order.shippingName }} ({{ order.shippingPhone }}) — {{ order.shippingAddress }}
        </div>

        <ul class="order-items">
          <li v-for="item in order.items" :key="item.productId" class="order-item">
            <span>{{ item.name }} &times; {{ item.quantity }}</span>
            <span class="item-price">{{ formatCurrency(item.price * item.quantity) }}</span>
          </li>
        </ul>

        <div class="order-total">
          ยอดรวมสุทธิ: <strong>{{ formatCurrency(order.total) }}</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { store, fetchOrders, formatCurrency } from '../store/shopStore'

export default {
  name: 'OrdersView',
  created() {
    fetchOrders()
  },
  computed: {
    userOrders() {
      if (!store.currentUser) return []
      return store.orders.filter(o => o.userId === store.currentUser.id)
    }
  },
  methods: {
    formatCurrency,
    formatDate(iso) {
      return new Date(iso).toLocaleString('th-TH')
    },
    statusClass(status) {
      return 'status-' + String(status || 'pending').toLowerCase()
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

.empty-orders {
  text-align: center;
  padding: 48px 24px;
  color: #5E6863;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.order-id {
  color: #1E2421;
}

.order-date {
  font-size: 0.85rem;
  color: #5E6863;
  margin-top: 2px;
}

.status-badge {
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: capitalize;
  background: #F2EDE4;
  color: #1E2421;
}

.status-pending {
  background: #FEF3C7;
  color: #92400E;
}

.status-shipped {
  background: #E0F2FE;
  color: #075985;
}

.status-completed {
  background: #EAF1ED;
  color: #2B4D3F;
}

.status-cancelled {
  background: #FDF2EE;
  color: #A8492E;
}

.shipping-info {
  font-size: 0.9rem;
  color: #5E6863;
  margin-bottom: 12px;
}

.order-items {
  list-style: none;
  padding: 8px 14px;
  margin: 0 0 12px;
  border-radius: 12px;
  background-color: #FAF8F5;
  border: 1px solid #E6DFD3;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
}

.item-price {
  font-weight: 600;
  color: #2B4D3F;
}

.order-total {
  text-align: right;
  font-size: 1.05rem;
  color: #1E2421;
}

.order-total strong {
  color: #3D6B58;
}
</style>
