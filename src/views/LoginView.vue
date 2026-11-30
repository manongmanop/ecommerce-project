<template>
  <div class="auth-wrap">
    <div class="card auth-card">
      <h1>เข้าสู่ระบบ</h1>
      <p class="hint">บัญชีแอดมินในฐานข้อมูล: <code>Admin01 / pass1234</code></p>

      <form @submit.prevent="handleLogin" class="auth-form">
        <label class="field">
          <span>ชื่อผู้ใช้</span>
          <input v-model.trim="username" type="text" required class="input-control">
        </label>

        <label class="field">
          <span>รหัสผ่าน</span>
          <input v-model="password" type="password" required class="input-control">
        </label>

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <button type="submit" class="btn btn-primary full-width">เข้าสู่ระบบ</button>
      </form>

      <p class="switch-link">
        ยังไม่มีบัญชี?
        <router-link to="/register">สมัครสมาชิก</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { loginUser } from '../store/shopStore'

export default {
  name: 'LoginView',
  data() {
    return {
      username: '',
      password: '',
      errorMessage: ''
    }
  },
  methods: {
    async handleLogin() {
      this.errorMessage = ''
      const res = await loginUser(this.username, this.password)
      if (!res.ok) {
        this.errorMessage = res.message
        return
      }
      const redirect = this.$route.query.redirect || '/'
      this.$router.push(redirect)
    }
  }
}
</script>

<style scoped>
.auth-wrap {
  display: flex;
  justify-content: center;
  padding: 32px 0;
}

.auth-card {
  width: 100%;
  max-width: 420px;
}

.auth-card h1 {
  margin-top: 0;
}

.hint {
  font-size: 0.85rem;
  color: #4b5563;
  background: #f3f4f6;
  padding: 8px 12px;
  border-radius: 6px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-weight: 600;
  font-size: 0.9rem;
}

.input-control {
  padding: 9px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
}

.full-width {
  width: 100%;
}

.error-text {
  color: #dc2626;
  margin: 0;
  font-size: 0.9rem;
}

.switch-link {
  margin-top: 16px;
  text-align: center;
  font-size: 0.9rem;
}
</style>
