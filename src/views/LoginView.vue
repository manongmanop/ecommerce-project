<template>
  <AuthLayout>
    <div class="auth-form-header">
      <h2 class="auth-title">เข้าสู่ระบบ Paws &amp; Table</h2>
      <p class="auth-subtitle">ยินดีต้อนรับกลับมา จัดการออเดอร์อาหารลูกรักได้เลย</p>
    </div>

    <div v-if="errorMessage" role="alert" class="auth-alert">
      {{ errorMessage }}
    </div>

    <form @submit.prevent="handleLogin" class="auth-form" novalidate>
      <div class="auth-field">
        <label for="login-email" class="auth-label">อีเมล หรือ ชื่อผู้ใช้</label>
        <input
          id="login-email"
          v-model.trim="form.email"
          type="email"
          autocomplete="email"
          required
          placeholder="name@example.com"
          class="auth-input"
        />
      </div>

      <div class="auth-field">
        <label for="login-password" class="auth-label">รหัสผ่าน</label>
        <div class="auth-input-wrap">
          <input
            id="login-password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            required
            placeholder="อย่างน้อย 8 ตัวอักษร"
            class="auth-input auth-input--password"
          />
          <button
            type="button"
            @click="showPassword = !showPassword"
            class="auth-toggle-pw"
          >
            {{ showPassword ? 'ซ่อน' : 'แสดง' }}
          </button>
        </div>
      </div>

      <button type="submit" :disabled="isSubmitting" class="auth-btn">
        {{ isSubmitting ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ' }}
      </button>
    </form>

    <p class="auth-footer">
      ยังไม่มีบัญชีใช่ไหม?
      <router-link to="/register" class="auth-link">
        สมัครสมาชิกที่นี่
      </router-link>
    </p>
  </AuthLayout>
</template>

<script setup>
import { reactive, ref } from 'vue'
import router from '../router'
import AuthLayout from '../components/AuthLayout.vue'
import { loginUser } from '../store/shopStore'

const form = reactive({
  email: '',
  password: ''
})

const showPassword = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''
  if (!form.email || !form.password) {
    errorMessage.value = 'กรุณากรอกอีเมลและรหัสผ่านให้ครบถ้วน'
    return
  }

  isSubmitting.value = true
  try {
    const res = await loginUser(form.email, form.password)
    if (!res.ok) {
      errorMessage.value = res.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
      return
    }
    router.push('/')
  } catch (err) {
    errorMessage.value = err.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped src="../assets/auth-form.css"></style>
