<template>
  <div class="hello">
    <h1>{{ msg || 'Welcome to HeroShop Vue Workshop' }}</h1>
    <p>ร้านค้าของสะสมซูเปอร์ฮีโร่ที่สร้างด้วย Vue 2 และ Vue Router</p>
    <router-link to="/" class="btn btn-primary">ไปที่หน้าร้านค้า</router-link>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  props: {
    msg: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.hello {
  text-align: center;
  padding: 40px 20px;
}
</style>
