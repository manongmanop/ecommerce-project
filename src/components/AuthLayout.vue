<template>
  <div class="auth-shell">
    <main class="auth-split-card">
      <!-- Left Visual Panel -->
      <section class="auth-visual-panel">
        <div class="visual-bg-orb visual-bg-orb--top" aria-hidden="true"></div>
        <div class="visual-bg-orb visual-bg-orb--bottom" aria-hidden="true"></div>

        <div class="visual-content">
          <div class="visual-brand">
            <div class="visual-brand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="4" r="2" />
                <circle cx="18" cy="8" r="2" />
                <circle cx="20" cy="16" r="2" />
                <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
              </svg>
            </div>
            <div>
              <span class="visual-brand-title">Paws &amp; Table</span>
              <span class="visual-brand-sub">Holistic Pet Nutrition</span>
            </div>
          </div>

          <div class="visual-copy">
            <span class="visual-badge">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
              </svg>
              สมาชิก Paws Club
            </span>
            <h1 class="visual-heading">
              ดูแลมื้อโปรดของลูกรัก<br />ได้ง่ายขึ้นในที่เดียว
            </h1>
            <p class="visual-desc">
              เข้าสู่ระบบเพื่อจัดการรอบจัดส่งอาหารรายเดือน ตรวจสอบประวัติการสั่งซื้อ และรับส่วนลดพิเศษ 10% สำหรับสมาชิก
            </p>
          </div>
        </div>

        <div class="visual-hero-card">
          <img src="/img/paws-club-hero.svg" alt="Paws & Table Holistic Pet Nutrition" class="visual-hero-img" />
        </div>
      </section>

      <!-- Right Form Panel -->
      <section class="auth-form-panel">
        <div class="auth-mode-tabs" role="tablist" aria-label="สลับหน้าเข้าสู่ระบบและสมัครสมาชิก">
          <router-link to="/login" class="mode-tab" active-class="is-active">
            เข้าสู่ระบบ
          </router-link>
          <router-link to="/register" class="mode-tab" active-class="is-active">
            สมัครสมาชิก
          </router-link>
        </div>

        <slot />
      </section>
    </main>
  </div>
</template>

<script>
export default {
  name: 'AuthLayout'
}
</script>

<style scoped>
.auth-shell {
  min-height: calc(100vh - 140px);
  background-color: #FAF8F5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  font-family: 'Noto Sans Thai', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  color: #1E2421;
}

.auth-split-card {
  width: 100%;
  max-width: 1024px;
  background-color: #FFFFFF;
  border-radius: 24px;
  border: 1px solid #E6DFD3;
  box-shadow: 0 20px 40px rgba(30, 36, 33, 0.08);
  overflow: hidden;
  display: grid;
  grid-template-columns: 5fr 7fr;
}

.auth-visual-panel {
  background-color: #2B4D3F;
  color: #FAF8F5;
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.visual-bg-orb {
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
}

.visual-bg-orb--top {
  width: 220px;
  height: 220px;
  top: -70px;
  right: -70px;
  background: radial-gradient(circle, rgba(246, 200, 182, 0.18), transparent 70%);
}

.visual-bg-orb--bottom {
  width: 260px;
  height: 260px;
  bottom: -90px;
  left: -90px;
  background: radial-gradient(circle, rgba(61, 107, 88, 0.55), transparent 70%);
}

.visual-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.visual-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.visual-brand-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
}

.visual-brand-title {
  display: block;
  font-weight: 700;
  font-size: 18px;
  line-height: 1.1;
  letter-spacing: -0.01em;
}

.visual-brand-sub {
  display: block;
  font-size: 12px;
  color: #D7E2DC;
}

.visual-copy {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.visual-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  align-self: flex-start;
  padding: 5px 12px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.1);
  color: #F6C8B6;
  font-size: 12px;
  font-weight: 600;
}

.visual-heading {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.35;
}

.visual-desc {
  margin: 0;
  font-size: 14px;
  color: #D7E2DC;
  line-height: 1.65;
}

.visual-hero-card {
  position: relative;
  z-index: 1;
  margin-top: 24px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
}

.visual-hero-img {
  width: 100%;
  display: block;
  object-fit: cover;
}

.auth-form-panel {
  padding: 36px 34px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.auth-mode-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 4px;
  border-radius: 14px;
  background-color: #F2EDE4;
  margin-bottom: 24px;
}

.mode-tab {
  text-align: center;
  padding: 9px 12px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #5E6863;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.mode-tab.is-active {
  background-color: #FFFFFF;
  color: #2B4D3F;
  box-shadow: 0 2px 8px rgba(30, 36, 33, 0.08);
}

@media (max-width: 900px) {
  .auth-split-card {
    grid-template-columns: 1fr;
  }

  .auth-visual-panel {
    padding: 24px;
  }

  .visual-heading {
    font-size: 24px;
  }

  .auth-form-panel {
    padding: 28px 22px;
  }
}
</style>
