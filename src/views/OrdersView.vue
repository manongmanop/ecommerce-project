<template>
  <div>
    <h1>ประวัติคำสั่งซื้อ</h1>

    <div v-if="userOrders.length === 0" class="card empty-orders">
      <p>คุณยังไม่มีคำสั่งซื้อ</p>
      <router-link to="/" class="btn btn-primary">ไปเลือกซื้อสินค้า</router-link>
    </div>

    <div v-else class="orders-list">
      <div v-for="order in userOrders" :key="order.id" class="card order-card">
        <div class="order-header">
          <div>
            <strong>เลขที่คำสั่งซื้อ: {{ order.id }}</strong>
            <div class="order-date">{{ formatDate(order.createdAt) }}</div>
          </div>
          <span class="status-badge" :class="statusClass(order.status)">{{ order.status }}</span>
        </div>

        <div class="shipping-info">
          จัดส่งถึง: {{ order.shippingName }} ({{ order.shippingPhone }}) — {{ order.shippingAddress }}
        </div>

        <ul class="order-items">
          <li v-for="item in order.items" :key="item.productId" class="order-item">
            <span>{{ item.name }} x {{ item.quantity }}</span>
            <span>{{ formatCurrency(item.price * item.quantity) }}</span>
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
.empty-orders {
  text-align: center;
  padding: 40px;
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
  margin-bottom: 10px;
}

.order-date {
  font-size: 0.85rem;
  color: #6b7280;
}

.status-badge {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  background: #e5e7eb;
  color: #1f2937;
}

.status-pending {
  background: #fef3c7;
  color: #92400e;
}

.status-shipped {
  background: #dbeafe;
  color: #1e40af;
}

.status-completed {
  background: #dcfce7;
  color: #166534;
}

.status-cancelled {
  background: #fee2e2;
  color: #991b1b;
}

.shipping-info {
  font-size: 0.9rem;
  color: #4b5563;
  margin-bottom: 12px;
}

.order-items {
  list-style: none;
  padding: 0;
  margin: 0 0 12px;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
}

.order-total {
  text-align: right;
  font-size: 1.05rem;
}
</style>
