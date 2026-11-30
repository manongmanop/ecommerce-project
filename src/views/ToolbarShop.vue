<template>
  <header class="toolbar">
    <!-- แถบประกาศโปรโมชั่นด้านบน -->
    <div class="promo-bar">
      ส่งฟรีทั่วประเทศเมื่อช้อปครบ ฿890 | อาหารสัตว์เลี้ยงเกรดโฮลิสติกเพื่อสุขภาพลูกรัก
    </div>

    <div class="toolbar-inner">
      <!-- โลโก้ร้าน -->
      <router-link to="/" exact class="brand" @click.native="closeMobileMenu">
        <span class="brand-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12 13.5c-2.5 0-4.5 1.8-4.5 4 0 1.4 1.1 2.5 2.5 2.5.8 0 1.5-.3 2-.8.5.5 1.2.8 2 .8 1.4 0 2.5-1.1 2.5-2.5 0-2.2-2-4-4.5-4zm-5.5-2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm3.2-3.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm4.6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm3.2 3.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-title">Paws &amp; Table</span>
          <span class="brand-sub">Holistic Pet Nutrition</span>
        </span>
      </router-link>

      <!-- ปุ่มเปิดเมนูบนมือถือ -->
      <button
        type="button"
        class="mobile-toggle"
        :aria-expanded="isMobileMenuOpen ? 'true' : 'false'"
        aria-label="สลับเมนูนำทาง"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span v-if="!isMobileMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>

      <!-- เมนูนำทาง + จัดการผู้ใช้ -->
      <div class="toolbar-collapse" :class="{ 'is-open': isMobileMenuOpen }">
        <nav class="nav-links" aria-label="เมนูหลัก">
          <router-link to="/" exact @click.native="closeMobileMenu">ร้านค้า</router-link>
          <router-link v-if="currentUser" to="/orders" @click.native="closeMobileMenu">คำสั่งซื้อ</router-link>
          <router-link v-if="isAdmin" to="/admin" @click.native="closeMobileMenu">จัดการระบบ</router-link>
          <router-link to="/about" @click.native="closeMobileMenu">เกี่ยวกับ</router-link>
        </nav>

        <div class="user-actions">
          <template v-if="currentUser">
            <span class="user-greeting">สวัสดี, {{ displayName }}</span>
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              :disabled="isLoggingOut"
              @click="handleLogout"
            >
              {{ isLoggingOut ? 'กำลังออก...' : 'ออกจากระบบ' }}
            </button>
          </template>
          <template v-else>
            <router-link to="/login" class="btn btn-secondary btn-sm" @click.native="closeMobileMenu">
              เข้าสู่ระบบ
            </router-link>
            <router-link to="/register" class="btn btn-primary btn-sm" @click.native="closeMobileMenu">
              สมัครสมาชิก
            </router-link>
          </template>

          <button type="button" class="toolbar-cart-btn" @click="handleOpenCart" aria-label="เปิดตะกร้าสินค้า">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>ตะกร้า</span>
            <span class="badge">{{ cartCount }}</span>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { store, getCartCount, logoutUser, openCartDrawer } from '../store/shopStore'

export default {
  name: 'ToolbarShop',
  data() {
    return {
      isMobileMenuOpen: false,
      isLoggingOut: false
    }
  },
  computed: {
    cartCount() {
      const count = Number(getCartCount())
      return Number.isFinite(count) && count > 0 ? count : 0
    },
    currentUser() {
      return store && store.currentUser ? store.currentUser : null
    },
    displayName() {
      return (this.currentUser && this.currentUser.name) || 'สมาชิก'
    },
    isAdmin() {
      return Boolean(this.currentUser && this.currentUser.role === 'admin')
    }
  },
  methods: {
    closeMobileMenu() {
      this.isMobileMenuOpen = false
    },
    handleOpenCart() {
      this.closeMobileMenu()
      openCartDrawer()
    },
    async handleLogout() {
      if (this.isLoggingOut) return
      this.isLoggingOut = true
      try {
        await Promise.resolve(logoutUser())
        this.closeMobileMenu()
        if (this.$route && this.$route.meta && this.$route.meta.requiresAuth) {
          this.$router.push('/').catch(() => {})
        }
      } catch (err) {
        console.error('Logout failed:', err)
      } finally {
        this.isLoggingOut = false
      }
    }
  }
}
</script>

<style scoped>
.toolbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background-color: rgba(250, 248, 245, 0.94);
  backdrop-filter: blur(10px);
  color: #1e2421;
  border-bottom: 1px solid #e6dfd3;
}

.promo-bar {
  background-color: #2b4d3f;
  color: #faf8f5;
  text-align: center;
  font-size: 0.78rem;
  font-weight: 500;
  padding: 6px 12px;
}

.toolbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 10px 16px;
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
  color: #1e2421;
  text-decoration: none;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background-color: #3d6b58;
  color: #ffffff;
  box-shadow: 0 2px 6px rgba(61, 107, 88, 0.25);
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-title {
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.brand-sub {
  font-size: 0.7rem;
  color: #5e6863;
}

.mobile-toggle {
  display: none;
  background-color: #f2ede4;
  border: 1px solid #dfd5c5;
  color: #1e2421;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  font-size: 1.1rem;
  cursor: pointer;
}

.toolbar-collapse {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex: 1;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 auto;
  flex-wrap: wrap;
}

.nav-links a,
.nav-cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #4a534e;
  text-decoration: none;
  font-size: 0.92rem;
  font-weight: 500;
  font-family: inherit;
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.nav-links a:hover,
.nav-cart-btn:hover {
  color: #2b4d3f;
  background-color: #f2ede4;
}

.nav-links a.router-link-exact-active {
  color: #2b4d3f;
  background-color: #eaf1ed;
  font-weight: 600;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: #c25e43;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
}

.toolbar-cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  background-color: #3D6B58;
  color: #FFFFFF;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(61, 107, 88, 0.2);
  transition: background-color 0.15s ease;
}

.toolbar-cart-btn:hover {
  background-color: #2B4D3F;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.user-greeting {
  font-size: 0.88rem;
  color: #4a534e;
  font-weight: 500;
}

.btn-sm {
  padding: 6px 14px;
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .mobile-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .toolbar-collapse {
    display: none;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    padding-top: 12px;
    border-top: 1px solid #e6dfd3;
    gap: 12px;
  }

  .toolbar-collapse.is-open {
    display: flex;
  }

  .nav-links {
    flex-direction: column;
    align-items: stretch;
    margin: 0;
  }

  .toolbar-cart-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  background-color: #3D6B58;
  color: #FFFFFF;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(61, 107, 88, 0.2);
  transition: background-color 0.15s ease;
}

.toolbar-cart-btn:hover {
  background-color: #2B4D3F;
}

.user-actions {
    justify-content: flex-start;
  }
}
</style>