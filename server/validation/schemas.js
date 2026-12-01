const { z } = require('zod')

const objectIdRegex = /^[a-fA-F0-9]{24}$/

const packItemSchema = z.object({
  label: z.string().trim().min(1, 'กรุณาระบุขนาดบรรจุภัณฑ์'),
  price: z.coerce.number().min(0, 'ราคาต้องไม่ติดลบ'),
  stock: z.coerce.number().int('สต็อกต้องเป็นจำนวนเต็ม').min(0, 'สต็อกต้องไม่ติดลบ')
})

const productBodySchema = z.object({
  name: z.string().trim().min(1, 'กรุณาระบุชื่อสินค้า'),
  category: z.string().trim().optional().default('ทั่วไป'),
  petType: z.string().trim().optional().default(''),
  ageStage: z.string().trim().optional().default(''),
  formula: z.string().trim().optional().default(''),
  price: z.coerce.number().min(0, 'ราคาต้องไม่ติดลบ').optional().default(0),
  stock: z.coerce.number().int('สต็อกต้องเป็นจำนวนเต็ม').min(0, 'สต็อกต้องไม่ติดลบ').optional().default(0),
  packs: z.array(packItemSchema).optional().default([]),
  nutrition: z
    .object({
      protein: z.string().optional(),
      fat: z.string().optional(),
      fiber: z.string().optional(),
      moisture: z.string().optional()
    })
    .optional(),
  image: z.string().trim().optional().default('/img/arc-reactor.svg'),
  description: z.string().trim().optional().default(''),
  isActive: z.boolean().optional().default(true)
})

const productStatusBodySchema = z.object({
  isActive: z.boolean({ required_error: 'กรุณาระบุสถานะการขาย' })
})

const productStockBodySchema = z.object({
  stock: z.coerce.number().int('สต็อกต้องเป็นจำนวนเต็ม').min(0, 'สต็อกต้องไม่ติดลบ').optional(),
  delta: z.coerce.number().int('จำนวนที่ปรับต้องเป็นจำนวนเต็ม').optional(),
  packLabel: z.string().trim().optional(),
  packs: z.array(packItemSchema).optional()
})

const loginBodySchema = z.object({
  username: z.string().trim().min(1, 'กรุณาระบุชื่อผู้ใช้'),
  password: z.string().min(1, 'กรุณาระบุรหัสผ่าน')
})

const registerBodySchema = z.object({
  username: z.string().trim().min(3, 'ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร'),
  password: z.string().min(4, 'รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษร'),
  name: z.string().trim().optional(),
  email: z.string().trim().email('รูปแบบอีเมลไม่ถูกต้อง')
})

// Strip any client-supplied price/total; server always computes from DB
const createOrderBodySchema = z.object({
  userId: z.string().regex(objectIdRegex, 'รหัสผู้ใช้ไม่ถูกต้อง'),
  shippingName: z.string().trim().min(1, 'กรุณาระบุชื่อผู้รับ'),
  shippingAddress: z.string().trim().min(1, 'กรุณาระบุที่อยู่จัดส่ง'),
  shippingPhone: z.string().trim().min(1, 'กรุณาระบุเบอร์โทรศัพท์'),
  items: z
    .array(
      z.object({
        productId: z.string().regex(objectIdRegex, 'รหัสสินค้าไม่ถูกต้อง'),
        name: z.string().optional(),
        packLabel: z.string().trim().optional().default(''),
        isSub: z.boolean().optional().default(false),
        quantity: z.coerce.number().int().min(1, 'จำนวนสินค้าต้องมากกว่า 0')
      })
    )
    .min(1, 'ตะกร้าสินค้าว่างเปล่า')
})

const orderStatusBodySchema = z.object({
  status: z.enum(['pending', 'paid', 'shipped', 'completed', 'cancelled'], {
    errorMap: () => ({ message: 'สถานะคำสั่งซื้อไม่ถูกต้อง' })
  }),
  paymentVerified: z.boolean().optional(),
  trackingNumber: z.string().trim().optional(),
  shippingCarrier: z.string().trim().optional()
})

const userApprovalBodySchema = z
  .object({
    isApproved: z.boolean().optional(),
    isApprove: z.boolean().optional()
  })
  .refine(data => typeof data.isApproved === 'boolean' || typeof data.isApprove === 'boolean', {
    message: 'กรุณาระบุสถานะการอนุมัติ (isApproved)'
  })

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      const firstIssue = result.error.issues[0]
      return res.status(400).json({
        ok: false,
        message: firstIssue ? firstIssue.message : 'ข้อมูลไม่ถูกต้อง',
        errors: result.error.issues.map(i => ({ path: i.path.join('.'), message: i.message }))
      })
    }
    req.validatedBody = result.data
    next()
  }
}

module.exports = {
  productBodySchema,
  productStatusBodySchema,
  productStockBodySchema,
  loginBodySchema,
  registerBodySchema,
  createOrderBodySchema,
  orderStatusBodySchema,
  userApprovalBodySchema,
  validate
}
