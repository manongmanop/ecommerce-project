<template>
  <div class="admin-page">
    <div class="admin-header">
      <div>
        <span class="admin-eyebrow">Paws &amp; Table Backoffice</span>
        <h1>ระบบจัดการร้านค้า (Admin)</h1>
      </div>
      <div class="tab-buttons">
        <button
          type="button"
          class="tab-btn"
          :class="{ 'is-active': activeTab === 'products' }"
          @click="activeTab = 'products'"
        >
          จัดการสินค้า ({{ products.length }})
        </button>
        <button
          type="button"
          class="tab-btn"
          :class="{ 'is-active': activeTab === 'orders' }"
          @click="activeTab = 'orders'"
        >
          จัดการคำสั่งซื้อ ({{ orders.length }})
        </button>
      </div>
    </div>

    <div v-if="feedback.message" class="feedback-banner" :class="`is-${feedback.type}`" role="status">
      <span>{{ feedback.message }}</span>
      <button type="button" class="feedback-close" @click="feedback.message = ''">&times;</button>
    </div>

    <div v-if="activeTab === 'products'" class="products-section">
      <!-- ฟอร์มเพิ่ม / แก้ไขสินค้า -->
      <section class="admin-card form-card">
        <div class="card-head">
          <div>
            <h2>{{ form.id ? 'แก้ไขข้อมูลสินค้า' : 'เพิ่มสินค้าใหม่' }}</h2>
            <p class="card-sub">กรอกข้อมูลพื้นฐาน โภชนาการ และกำหนดขนาดบรรจุภัณฑ์ (packs)</p>
          </div>
          <button v-if="form.id" type="button" class="btn-outline" @click="resetForm">
            + สร้างสินค้าใหม่
          </button>
        </div>

        <form @submit.prevent="handleSaveProduct" class="product-form">
          <!-- ส่วนที่ 1: ข้อมูลพื้นฐาน -->
          <div class="form-section">
            <h3 class="section-title">1. ข้อมูลพื้นฐานสินค้า</h3>
            <div class="form-grid">
              <label class="field span-2">
                <span>ชื่อสินค้า *</span>
                <input
                  v-model.trim="form.name"
                  type="text"
                  required
                  placeholder="เช่น Holistic Salmon & Sweet Potato"
                  class="input-control"
                />
              </label>

              <label class="field">
                <span>หมวดหมู่ *</span>
                <select v-model="form.category" class="input-control">
                  <option value="อาหารสุนัข">อาหารสุนัข</option>
                  <option value="อาหารแมว">อาหารแมว</option>
                  <option value="ขนมฟรีซดราย">ขนมฟรีซดราย</option>
                  <option value="ทั่วไป">ทั่วไป</option>
                </select>
              </label>

              <label class="field">
                <span>ชนิดสัตว์เลี้ยง</span>
                <select v-model="form.petType" class="input-control">
                  <option value="dog">สุนัข (dog)</option>
                  <option value="cat">แมว (cat)</option>
                  <option value="all">สุนัขและแมว (all)</option>
                </select>
              </label>

              <label class="field">
                <span>ช่วงวัย</span>
                <select v-model="form.ageStage" class="input-control">
                  <option value="puppy">ลูกสัตว์ (puppy/kitten)</option>
                  <option value="adult">โตเต็มวัย (adult)</option>
                  <option value="senior">สูงวัย (senior)</option>
                  <option value="all">ทุกช่วงวัย (all)</option>
                </select>
              </label>

              <label class="field">
                <span>สูตรอาหาร</span>
                <input
                  v-model.trim="form.formula"
                  type="text"
                  placeholder="เช่น Holistic, Indoor, Grain-Free"
                  class="input-control"
                />
              </label>

              <label class="field span-2">
                <span>URL รูปภาพ</span>
                <input
                  v-model.trim="form.image"
                  type="text"
                  placeholder="/images/products/dog-salmon.jpg"
                  class="input-control"
                />
              </label>

              <label class="field span-2">
                <span>รายละเอียดสินค้า</span>
                <textarea
                  v-model.trim="form.description"
                  rows="2"
                  placeholder="จุดเด่นของสูตรอาหารและวัตถุดิบหลัก..."
                  class="input-control"
                ></textarea>
              </label>
            </div>
          </div>

          <!-- ส่วนที่ 2: ข้อมูลโภชนาการ -->
          <div class="form-section">
            <h3 class="section-title">2. ข้อมูลโภชนาการ (Nutrition)</h3>
            <div class="nutrition-grid">
              <label class="field">
                <span>โปรตีน (Protein)</span>
                <input v-model.trim="form.nutrition.protein" type="text" placeholder="28%" class="input-control" />
              </label>
              <label class="field">
                <span>ไขมัน (Fat)</span>
                <input v-model.trim="form.nutrition.fat" type="text" placeholder="14%" class="input-control" />
              </label>
              <label class="field">
                <span>ไฟเบอร์ (Fiber)</span>
                <input v-model.trim="form.nutrition.fiber" type="text" placeholder="4%" class="input-control" />
              </label>
              <label class="field">
                <span>ความชื้น (Moisture)</span>
                <input v-model.trim="form.nutrition.moisture" type="text" placeholder="10%" class="input-control" />
              </label>
            </div>
          </div>

          <!-- ส่วนที่ 3: ตารางย่อยขนาดถุง (Packs) -->
          <div class="form-section">
            <div class="section-head">
              <div>
                <h3 class="section-title">3. ขนาดบรรจุภัณฑ์ ราคา และสต็อก (Packs)</h3>
                <p class="section-hint">เพิ่มได้หลายขนาดถุง ระบบจะคำนวณราคาเริ่มต้นและสต็อกรวมให้อัตโนมัติ</p>
              </div>
              <button type="button" class="btn-outline btn-sm" @click="addPackRow">
                + เพิ่มขนาดถุง
              </button>
            </div>

            <div class="packs-table-wrap">
              <table class="packs-table">
                <thead>
                  <tr>
                    <th>ขนาดถุง (Label)</th>
                    <th>ราคา (บาท)</th>
                    <th>สต็อก (ชิ้น)</th>
                    <th class="col-action">ลบ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(pack, index) in form.packs" :key="index">
                    <td>
                      <input
                        v-model.trim="pack.label"
                        type="text"
                        required
                        placeholder="เช่น 1.5 กก. หรือ 80 กรัม"
                        class="input-control"
                      />
                    </td>
                    <td>
                      <input
                        v-model.number="pack.price"
                        type="number"
                        min="0"
                        required
                        class="input-control"
                      />
                    </td>
                    <td>
                      <input
                        v-model.number="pack.stock"
                        type="number"
                        min="0"
                        required
                        class="input-control"
                      />
                    </td>
                    <td class="col-action">
                      <button
                        type="button"
                        class="btn-icon-remove"
                        :disabled="form.packs.length <= 1"
                        title="ลบขนาดนี้"
                        @click="removePackRow(index)"
                      >
                        &times;
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="pack-summary">
              <span>ราคาเริ่มต้น: <strong>{{ formatCurrency(computedBasePrice) }}</strong></span>
              <span>สต็อกรวมทุกขนาด: <strong>{{ computedTotalStock }} ชิ้น</strong></span>
            </div>
          </div>

          <div class="form-footer">
            <label class="inline-status-check">
              <input v-model="form.isActive" type="checkbox" />
              <span>เปิดขายสินค้านี้ทันทีบนหน้าร้าน</span>
            </label>

            <div class="form-actions">
              <button v-if="form.id" type="button" class="btn-outline" @click="resetForm">
                ยกเลิก
              </button>
              <button type="submit" class="btn-sage" :disabled="isSaving">
                {{ isSaving ? 'กำลังบันทึก...' : (form.id ? 'บันทึกการแก้ไข' : 'เพิ่มสินค้า') }}
              </button>
            </div>
          </div>
        </form>
      </section>

      <!-- รายการสินค้าทั้งหมด + Low Stock Alert + Toggle Status + Quick Stock -->
      <section class="admin-card table-card">
        <div class="card-head">
          <div>
            <h2>รายการสินค้าทั้งหมด</h2>
            <p class="card-sub">เปิด-ปิดการขายแทนการลบถาวร และปรับยอดสต็อกด่วนได้ทันที</p>
          </div>

          <div v-if="lowStockCount > 0" class="low-stock-summary">
            <span class="alert-dot"></span>
            พบสินค้าสต็อกใกล้หมด (≤ 5 ชิ้น) จำนวน <strong>{{ lowStockCount }}</strong> รายการ
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>สินค้า</th>
                <th>หมวดหมู่ / โภชนาการ</th>
                <th>ขนาด &amp; ราคา</th>
                <th>สต็อก &amp; ปรับยอดด่วน</th>
                <th>สถานะการขาย</th>
                <th>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="product in products"
                :key="product.id"
                :class="{
                  'row-out-of-stock': getMinStock(product) === 0,
                  'row-low-stock': getMinStock(product) > 0 && getMinStock(product) <= 5,
                  'row-inactive': product.isActive === false
                }"
              >
                <td>
                  <div class="product-cell">
                    <div class="product-name">{{ product.name }}</div>
                    <div class="product-meta">
                      <span v-if="product.petType">{{ product.petType }}</span>
                      <span v-if="product.ageStage">• {{ product.ageStage }}</span>
                      <span v-if="product.formula">• {{ product.formula }}</span>
                    </div>
                  </div>
                </td>

                <td>
                  <div class="category-pill">{{ product.category }}</div>
                  <div v-if="product.nutrition" class="nutrition-mini">
                    P {{ product.nutrition.protein || '-' }} / F {{ product.nutrition.fat || '-' }} / Fb {{ product.nutrition.fiber || '-' }}
                  </div>
                </td>

                <td>
                  <div v-if="product.packs && product.packs.length > 0" class="packs-list-mini">
                    <div v-for="pk in product.packs" :key="pk.label" class="pack-chip">
                      <span>{{ pk.label }}</span>
                      <strong>{{ formatCurrency(pk.price) }}</strong>
                    </div>
                  </div>
                  <div v-else>
                    <strong>{{ formatCurrency(product.price) }}</strong>
                  </div>
                </td>

                <td>
                  <div v-if="product.packs && product.packs.length > 0" class="stock-packs-col">
                    <div
                      v-for="pk in product.packs"
                      :key="pk.label"
                      class="quick-stock-row"
                    >
                      <span class="pack-stock-label" :class="{ 'text-danger': pk.stock <= 5 }">
                        {{ pk.label }}: <strong>{{ pk.stock }}</strong>
                      </span>
                      <div class="quick-stock-btns">
                        <button
                          type="button"
                          class="btn-stock"
                          :disabled="pk.stock <= 0 || busyId === product.id"
                          @click="adjustStock(product, -1, pk.label)"
                        >
                          -1
                        </button>
                        <button
                          type="button"
                          class="btn-stock is-plus"
                          :disabled="busyId === product.id"
                          @click="adjustStock(product, 5, pk.label)"
                        >
                          +5
                        </button>
                        <button
                          type="button"
                          class="btn-stock is-plus"
                          :disabled="busyId === product.id"
                          @click="adjustStock(product, 10, pk.label)"
                        >
                          +10
                        </button>
                      </div>
                    </div>
                  </div>

                  <div v-else class="quick-stock-row">
                    <span class="pack-stock-label" :class="{ 'text-danger': product.stock <= 5 }">
                      คงเหลือ: <strong>{{ product.stock }}</strong>
                    </span>
                    <div class="quick-stock-btns">
                      <button
                        type="button"
                        class="btn-stock"
                        :disabled="product.stock <= 0 || busyId === product.id"
                        @click="adjustStock(product, -1)"
                      >
                        -1
                      </button>
                      <button
                        type="button"
                        class="btn-stock is-plus"
                        :disabled="busyId === product.id"
                        @click="adjustStock(product, 5)"
                      >
                        +5
                      </button>
                      <button
                        type="button"
                        class="btn-stock is-plus"
                        :disabled="busyId === product.id"
                        @click="adjustStock(product, 10)"
                      >
                        +10
                      </button>
                    </div>
                  </div>

                  <div v-if="getMinStock(product) <= 5" class="low-stock-tag">
                    {{ getMinStock(product) === 0 ? 'สินค้าหมดสต็อก' : 'สต็อกใกล้หมด (≤ 5)' }}
                  </div>
                </td>

                <td>
                  <label class="toggle-switch">
                    <input
                      type="checkbox"
                      :checked="product.isActive !== false"
                      :disabled="busyId === product.id"
                      @change="handleToggleStatus(product)"
                    />
                    <span class="toggle-slider"></span>
                    <span class="toggle-label">
                      {{ product.isActive !== false ? 'เปิดขาย' : 'ปิดการขาย' }}
                    </span>
                  </label>
                </td>

                <td>
                  <button type="button" class="btn-outline btn-sm" @click="editProduct(product)">
                    แก้ไข
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- แท็บจัดการคำสั่งซื้อ -->
    <section v-else class="admin-card table-card">
      <div class="card-head">
        <div>
          <h2>คำสั่งซื้อทั้งหมด</h2>
          <p class="card-sub">กรองตามสถานะ ค้นหาด้วยเลข Order หรืออีเมลลูกค้า ตรวจยอดเงิน และกรอกเลขพัสดุ</p>
        </div>

        <form class="order-search-bar" @submit.prevent="loadAdminOrders">
          <input
            v-model.trim="orderSearchQuery"
            type="text"
            placeholder="ค้นหาเลข Order หรืออีเมลลูกค้า..."
            class="input-control order-search-input"
          />
          <button type="submit" class="btn-sage btn-sm">ค้นหา</button>
          <button
            v-if="orderSearchQuery"
            type="button"
            class="btn-outline btn-sm"
            @click="clearOrderSearch"
          >
            ล้าง
          </button>
        </form>
      </div>

      <!-- แท็บกรองสถานะออเดอร์ -->
      <div class="order-filter-tabs">
        <button
          v-for="tab in orderStatusTabs"
          :key="tab.value"
          type="button"
          class="filter-pill"
          :class="{ 'is-active': orderStatusFilter === tab.value }"
          @click="setOrderStatusFilter(tab.value)"
        >
          {{ tab.label }}
        </button>
      </div>

      <p v-if="loadingOrders" class="empty-text">กำลังโหลดรายการคำสั่งซื้อ...</p>
      <p v-else-if="orders.length === 0" class="empty-text">ไม่พบคำสั่งซื้อตามเงื่อนไขที่เลือก</p>
      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>เลขที่ออเดอร์</th>
              <th>ลูกค้า / อีเมล</th>
              <th>รายการสินค้า</th>
              <th>ยอดสุทธิ</th>
              <th>การชำระเงิน &amp; พัสดุ</th>
              <th>สถานะ</th>
              <th>จัดการ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td>
                <div class="order-num">{{ order.orderNumber || ('#' + String(order.id).slice(-6).toUpperCase()) }}</div>
                <div class="muted">{{ formatOrderDate(order.createdAt) }}</div>
              </td>
              <td>
                <div><strong>{{ order.shippingName || order.username }}</strong></div>
                <div class="muted">{{ order.userEmail || order.username }}</div>
              </td>
              <td>
                <div v-for="(item, idx) in order.items" :key="idx" class="order-item-mini">
                  <span>{{ item.name }}</span>
                  <span v-if="item.packLabel" class="muted"> ({{ item.packLabel }})</span>
                  <span class="muted"> &times; {{ item.quantity }}</span>
                </div>
              </td>
              <td><strong>{{ formatCurrency(order.total) }}</strong></td>
              <td>
                <div class="pay-badge" :class="order.paymentStatus === 'verified' ? 'is-paid' : 'is-unpaid'">
                  {{ order.paymentStatus === 'verified' ? 'ยืนยันยอดเงินแล้ว' : 'รอตรวจยอดเงิน' }}
                </div>
                <div v-if="order.trackingNumber" class="tracking-mini">
                  {{ order.shippingCarrier ? order.shippingCarrier + ': ' : '' }}{{ order.trackingNumber }}
                </div>
              </td>
              <td>
                <span class="status-pill" :class="`status-${order.status}`">
                  {{ getOrderStatusLabel(order.status) }}
                </span>
              </td>
              <td>
                <div class="order-actions-col">
                  <button type="button" class="btn-outline btn-sm" @click="openOrderModal(order)">
                    ตรวจยอด / พัสดุ
                  </button>
                  <button
                    v-if="order.status !== 'cancelled' && order.status !== 'completed'"
                    type="button"
                    class="btn-danger-outline btn-sm"
                    :disabled="isUpdatingOrder"
                    @click="cancelOrderWithRestore(order)"
                  >
                    ยกเลิก &amp; คืนสต็อก
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Modal รายละเอียดออเดอร์ ตรวจยอดเงิน และกรอกเลขพัสดุ -->
    <div
      v-if="selectedOrder"
      class="order-modal-backdrop"
      role="dialog"
      aria-modal="true"
      @click.self="closeOrderModal"
    >
      <div class="order-modal-card">
        <div class="order-modal-head">
          <div>
            <span class="admin-eyebrow">รายละเอียดคำสั่งซื้อ</span>
            <h3>{{ selectedOrder.orderNumber || ('#' + String(selectedOrder.id).slice(-6).toUpperCase()) }}</h3>
          </div>
          <button type="button" class="modal-close-btn" @click="closeOrderModal">&times;</button>
        </div>

        <div class="order-modal-body">
          <div class="order-info-grid">
            <div class="info-box">
              <div class="info-label">ข้อมูลลูกค้า</div>
              <div><strong>{{ selectedOrder.shippingName || selectedOrder.username }}</strong></div>
              <div class="muted">อีเมล: {{ selectedOrder.userEmail || '-' }}</div>
              <div class="muted">โทร: {{ selectedOrder.shippingPhone || '-' }}</div>
            </div>
            <div class="info-box">
              <div class="info-label">ที่อยู่จัดส่ง</div>
              <div>{{ selectedOrder.shippingAddress || '-' }}</div>
            </div>
          </div>

          <div class="order-items-box">
            <div class="info-label">รายการสินค้าในออเดอร์</div>
            <table class="packs-table">
              <thead>
                <tr>
                  <th>สินค้า</th>
                  <th>ขนาดถุง</th>
                  <th>จำนวน</th>
                  <th>ราคา/หน่วย</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, idx) in selectedOrder.items" :key="idx">
                  <td>
                    {{ item.name }}
                    <span v-if="item.isSub" class="sub-tag">รายเดือน -10%</span>
                  </td>
                  <td>{{ item.packLabel || '-' }}</td>
                  <td>{{ item.quantity }}</td>
                  <td>{{ formatCurrency(item.price) }}</td>
                </tr>
              </tbody>
            </table>
            <div class="order-modal-total">
              ยอดสุทธิ: <strong>{{ formatCurrency(selectedOrder.total) }}</strong>
            </div>
          </div>

          <div class="order-manage-box">
            <div class="payment-verify-row">
              <div>
                <div class="info-label">สถานะการชำระเงิน</div>
                <span class="pay-badge" :class="orderModalForm.paymentVerified ? 'is-paid' : 'is-unpaid'">
                  {{ orderModalForm.paymentVerified ? 'ยืนยันยอดเงินแล้ว' : 'ยังไม่ยืนยันยอดเงิน' }}
                </span>
              </div>
              <button
                v-if="!orderModalForm.paymentVerified && orderModalForm.status !== 'cancelled'"
                type="button"
                class="btn-sage btn-sm"
                :disabled="isUpdatingOrder"
                @click="verifyOrderPayment"
              >
                ยืนยันยอดเงิน (Paid)
              </button>
            </div>

            <div class="form-grid">
              <label class="field">
                <span>ชื่อขนส่ง (Carrier)</span>
                <select v-model="orderModalForm.shippingCarrier" class="input-control">
                  <option value="">-- เลือกบริษัทขนส่ง --</option>
                  <option value="Flash Express">Flash Express</option>
                  <option value="Kerry Express">Kerry Express</option>
                  <option value="J&T Express">J&amp;T Express</option>
                  <option value="Thailand Post (EMS)">Thailand Post (EMS)</option>
                </select>
              </label>

              <label class="field">
                <span>เลขพัสดุ (Tracking Number)</span>
                <input
                  v-model.trim="orderModalForm.trackingNumber"
                  type="text"
                  placeholder="เช่น TH0123456789"
                  class="input-control"
                />
              </label>

              <label class="field span-2">
                <span>สถานะคำสั่งซื้อ</span>
                <select v-model="orderModalForm.status" class="input-control">
                  <option value="pending">รอตรวจสอบ / รอชำระ (pending)</option>
                  <option value="paid">ชำระเงินแล้ว (paid)</option>
                  <option value="shipped">จัดส่งแล้ว (shipped)</option>
                  <option value="completed">สำเร็จ (completed)</option>
                  <option value="cancelled">ยกเลิก &amp; คืนสต็อก (cancelled)</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        <div class="order-modal-footer">
          <button
            v-if="selectedOrder.status !== 'cancelled'"
            type="button"
            class="btn-danger-outline"
            :disabled="isUpdatingOrder"
            @click="cancelOrderWithRestore(selectedOrder)"
          >
            ยกเลิกออเดอร์ &amp; คืนสต็อก
          </button>
          <div class="modal-footer-right">
            <button type="button" class="btn-outline" :disabled="isUpdatingOrder" @click="closeOrderModal">
              ปิด
            </button>
            <button type="button" class="btn-sage" :disabled="isUpdatingOrder" @click="saveOrderModal">
              {{ isUpdatingOrder ? 'กำลังบันทึก...' : 'บันทึกการอัปเดต' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  store,
  fetchAdminProducts,
  fetchAdminOrders,
  saveProduct,
  toggleProductStatus,
  updateProductStock,
  updateAdminOrderStatus,
  formatCurrency
} from '../store/shopStore'

const emptyForm = () => ({
  id: null,
  name: '',
  category: 'อาหารสุนัข',
  petType: 'dog',
  ageStage: 'adult',
  formula: '',
  image: '/images/products/dog-salmon.jpg',
  description: '',
  isActive: true,
  nutrition: {
    protein: '28%',
    fat: '14%',
    fiber: '4%',
    moisture: '10%'
  },
  packs: [
    { label: '1.5 กก.', price: 590, stock: 10 }
  ]
})

export default {
  name: 'AdminView',
  data() {
    return {
      activeTab: 'products',
      form: emptyForm(),
      isSaving: false,
      busyId: null,
      feedback: {
        type: 'success',
        message: ''
      },
      orderStatusFilter: 'all',
      orderSearchQuery: '',
      loadingOrders: false,
      selectedOrder: null,
      orderModalForm: {
        status: 'pending',
        paymentVerified: false,
        shippingCarrier: '',
        trackingNumber: ''
      },
      isUpdatingOrder: false,
      orderStatusTabs: [
        { value: 'all', label: 'ทั้งหมด' },
        { value: 'pending', label: 'รอตรวจสอบ' },
        { value: 'paid', label: 'ชำระเงินแล้ว' },
        { value: 'shipped', label: 'จัดส่งแล้ว' },
        { value: 'completed', label: 'สำเร็จ' },
        { value: 'cancelled', label: 'ยกเลิก' }
      ]
    }
  },
  created() {
    fetchAdminProducts()
    this.loadAdminOrders()
  },
  computed: {
    products() {
      return store.adminProducts.length > 0 ? store.adminProducts : store.products
    },
    orders() {
      return store.adminOrders
    },
    computedBasePrice() {
      if (!Array.isArray(this.form.packs) || this.form.packs.length === 0) return 0
      return Math.min(...this.form.packs.map(p => Number(p.price || 0)))
    },
    computedTotalStock() {
      if (!Array.isArray(this.form.packs) || this.form.packs.length === 0) return 0
      return this.form.packs.reduce((sum, p) => sum + Number(p.stock || 0), 0)
    },
    lowStockCount() {
      return this.products.filter(p => this.getMinStock(p) <= 5).length
    }
  },
  methods: {
    formatCurrency,
    setFeedback(type, message) {
      this.feedback = { type, message }
    },
    getMinStock(product) {
      if (Array.isArray(product.packs) && product.packs.length > 0) {
        return Math.min(...product.packs.map(pk => Number(pk.stock || 0)))
      }
      return Number(product.stock || 0)
    },
    addPackRow() {
      this.form.packs.push({ label: '', price: 0, stock: 0 })
    },
    removePackRow(index) {
      if (this.form.packs.length <= 1) return
      this.form.packs.splice(index, 1)
    },
    async handleSaveProduct() {
      if (this.isSaving) return
      this.isSaving = true
      try {
        const cleanedPacks = this.form.packs
          .filter(pk => pk.label && String(pk.label).trim() !== '')
          .map(pk => ({
            label: String(pk.label).trim(),
            price: Number(pk.price || 0),
            stock: Math.max(0, parseInt(pk.stock, 10) || 0)
          }))

        const payload = {
          id: this.form.id,
          name: this.form.name,
          category: this.form.category,
          petType: this.form.petType,
          ageStage: this.form.ageStage,
          formula: this.form.formula,
          image: this.form.image || '/images/products/dog-salmon.jpg',
          description: this.form.description,
          isActive: this.form.isActive !== false,
          nutrition: { ...this.form.nutrition },
          packs: cleanedPacks,
          price: cleanedPacks.length > 0 ? cleanedPacks[0].price : 0,
          stock: cleanedPacks.reduce((sum, pk) => sum + pk.stock, 0)
        }

        const isEdit = Boolean(payload.id)
        await saveProduct(payload)
        this.resetForm()
        this.setFeedback('success', isEdit ? 'บันทึกการแก้ไขสินค้าเรียบร้อยแล้ว' : 'เพิ่มสินค้าใหม่เรียบร้อยแล้ว')
      } catch (err) {
        this.setFeedback('error', err.message || 'ไม่สามารถบันทึกข้อมูลสินค้าได้')
      } finally {
        this.isSaving = false
      }
    },
    editProduct(product) {
      const packs =
        Array.isArray(product.packs) && product.packs.length > 0
          ? product.packs.map(pk => ({
              label: pk.label,
              price: Number(pk.price || 0),
              stock: Number(pk.stock || 0)
            }))
          : [{ label: 'ขนาดมาตรฐาน', price: Number(product.price || 0), stock: Number(product.stock || 0) }]

      this.form = {
        id: product.id,
        name: product.name || '',
        category: product.category || 'อาหารสุนัข',
        petType: product.petType || 'dog',
        ageStage: product.ageStage || 'adult',
        formula: product.formula || '',
        image: product.image || '/images/products/dog-salmon.jpg',
        description: product.description || '',
        isActive: product.isActive !== false,
        nutrition: {
          protein: (product.nutrition && product.nutrition.protein) || '28%',
          fat: (product.nutrition && product.nutrition.fat) || '14%',
          fiber: (product.nutrition && product.nutrition.fiber) || '4%',
          moisture: (product.nutrition && product.nutrition.moisture) || '10%'
        },
        packs
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    resetForm() {
      this.form = emptyForm()
    },
    async handleToggleStatus(product) {
      if (this.busyId) return
      const nextStatus = product.isActive === false
      this.busyId = product.id
      try {
        await toggleProductStatus(product.id, nextStatus)
        this.setFeedback(
          'success',
          `${nextStatus ? 'เปิดขาย' : 'ปิดการขาย'}สินค้า "${product.name}" เรียบร้อยแล้ว`
        )
      } catch (err) {
        this.setFeedback('error', err.message || 'ไม่สามารถเปลี่ยนสถานะสินค้าได้')
      } finally {
        this.busyId = null
      }
    },
    async adjustStock(product, delta, packLabel) {
      if (this.busyId) return
      this.busyId = product.id
      try {
        const payload = packLabel ? { packLabel, delta } : { delta }
        await updateProductStock(product.id, payload)
        this.setFeedback('success', `ปรับสต็อกสินค้า "${product.name}" เรียบร้อยแล้ว`)
      } catch (err) {
        this.setFeedback('error', err.message || 'ไม่สามารถปรับยอดสต็อกได้')
      } finally {
        this.busyId = null
      }
    },
    async loadAdminOrders() {
      this.loadingOrders = true
      try {
        await fetchAdminOrders({
          status: this.orderStatusFilter,
          q: this.orderSearchQuery
        })
      } catch (err) {
        this.setFeedback('error', err.message || 'ไม่สามารถโหลดคำสั่งซื้อได้')
      } finally {
        this.loadingOrders = false
      }
    },
    setOrderStatusFilter(status) {
      this.orderStatusFilter = status
      this.loadAdminOrders()
    },
    clearOrderSearch() {
      this.orderSearchQuery = ''
      this.loadAdminOrders()
    },
    formatOrderDate(dateStr) {
      if (!dateStr) return ''
      const d = new Date(dateStr)
      return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' })
    },
    getOrderStatusLabel(status) {
      const map = {
        pending: 'รอตรวจสอบ',
        paid: 'ชำระเงินแล้ว',
        shipped: 'จัดส่งแล้ว',
        completed: 'สำเร็จ',
        cancelled: 'ยกเลิก'
      }
      return map[status] || status
    },
    openOrderModal(order) {
      this.selectedOrder = order
      this.orderModalForm = {
        status: order.status || 'pending',
        paymentVerified: order.paymentStatus === 'verified',
        shippingCarrier: order.shippingCarrier || '',
        trackingNumber: order.trackingNumber || ''
      }
    },
    closeOrderModal() {
      if (this.isUpdatingOrder) return
      this.selectedOrder = null
    },
    async verifyOrderPayment() {
      if (!this.selectedOrder || this.isUpdatingOrder) return
      this.orderModalForm.paymentVerified = true
      if (this.orderModalForm.status === 'pending') {
        this.orderModalForm.status = 'paid'
      }
      await this.saveOrderModal()
    },
    async saveOrderModal() {
      if (!this.selectedOrder || this.isUpdatingOrder) return
      this.isUpdatingOrder = true
      try {
        const payload = {
          status: this.orderModalForm.status,
          paymentVerified: this.orderModalForm.paymentVerified,
          shippingCarrier: this.orderModalForm.shippingCarrier,
          trackingNumber: this.orderModalForm.trackingNumber
        }
        const updated = await updateAdminOrderStatus(this.selectedOrder.id, payload)
        await this.loadAdminOrders()
        this.selectedOrder = updated
        this.setFeedback('success', `อัปเดตคำสั่งซื้อ ${updated.orderNumber || ''} เรียบร้อยแล้ว`)
      } catch (err) {
        this.setFeedback('error', err.message || 'ไม่สามารถอัปเดตคำสั่งซื้อได้')
      } finally {
        this.isUpdatingOrder = false
      }
    },
    async cancelOrderWithRestore(order) {
      if (!order || this.isUpdatingOrder) return
      if (!window.confirm(`ยืนยันยกเลิกออเดอร์ ${order.orderNumber || order.id} และคืนสต็อกสินค้ากลับเข้าคลังใช่หรือไม่?`)) {
        return
      }
      this.isUpdatingOrder = true
      try {
        await updateAdminOrderStatus(order.id, { status: 'cancelled' })
        await this.loadAdminOrders()
        if (this.selectedOrder && this.selectedOrder.id === order.id) {
          this.selectedOrder = null
        }
        this.setFeedback('success', `ยกเลิกออเดอร์ ${order.orderNumber || ''} และคืนสต็อกสินค้าเรียบร้อยแล้ว`)
      } catch (err) {
        this.setFeedback('error', err.message || 'ไม่สามารถยกเลิกออเดอร์ได้')
      } finally {
        this.isUpdatingOrder = false
      }
    }
  }
}
</script>

<style scoped>
.admin-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 16px 48px;
  color: #1e2421;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.admin-eyebrow {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #c86d51;
  margin-bottom: 4px;
}

.admin-header h1 {
  margin: 0;
  font-size: 1.65rem;
  font-weight: 700;
  color: #1e2421;
}

.tab-buttons {
  display: flex;
  gap: 8px;
  background-color: #f2ede4;
  padding: 4px;
  border-radius: 12px;
  border: 1px solid #e6dfd3;
}

.tab-btn {
  padding: 8px 16px;
  border-radius: 9px;
  border: none;
  background: transparent;
  color: #5c6660;
  font-size: 0.9rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tab-btn.is-active {
  background-color: #3d6b58;
  color: #ffffff;
}

.feedback-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 18px;
  font-size: 0.92rem;
  font-weight: 500;
}

.feedback-banner.is-success {
  background-color: #e9f3ee;
  color: #2b4d3f;
  border: 1px solid #c3dfd0;
}

.feedback-banner.is-error {
  background-color: #fdecea;
  color: #9e2a1f;
  border: 1px solid #f5c2bc;
}

.feedback-close {
  border: none;
  background: transparent;
  font-size: 1.2rem;
  cursor: pointer;
  color: inherit;
}

.products-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.admin-card {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 18px;
  padding: 22px;
  box-shadow: 0 8px 24px -12px rgba(30, 36, 33, 0.08);
}

.card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.card-head h2 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
}

.card-sub {
  margin: 4px 0 0;
  font-size: 0.88rem;
  color: #6b726e;
}

.product-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-section {
  background-color: #faf8f5;
  border: 1px solid #e6dfd3;
  border-radius: 14px;
  padding: 16px;
}

.section-title {
  margin: 0 0 12px;
  font-size: 0.98rem;
  font-weight: 700;
  color: #2b4d3f;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.section-head .section-title {
  margin-bottom: 2px;
}

.section-hint {
  margin: 0;
  font-size: 0.82rem;
  color: #6b726e;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.nutrition-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

@media (max-width: 768px) {
  .form-grid,
  .nutrition-grid {
    grid-template-columns: 1fr;
  }
}

.span-2 {
  grid-column: 1 / -1;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.86rem;
  font-weight: 600;
  color: #36403a;
}

.input-control {
  padding: 9px 12px;
  border: 1px solid #d9d0c1;
  border-radius: 9px;
  background-color: #ffffff;
  color: #1e2421;
  font-size: 0.92rem;
  font-family: inherit;
}

.input-control:focus {
  outline: 2px solid rgba(61, 107, 88, 0.25);
  border-color: #3d6b58;
}

.packs-table-wrap {
  overflow-x: auto;
}

.packs-table {
  width: 100%;
  border-collapse: collapse;
}

.packs-table th,
.packs-table td {
  padding: 8px 6px;
  text-align: left;
  border-bottom: 1px solid #e6dfd3;
}

.packs-table th {
  font-size: 0.82rem;
  font-weight: 700;
  color: #5c6660;
}

.col-action {
  width: 56px;
  text-align: center !important;
}

.btn-icon-remove {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid #e6dfd3;
  background-color: #ffffff;
  color: #c86d51;
  font-size: 1.1rem;
  cursor: pointer;
}

.btn-icon-remove:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.pack-summary {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 10px;
  font-size: 0.88rem;
  color: #2b4d3f;
}

.form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.inline-status-check {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.btn-sage {
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  background-color: #3d6b58;
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-sage:hover:not(:disabled) {
  background-color: #2b4d3f;
}

.btn-sage:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline {
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid #d9d0c1;
  background-color: #ffffff;
  color: #1e2421;
  font-size: 0.88rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-outline:hover {
  background-color: #f2ede4;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.82rem;
}

.low-stock-summary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  background-color: #fff3e8;
  border: 1px solid #f5cba7;
  color: #9c4221;
  font-size: 0.85rem;
}

.alert-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background-color: #e05d2f;
}

.table-wrap {
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th,
.data-table td {
  padding: 12px;
  border-bottom: 1px solid #ebe4d8;
  text-align: left;
  vertical-align: middle;
}

.data-table th {
  background-color: #f7f3ec;
  font-size: 0.84rem;
  font-weight: 700;
  color: #4b5550;
}

.row-low-stock {
  background-color: #fff7ed;
}

.row-out-of-stock {
  background-color: #fef2f2;
}

.row-inactive {
  opacity: 0.62;
}

.product-name {
  font-weight: 700;
  color: #1e2421;
}

.product-meta {
  margin-top: 2px;
  font-size: 0.8rem;
  color: #6b726e;
}

.category-pill {
  display: inline-block;
  padding: 2px 9px;
  border-radius: 999px;
  background-color: #f2ede4;
  color: #2b4d3f;
  font-size: 0.78rem;
  font-weight: 600;
}

.nutrition-mini {
  margin-top: 4px;
  font-size: 0.76rem;
  color: #6b726e;
}

.packs-list-mini {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pack-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
}

.stock-packs-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quick-stock-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.pack-stock-label {
  font-size: 0.84rem;
}

.text-danger {
  color: #c53030;
}

.quick-stock-btns {
  display: inline-flex;
  gap: 4px;
}

.btn-stock {
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid #d9d0c1;
  background-color: #ffffff;
  color: #1e2421;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-stock.is-plus {
  border-color: #b7d3c6;
  color: #2b4d3f;
  background-color: #eff7f3;
}

.btn-stock:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.low-stock-tag {
  display: inline-block;
  margin-top: 6px;
  padding: 2px 8px;
  border-radius: 6px;
  background-color: #fee2e2;
  color: #b91c1c;
  font-size: 0.75rem;
  font-weight: 700;
}

.toggle-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.toggle-switch input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: relative;
  width: 40px;
  height: 22px;
  background-color: #cbd5d0;
  border-radius: 999px;
  transition: background-color 0.2s ease;
}

.toggle-slider::before {
  content: '';
  position: absolute;
  left: 3px;
  top: 3px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background-color: #ffffff;
  transition: transform 0.2s ease;
}

.toggle-switch input:checked + .toggle-slider {
  background-color: #3d6b58;
}

.toggle-switch input:checked + .toggle-slider::before {
  transform: translateX(18px);
}

.toggle-label {
  font-size: 0.82rem;
  font-weight: 600;
  color: #36403a;
}

.muted {
  color: #6b726e;
  font-size: 0.84rem;
}

.empty-text {
  color: #6b726e;
}

.order-search-bar {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.order-search-input {
  min-width: 240px;
}

.order-filter-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.filter-pill {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid #e6dfd3;
  background-color: #faf8f5;
  color: #5c6660;
  font-size: 0.84rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter-pill.is-active {
  background-color: #3d6b58;
  border-color: #3d6b58;
  color: #ffffff;
}

.order-num {
  font-weight: 700;
  color: #2b4d3f;
}

.order-item-mini {
  font-size: 0.86rem;
  margin-bottom: 2px;
}

.pay-badge {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
}

.pay-badge.is-paid {
  background-color: #e9f3ee;
  color: #2b4d3f;
}

.pay-badge.is-unpaid {
  background-color: #fff3e8;
  color: #9c4221;
}

.tracking-mini {
  margin-top: 4px;
  font-size: 0.78rem;
  color: #36403a;
  font-weight: 600;
}

.status-pill {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
}

.status-pending {
  background-color: #fef3c7;
  color: #92400e;
}

.status-paid {
  background-color: #dbeafe;
  color: #1e40af;
}

.status-shipped {
  background-color: #e0f2fe;
  color: #075985;
}

.status-completed {
  background-color: #dcfce7;
  color: #166534;
}

.status-cancelled {
  background-color: #fee2e2;
  color: #b91c1c;
}

.order-actions-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.btn-danger-outline {
  padding: 8px 12px;
  border-radius: 9px;
  border: 1px solid #f5c2bc;
  background-color: #fff5f5;
  color: #b91c1c;
  font-size: 0.84rem;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
}

.btn-danger-outline:hover:not(:disabled) {
  background-color: #fee2e2;
}

.btn-danger-outline:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.order-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 120;
  background-color: rgba(30, 36, 33, 0.5);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.order-modal-card {
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  overflow-y: auto;
  background-color: #faf8f5;
  border: 1px solid #e6dfd3;
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 24px 48px -12px rgba(30, 36, 33, 0.28);
}

.order-modal-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}

.order-modal-head h3 {
  margin: 0;
  font-size: 1.3rem;
  font-weight: 700;
}

.modal-close-btn {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 1px solid #e6dfd3;
  background-color: #ffffff;
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
}

.order-modal-body {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (max-width: 640px) {
  .order-info-grid {
    grid-template-columns: 1fr;
  }
}

.info-box,
.order-items-box,
.order-manage-box {
  background-color: #ffffff;
  border: 1px solid #e6dfd3;
  border-radius: 12px;
  padding: 14px;
}

.info-label {
  font-size: 0.78rem;
  font-weight: 700;
  color: #6b726e;
  margin-bottom: 6px;
  text-transform: uppercase;
}

.sub-tag {
  display: inline-block;
  margin-left: 6px;
  padding: 1px 6px;
  border-radius: 6px;
  background-color: #fdf0ec;
  color: #c86d51;
  font-size: 0.72rem;
  font-weight: 700;
}

.order-modal-total {
  margin-top: 10px;
  text-align: right;
  font-size: 1rem;
  color: #2b4d3f;
}

.payment-verify-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid #ebe4d8;
}

.order-modal-footer {
  margin-top: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.modal-footer-right {
  display: flex;
  gap: 10px;
  margin-left: auto;
}
</style>
