<template>
  <div id="app">
    <ToolbarShop />
    <main class="main-container">
      <router-view />
    </main>
    <footer class="app-footer">
      <p>Paws &amp; Table &copy; {{ new Date().getFullYear() }} — Holistic Pet Nutrition</p>
    </footer>
    <CartDrawer />
  </div>
</template>

<script>
import ToolbarShop from './views/ToolbarShop.vue'
import CartDrawer from './components/CartDrawer.vue'
import { initStore } from './store/shopStore'

export default {
  name: 'App',
  components: {
    ToolbarShop,
    CartDrawer
  },
  created() {
    initStore()
  }
}
</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Noto Sans Thai', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: #FAF8F5;
  color: #1E2421;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-container {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 16px;
}

.app-footer {
  background-color: #2B4D3F;
  color: #D7E2DC;
  text-align: center;
  padding: 18px 16px;
  font-size: 0.9rem;
  border-top: 1px solid #244034;
}

.app-footer p {
  margin: 0;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 16px;
  border: 1px solid transparent;
  border-radius: 12px;
  font-size: 0.92rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.15s ease, opacity 0.15s ease;
  text-decoration: none;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #3D6B58;
  color: #FFFFFF;
}

.btn-primary:hover:not(:disabled) {
  background-color: #2B4D3F;
}

.btn-secondary {
  background-color: #F2EDE4;
  border-color: #E6DFD3;
  color: #1E2421;
}

.btn-secondary:hover:not(:disabled) {
  background-color: #E8E0D2;
}

.btn-danger {
  background-color: #C86D51;
  color: #FFFFFF;
}

.btn-danger:hover:not(:disabled) {
  background-color: #A8492E;
}

.btn-success {
  background-color: #2B4D3F;
  color: #FFFFFF;
}

.btn-success:hover:not(:disabled) {
  background-color: #203A2F;
}

.card {
  background: #FFFFFF;
  border: 1px solid #E6DFD3;
  border-radius: 20px;
  box-shadow: 0 6px 20px rgba(30, 36, 33, 0.05);
  padding: 24px;
}
</style>
