<template>
  <div class="about-page">
    <section class="card about-hero">
      <span class="about-badge">Holistic Pet Nutrition</span>
      <h1>เกี่ยวกับ Paws &amp; Table</h1>
      <p class="about-lead">
        เราคัดสรรอาหารและของใช้สำหรับสัตว์เลี้ยงเกรดโฮลิสติกจากวัตถุดิบธรรมชาติ
        เพื่อให้ลูกรักของคุณมีสุขภาพแข็งแรงและมีความสุขในทุกมื้อ
      </p>
      <router-link to="/" class="btn btn-primary">เลือกชมสินค้าทั้งหมด</router-link>
    </section>

    <section class="about-grid">
      <article class="card feature-card">
        <h3>วัตถุดิบเกรดพรีเมียม</h3>
        <p>ปราศจากสารกันบูดและสารปรุงแต่งสังเคราะห์ คัดสรรโปรตีนคุณภาพสูงย่อยง่าย</p>
      </article>
      <article class="card feature-card">
        <h3>จัดส่งรวดเร็วทั่วไทย</h3>
        <p>แพ็กสินค้าอย่างพิถีพิถัน ส่งฟรีเมื่อช้อปครบ ฿890 พร้อมติดตามสถานะได้ตลอด</p>
      </article>
      <article class="card feature-card">
        <h3>สิทธิพิเศษสมาชิก Paws Club</h3>
        <p>สมัครสมาชิกวันนี้รับส่วนลด 10% และจัดการรอบจัดส่งรายเดือนได้สะดวกในที่เดียว</p>
      </article>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.about-hero {
  background: linear-gradient(135deg, #2B4D3F, #3D6B58);
  border-color: #2B4D3F;
  color: #FAF8F5;
  padding: 40px 32px;
  text-align: center;
}

.about-badge {
  display: inline-block;
  padding: 5px 14px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.14);
  color: #F6C8B6;
  font-size: 0.8rem;
  font-weight: 600;
  margin-bottom: 12px;
}

.about-hero h1 {
  margin: 0 0 12px;
  font-size: 2rem;
}

.about-lead {
  max-width: 640px;
  margin: 0 auto 24px;
  color: #D7E2DC;
  line-height: 1.7;
}

.about-hero .btn-primary {
  background-color: #C86D51;
}

.about-hero .btn-primary:hover {
  background-color: #A8492E;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.feature-card h3 {
  margin: 0 0 8px;
  color: #2B4D3F;
  font-size: 1.1rem;
}

.feature-card p {
  margin: 0;
  color: #5E6863;
  line-height: 1.6;
  font-size: 0.94rem;
}
</style>
