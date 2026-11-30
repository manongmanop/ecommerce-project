<template>
  <header class="toolbar">
    <div class="toolbar-inner">
      <router-link to="/" class="brand">
        <span class="brand-badge">HS</span>
        <span>HeroShop</span>
      </router-link>

      <nav class="nav-links">
        <router-link to="/" exact>ร้านค้า</router-link>
        <router-link to="/cart">
          ตะกร้า
          <span v-if="cartCount > 0" class="badge">{{ cartCount }}</span>
        </router-link>
        <router-link v-if="currentUser" to="/orders">คำสั่งซื้อ</router-link>
        <router-link v-if="isAdmin" to="/admin">จัดการระบบ</router-link>
        <router-link to="/about">เกี่ยวกับ</router-link>
      </nav>

      <div class="user-actions">
        <template v-if="currentUser">
          <span class="user-greeting">สวัสดี, {{ currentUser.name }}</span>
          <button class="btn btn-secondary btn-sm" @click="handleLogout">ออกจากระบบ</button>
        </template>
        <template v-else>
          <router-link to="/login" class="btn btn-secondary btn-sm">เข้าสู่ระบบ</router-link>
          <router-link to="/register" class="btn btn-primary btn-sm">สมัครสมาชิก</router-link>
        </template>
      </div>
    </div>
  </header>
</template>

<script>
import { store, getCartCount, logoutUser } from '../store/shopStore'

export default {
  name: 'ToolbarShop',
  computed: {
    cartCount() {
      return getCartCount()
    },
    currentUser() {
      return store.currentUser
    },
    isAdmin() {
      return store.currentUser && store.currentUser.role === 'admin'
    }
  },
  methods: {
    handleLogout() {
      logoutUser()
      if (this.$route.meta && this.$route.meta.requiresAuth) {
        this.$router.push('/')
      }
    }
  }
}
</script>

<style scoped>
.toolbar {
  background-color: #111827;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  position: sticky;
  top: 0;
  z-index: 20;
}

.toolbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #ffffff;
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 700;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  background: linear-gradient(135deg, #2563eb, #dc2626);
  font-size: 0.95rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.nav-links a {
  color: #d1d5db;
  text-decoration: none;
  font-weight: 500;
  padding: 6px 10px;
  border-radius: 6px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: #ffffff;
  background-color: #1f2937;
}

.badge {
  display: inline-block;
  margin-left: 4px;
  padding: 1px 7px;
  border-radius: 999px;
  background-color: #ef4444;
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-greeting {
  font-size: 0.9rem;
  color: #e5e7eb;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.85rem;
}
</style>
