<template>
  <div class="auth-wrap">
    <div class="card auth-card">
      <h1>สมัครสมาชิก</h1>

      <form @submit.prevent="handleRegister" class="auth-form">
        <label class="field">
          <span>ชื่อ-นามสกุล</span>
          <input v-model.trim="name" type="text" required class="input-control">
        </label>

        <label class="field">
          <span>อีเมล</span>
          <input v-model.trim="email" type="email" required class="input-control">
        </label>

        <label class="field">
          <span>ชื่อผู้ใช้</span>
          <input v-model.trim="username" type="text" required class="input-control">
        </label>

        <label class="field">
          <span>รหัสผ่าน</span>
          <input v-model="password" type="password" minlength="4" required class="input-control">
        </label>

        <label class="field">
          <span>ยืนยันรหัสผ่าน</span>
          <input v-model="confirmPassword" type="password" minlength="4" required class="input-control">
        </label>

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <button type="submit" class="btn btn-primary full-width">สมัครสมาชิก</button>
      </form>

      <p class="switch-link">
        มีบัญชีอยู่แล้ว?
        <router-link to="/login">เข้าสู่ระบบ</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { registerUser } from '../store/shopStore'

export default {
  name: 'RegisterView',
  data() {
    return {
      name: '',
      email: '',
      username: '',
      password: '',
      confirmPassword: '',
      errorMessage: ''
    }
  },
  methods: {
    async handleRegister() {
      this.errorMessage = ''
      if (this.password !== this.confirmPassword) {
        this.errorMessage = 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน'
        return
      }
      const res = await registerUser({
        name: this.name,
        email: this.email,
        username: this.username,
        password: this.password
      })
      if (!res.ok) {
        this.errorMessage = res.message
        return
      }
      this.$router.push('/')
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
  max-width: 440px;
}

.auth-card h1 {
  margin-top: 0;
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
