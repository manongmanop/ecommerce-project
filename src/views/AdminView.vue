<template>
  <div class="admin-page">
    <div class="admin-header">
      <h1>ระบบจัดการร้านค้า (Admin)</h1>
      <div class="tab-buttons">
        <button
          class="btn"
          :class="activeTab === 'products' ? 'btn-primary' : 'btn-secondary'"
          @click="activeTab = 'products'"
        >
          จัดการสินค้า ({{ products.length }})
        </button>
        <button
          class="btn"
          :class="activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'"
          @click="activeTab = 'orders'"
        >
          จัดการคำสั่งซื้อ ({{ orders.length }})
        </button>
      </div>
    </div>

    <div v-if="activeTab === 'products'" class="products-section">
      <div class="card form-card">
        <h2>{{ form.id ? 'แก้ไขสินค้า' : 'เพิ่มสินค้าใหม่' }}</h2>
        <form @submit.prevent="handleSaveProduct" class="product-form">
          <label class="field">
            <span>ชื่อสินค้า</span>
            <input v-model.trim="form.name" type="text" required class="input-control">
          </label>
          <label class="field">
            <span>หมวดหมู่</span>
            <input v-model.trim="form.category" type="text" required class="input-control">
          </label>
          <label class="field">
            <span>ราคา (บาท)</span>
            <input v-model.number="form.price" type="number" min="0" required class="input-control">
          </label>
          <label class="field">
            <span>จำนวนสต็อก</span>
            <input v-model.number="form.stock" type="number" min="0" required class="input-control">
          </label>
          <label class="field full-span">
            <span>URL รูปภาพ</span>
            <input v-model.trim="form.image" type="text" required class="input-control" placeholder="/img/batmobile.svg">
          </label>
          <label class="field full-span">
            <span>รายละเอียดสินค้า</span>
            <textarea v-model.trim="form.description" rows="2" required class="input-control"></textarea>
          </label>

          <div class="form-actions full-span">
            <button type="submit" class="btn btn-success">
              {{ form.id ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า' }}
            </button>
            <button v-if="form.id" type="button" class="btn btn-secondary" @click="resetForm">
              ยกเลิก
            </button>
          </div>
        </form>
      </div>

      <div class="card table-card">
        <h2>รายการสินค้าทั้งหมด</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>สินค้า</th>
                <th>หมวดหมู่</th>
                <th>ราคา</th>
                <th>สต็อก</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in products" :key="product.id">
                <td>#{{ product.id }}</td>
                <td>{{ product.name }}</td>
                <td>{{ product.category }}</td>
                <td>{{ formatCurrency(product.price) }}</td>
                <td>{{ product.stock }}</td>
                <td class="actions-cell">
                  <button class="btn btn-secondary btn-sm" @click="editProduct(product)">แก้ไข</button>
                  <button class="btn btn-danger btn-sm" @click="removeProduct(product.id)">ลบ</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div v-else class="card table-card">
      <h2>คำสั่งซื้อทั้งหมด</h2>
      <p v-if="orders.length === 0" class="empty-text">ยังไม่มีคำสั่งซื้อในระบบ</p>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>รหัส</th>
              <th>ผู้สั่งซื้อ</th>
              <th>ผู้รับ / ที่อยู่</th>
              <th>ยอดรวม</th>
              <th>สถานะ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td>{{ order.id }}</td>
              <td>{{ order.username }}</td>
              <td>
                <div><strong>{{ order.shippingName }}</strong> ({{ order.shippingPhone }})</div>
                <div class="muted">{{ order.shippingAddress }}</div>
              </td>
              <td>{{ formatCurrency(order.total) }}</td>
              <td>
                <select
                  :value="order.status"
                  class="input-control"
                  @change="changeOrderStatus(order.id, $event.target.value)"
                >
                  <option value="pending">pending</option>
                  <option value="shipped">shipped</option>
                  <option value="completed">completed</option>
                  <option value="cancelled">cancelled</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import {
  store,
  fetchOrders,
  saveProduct,
  deleteProduct,
  updateOrderStatus,
  formatCurrency
} from '../store/shopStore'

const emptyForm = () => ({
  id: null,
  name: '',
  category: '',
  price: 0,
  stock: 0,
  image: '/img/batmobile.svg',
  description: ''
})

export default {
  name: 'AdminView',
  data() {
    return {
      activeTab: 'products',
      form: emptyForm()
    }
  },
  created() {
    fetchOrders()
  },
  computed: {
    products() {
      return store.products
    },
    orders() {
      return store.orders
    }
  },
  methods: {
    formatCurrency,
    async handleSaveProduct() {
      await saveProduct({ ...this.form })
      this.resetForm()
    },
    editProduct(product) {
      this.form = { ...product }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    async removeProduct(id) {
      await deleteProduct(id)
      if (this.form.id === id) {
        this.resetForm()
      }
    },
    resetForm() {
      this.form = emptyForm()
    },
    async changeOrderStatus(orderId, status) {
      await updateOrderStatus(orderId, status)
    }
  }
}
</script>

<style scoped>
.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.admin-header h1 {
  margin: 0;
}

.tab-buttons {
  display: flex;
  gap: 10px;
}

.products-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.product-form {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (max-width: 640px) {
  .product-form {
    grid-template-columns: 1fr;
  }
}

.full-span {
  grid-column: 1 / -1;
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

.form-actions {
  display: flex;
  gap: 10px;
}

.table-wrap {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 10px 12px;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
  vertical-align: middle;
}

.data-table th {
  background: #f9fafb;
  font-weight: 700;
}

.actions-cell {
  display: flex;
  gap: 6px;
}

.btn-sm {
  padding: 5px 10px;
  font-size: 0.85rem;
}

.muted {
  color: #6b7280;
  font-size: 0.85rem;
}

.empty-text {
  color: #6b7280;
}
</style>
