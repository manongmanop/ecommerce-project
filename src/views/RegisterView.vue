<template>
  <AuthLayout>
    <div class="auth-form-header">
      <h2 class="auth-title">สมัครสมาชิกใหม่</h2>
      <p class="auth-subtitle">รับส่วนลด 10% สำหรับการสั่งซื้ออาหารสัตว์เลี้ยงครั้งแรก</p>
    </div>

    <div v-if="errorMessage" role="alert" class="auth-alert">
      {{ errorMessage }}
    </div>

    <form @submit.prevent="handleRegister" class="auth-form" novalidate>
      <div class="auth-field">
        <label for="reg-name" class="auth-label">ชื่อ - นามสกุล</label>
        <input
          id="reg-name"
          v-model.trim="form.name"
          type="text"
          autocomplete="name"
          required
          placeholder="เช่น มีแมวต้องมีโอ"
          class="auth-input"
        />
      </div>

      <div class="auth-field">
        <label for="reg-email" class="auth-label">อีเมล</label>
        <input
          id="reg-email"
          v-model.trim="form.email"
          type="email"
          autocomplete="email"
          required
          placeholder="name@example.com"
          class="auth-input"
        />
      </div>

      <div class="auth-field">
        <label for="reg-pet" class="auth-label">เลี้ยงสัตว์ชนิดใดเป็นหลัก</label>
        <select id="reg-pet" v-model="form.petType" class="auth-input">
          <option value="dog">สุนัข</option>
          <option value="cat">แมว</option>
          <option value="both">ทั้งสุนัขและแมว</option>
        </select>
      </div>

      <div class="auth-field">
        <label for="reg-password" class="auth-label">รหัสผ่าน</label>
        <div class="auth-input-wrap">
          <input
            id="reg-password"
            v-model="form.password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="new-password"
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

      <div class="auth-field">
        <label for="reg-confirm" class="auth-label">ยืนยันรหัสผ่าน</label>
        <input
          id="reg-confirm"
          v-model="form.confirmPassword"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="new-password"
          required
          placeholder="กรอกรหัสผ่านอีกครั้ง"
          class="auth-input"
        />
      </div>

      <button type="submit" :disabled="isSubmitting" class="auth-btn auth-btn--accent">
        {{ isSubmitting ? 'กำลังสร้างบัญชี...' : 'สมัครสมาชิก' }}
      </button>
    </form>

    <p class="auth-footer">
      มีบัญชีอยู่แล้ว?
      <router-link to="/login" class="auth-link">
        เข้าสู่ระบบที่นี่
      </router-link>
    </p>
  </AuthLayout>
</template>

<script setup>
import { reactive, ref } from 'vue'
import router from '../router'
import AuthLayout from '../components/AuthLayout.vue'
import { registerUser } from '../store/shopStore'

const form = reactive({
  name: '',
  email: '',
  petType: 'dog',
  password: '',
  confirmPassword: ''
})

const showPassword = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')

async function handleRegister() {
  errorMessage.value = ''

  if (!form.name || !form.email || !form.password) {
    errorMessage.value = 'กรุณากรอกข้อมูลให้ครบถ้วน'
    return
  }
  if (form.password.length < 8) {
    errorMessage.value = 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร'
    return
  }
  if (form.password !== form.confirmPassword) {
    errorMessage.value = 'รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน'
    return
  }

  isSubmitting.value = true
  try {
    const res = await registerUser({
      username: form.email,
      name: form.name,
      email: form.email,
      password: form.password
    })
    if (!res.ok) {
      errorMessage.value = res.message || 'ไม่สามารถสมัครสมาชิกได้ กรุณาลองใหม่'
      return
    }
    router.push('/')
  } catch (err) {
    errorMessage.value = err.message || 'ไม่สามารถสมัครสมาชิกได้ กรุณาลองใหม่'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped src="../assets/auth-form.css"></style>
