require('dotenv').config()
const path = require('path')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const mongoose = require('mongoose')

const Product = require('./models/Product')
const User = require('./models/User')
const Order = require('./models/Order')
const { hashPassword, verifyPassword } = require('./utils/password')
const {
  productBodySchema,
  productStatusBodySchema,
  productStockBodySchema,
  loginBodySchema,
  registerBodySchema,
  createOrderBodySchema,
  orderStatusBodySchema,
  userApprovalBodySchema,
  validate
} = require('./validation/schemas')

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/workshop01'
const CLIENT_URL = process.env.CLIENT_URL || (process.env.NODE_ENV === 'production' ? false : 'http://localhost:8080')

app.set('trust proxy', 1)
app.use(helmet())
app.use(cors({ origin: CLIENT_URL }))
app.use(express.json({ limit: '100kb' }))

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: 'ส่งคำขอบ่อยเกินไป กรุณาลองใหม่ภายหลัง' }
})

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: 'พยายามเข้าสู่ระบบบ่อยเกินไป กรุณารอสักครู่' }
})

app.use('/api', apiLimiter)
app.use('/api/auth', authLimiter)

const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

const DEFAULT_PRODUCTS = [
  {
    name: 'Batmobile Tumbler 1:18',
    category: 'Vehicles',
    price: 4500,
    stock: 8,
    image: '/img/batmobile.svg',
    description: 'Detailed die-cast 1:18 scale Batmobile replica with opening cockpit and rubber tires.'
  },
  {
    name: 'Captain America Vibranium Shield',
    category: 'Props',
    price: 3890,
    stock: 12,
    image: '/img/shield-america.svg',
    description: 'Full-scale 24-inch collector replica shield with metallic finish and adjustable leather straps.'
  },
  {
    name: 'Green Lantern Power Ring',
    category: 'Accessories',
    price: 1290,
    stock: 25,
    image: '/img/ring-lantern.svg',
    description: 'Glow-in-the-dark emerald alloy power ring in a display collector box.'
  },
  {
    name: 'Ant-Man Pym Tech Helmet',
    category: 'Helmets',
    price: 5200,
    stock: 5,
    image: '/img/ant-man.svg',
    description: 'Wearable electronic helmet featuring LED red visor lights and detailed weathering.'
  },
  {
    name: 'Iron Arc Reactor Core',
    category: 'Props',
    price: 2950,
    stock: 10,
    image: '/img/arc-reactor.svg',
    description: 'USB-powered illuminated Arc Reactor desk display with acrylic stand.'
  }
]

async function seedInitialData() {
  const productCount = await Product.countDocuments()
  if (productCount === 0) {
    await Product.insertMany(DEFAULT_PRODUCTS)
    console.log('Seeded default products into MongoDB')
  }

  const userCount = await User.countDocuments()
  if (userCount === 0) {
    await User.insertMany([
      {
        username: 'admin',
        passwordHash: hashPassword('admin123'),
        name: 'Administrator',
        email: 'admin@heroshop.local',
        role: 'admin',
        isApproved: true
      },
      {
        username: 'user',
        passwordHash: hashPassword('user123'),
        name: 'Demo Customer',
        email: 'user@heroshop.local',
        role: 'customer',
        isApproved: true
      }
    ])
    console.log('Seeded default users into MongoDB')
  }
}

function formatOrderForClient(orderDoc) {
  const obj = orderDoc.toJSON()
  const product = orderDoc.productId && typeof orderDoc.productId === 'object' ? orderDoc.productId : null
  const user = orderDoc.userId && typeof orderDoc.userId === 'object' ? orderDoc.userId : null
  const idStr = String(obj.id || '')

  return {
    id: idStr,
    orderNumber: `ORD-${idStr.slice(-6).toUpperCase()}`,
    userId: user ? user._id.toString() : String(obj.userId || ''),
    username: user ? user.username : '-',
    userEmail: user ? user.email || '' : '',
    productId: product ? product._id.toString() : String(obj.productId || ''),
    items: [
      {
        productId: product ? product._id.toString() : String(obj.productId || ''),
        name: product ? product.name : `สินค้า #${String(obj.productId || '').slice(-6)}`,
        image: product ? product.image : '',
        packLabel: obj.packLabel || '',
        isSub: Boolean(obj.isSub),
        price: obj.price,
        quantity: obj.quantity
      }
    ],
    total: obj.totalPrice != null ? obj.totalPrice : obj.price * obj.quantity,
    status: obj.status || 'pending',
    paymentStatus: obj.paymentStatus || 'unpaid',
    paidAt: obj.paidAt || null,
    trackingNumber: obj.trackingNumber || '',
    shippingCarrier: obj.shippingCarrier || '',
    shippingName: obj.shippingName || (user ? user.name || user.username : ''),
    shippingAddress: obj.shippingAddress || '-',
    shippingPhone: obj.shippingPhone || '-',
    createdAt: obj.createdAt
  }
}

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.name,
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  })
})

function prepareProductPayload(body) {
  const payload = { ...body }
  if (Array.isArray(payload.packs) && payload.packs.length > 0) {
    if (!payload.price) {
      payload.price = payload.packs[0].price
    }
    payload.stock = payload.packs.reduce((sum, pack) => sum + Number(pack.stock || 0), 0)
  }
  return payload
}

// Products
app.get(
  '/api/products',
  asyncHandler(async (req, res) => {
    const products = await Product.find({ isActive: { $ne: false } }).sort({ createdAt: 1 })
    res.json(products)
  })
)

app.get(
  '/api/products/:id',
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ ok: false, message: 'Product not found' })
    res.json(product)
  })
)

app.post(
  '/api/products',
  validate(productBodySchema),
  asyncHandler(async (req, res) => {
    const product = await Product.create(prepareProductPayload(req.validatedBody))
    res.status(201).json(product)
  })
)

app.put(
  '/api/products/:id',
  validate(productBodySchema),
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      prepareProductPayload(req.validatedBody),
      { new: true, runValidators: true }
    )
    if (!product) return res.status(404).json({ ok: false, message: 'Product not found' })
    res.json(product)
  })
)

app.delete(
  '/api/products/:id',
  asyncHandler(async (req, res) => {
    const deleted = await Product.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ ok: false, message: 'Product not found' })
    res.json({ ok: true })
  })
)

// Admin Products
app.get(
  '/api/admin/products',
  asyncHandler(async (req, res) => {
    const products = await Product.find().sort({ createdAt: -1 })
    res.json(products)
  })
)

app.post(
  '/api/admin/products',
  validate(productBodySchema),
  asyncHandler(async (req, res) => {
    const product = await Product.create(prepareProductPayload(req.validatedBody))
    res.status(201).json(product)
  })
)

app.put(
  '/api/admin/products/:id',
  validate(productBodySchema),
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      prepareProductPayload(req.validatedBody),
      { new: true, runValidators: true }
    )
    if (!product) return res.status(404).json({ ok: false, message: 'Product not found' })
    res.json(product)
  })
)

app.patch(
  '/api/admin/products/:id/status',
  validate(productStatusBodySchema),
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isActive: req.validatedBody.isActive },
      { new: true, runValidators: true }
    )
    if (!product) return res.status(404).json({ ok: false, message: 'Product not found' })
    res.json(product)
  })
)

app.patch(
  '/api/admin/products/:id/stock',
  validate(productStockBodySchema),
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ ok: false, message: 'Product not found' })

    const { stock, delta, packLabel, packs } = req.validatedBody

    if (Array.isArray(packs)) {
      product.packs = packs
      if (packs.length > 0) {
        product.stock = packs.reduce((sum, p) => sum + Number(p.stock || 0), 0)
      }
    } else if (packLabel && Array.isArray(product.packs) && product.packs.length > 0) {
      const targetPack = product.packs.find(p => p.label === packLabel)
      if (!targetPack) {
        return res.status(404).json({ ok: false, message: 'Pack not found' })
      }
      if (stock != null) {
        targetPack.stock = Math.max(0, stock)
      } else if (delta != null) {
        targetPack.stock = Math.max(0, Number(targetPack.stock || 0) + delta)
      }
      product.stock = product.packs.reduce((sum, p) => sum + Number(p.stock || 0), 0)
    } else {
      if (stock != null) {
        product.stock = Math.max(0, stock)
      } else if (delta != null) {
        product.stock = Math.max(0, Number(product.stock || 0) + delta)
      }
    }

    await product.save()
    res.json(product)
  })
)

// Auth
app.post(
  '/api/auth/login',
  validate(loginBodySchema),
  asyncHandler(async (req, res) => {
    const { username, password } = req.validatedBody
    const identifierRegex = new RegExp(`^${username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')
    const user = await User.findOne({
      $or: [{ username: identifierRegex }, { email: identifierRegex }]
    })

    const isValid =
      user &&
      ((user.passwordHash && verifyPassword(password, user.passwordHash)) ||
        (user.password && user.password === password))

    if (!isValid) {
      return res.status(401).json({ ok: false, message: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' })
    }
    if (user.isApproved === false) {
      return res.status(403).json({ ok: false, message: 'บัญชีนี้ยังไม่ได้รับการอนุมัติ' })
    }
    res.json({ ok: true, user: user.toJSON() })
  })
)

app.post(
  '/api/auth/register',
  validate(registerBodySchema),
  asyncHandler(async (req, res) => {
    const { username, password, name, email } = req.validatedBody
    const existing = await User.findOne({
      username: new RegExp(`^${username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')
    })
    if (existing) {
      return res.status(409).json({ ok: false, message: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว' })
    }

    const user = await User.create({
      username,
      passwordHash: hashPassword(password),
      name: name || username,
      email,
      role: 'customer',
      isApproved: true
    })
    res.status(201).json({ ok: true, user: user.toJSON() })
  })
)

// Orders
app.get(
  '/api/orders',
  asyncHandler(async (req, res) => {
    const filter = req.query.userId ? { userId: req.query.userId } : {}
    const orders = await Order.find(filter)
      .populate('productId', 'name image')
      .populate('userId', 'username name email')
      .sort({ createdAt: -1 })
    res.json(orders.map(formatOrderForClient))
  })
)

app.get(
  '/api/admin/orders',
  asyncHandler(async (req, res) => {
    const statusFilter = String(req.query.status || '').trim()
    const queryText = String(req.query.q || '').trim().toLowerCase()

    const filter = statusFilter && statusFilter !== 'all' ? { status: statusFilter } : {}
    const orders = await Order.find(filter)
      .populate('productId', 'name image')
      .populate('userId', 'username name email')
      .sort({ createdAt: -1 })

    let formatted = orders.map(formatOrderForClient)
    if (queryText) {
      formatted = formatted.filter(o => {
        return (
          o.id.toLowerCase().includes(queryText) ||
          o.orderNumber.toLowerCase().includes(queryText) ||
          (o.userEmail && o.userEmail.toLowerCase().includes(queryText)) ||
          (o.username && o.username.toLowerCase().includes(queryText)) ||
          (o.shippingName && o.shippingName.toLowerCase().includes(queryText))
        )
      })
    }

    res.json(formatted)
  })
)

app.post(
  '/api/orders',
  validate(createOrderBodySchema),
  asyncHandler(async (req, res) => {
    const decremented = []
    try {
      const { userId, shippingName, shippingAddress, shippingPhone, items } = req.validatedBody

      const rollbackStock = async () => {
        for (const prev of decremented) {
          if (prev.packLabel) {
            await Product.findOneAndUpdate(
              { _id: prev.product._id, 'packs.label': prev.packLabel },
              { $inc: { 'packs.$.stock': prev.qty } }
            ).catch(() => {})
          } else {
            await Product.findByIdAndUpdate(prev.product._id, { $inc: { stock: prev.qty } }).catch(() => {})
          }
        }
      }

      for (const item of items) {
        const qty = item.quantity
        const packLabel = item.packLabel || ''
        let product = null
        let usedPackLabel = ''

        if (packLabel) {
          // Atomic check-and-decrement on specific pack size
          product = await Product.findOneAndUpdate(
            {
              _id: item.productId,
              packs: { $elemMatch: { label: packLabel, stock: { $gte: qty } } }
            },
            { $inc: { 'packs.$.stock': -qty } },
            { new: true }
          )
          if (product) {
            usedPackLabel = packLabel
          }
        }

        if (!product && !packLabel) {
          product = await Product.findOneAndUpdate(
            { _id: item.productId, stock: { $gte: qty } },
            { $inc: { stock: -qty } },
            { new: true }
          )
        } else if (!product && packLabel) {
          // Fallback for legacy products without packs array
          product = await Product.findOneAndUpdate(
            { _id: item.productId, packs: { $size: 0 }, stock: { $gte: qty } },
            { $inc: { stock: -qty } },
            { new: true }
          )
        }

        if (!product) {
          await rollbackStock()
          return res.status(400).json({
            ok: false,
            message: `สินค้า "${item.name || 'สินค้า'}"${packLabel ? ` (${packLabel})` : ''} มีจำนวนไม่เพียงพอ`
          })
        }
        decremented.push({ product, qty, packLabel: usedPackLabel, isSub: Boolean(item.isSub) })
      }

      const createdOrders = []
      for (const { product, qty, packLabel, isSub } of decremented) {
        // Server always computes price & totalPrice from DB product/pack
        const matchedPack = packLabel ? product.packs.find(p => p.label === packLabel) : null
        const basePrice = matchedPack ? matchedPack.price : product.price
        const unitPrice = isSub ? Math.round(basePrice * 0.9) : basePrice

        const order = await Order.create({
          userId,
          productId: product._id,
          packLabel,
          isSub,
          price: unitPrice,
          quantity: qty,
          totalPrice: unitPrice * qty,
          status: 'pending',
          shippingName,
          shippingAddress,
          shippingPhone
        })
        createdOrders.push(order.toJSON())
      }

      res.status(201).json({ ok: true, order: createdOrders[0], orders: createdOrders })
    } catch (err) {
      for (const prev of decremented) {
        if (prev.packLabel) {
          await Product.findOneAndUpdate(
            { _id: prev.product._id, 'packs.label': prev.packLabel },
            { $inc: { 'packs.$.stock': prev.qty } }
          ).catch(() => {})
        } else {
          await Product.findByIdAndUpdate(prev.product._id, { $inc: { stock: prev.qty } }).catch(() => {})
        }
      }
      throw err
    }
  })
)

async function updateOrderStatusWithOptionalTx(orderId, payload) {
  const applyUpdate = async session => {
    const opts = session ? { session } : {}
    const order = await Order.findById(orderId, null, opts)
    if (!order) {
      const err = new Error('Order not found')
      err.status = 404
      throw err
    }

    const prevStatus = order.status || 'pending'
    const nextStatus = payload.status

    // Restore stock back into Product / packs.stock when transitioning to cancelled
    if (prevStatus !== 'cancelled' && nextStatus === 'cancelled') {
      if (order.packLabel) {
        const updatedPackProduct = await Product.findOneAndUpdate(
          { _id: order.productId, 'packs.label': order.packLabel },
          { $inc: { 'packs.$.stock': order.quantity, stock: order.quantity } },
          opts
        )
        if (!updatedPackProduct) {
          await Product.findByIdAndUpdate(order.productId, { $inc: { stock: order.quantity } }, opts)
        }
      } else {
        await Product.findByIdAndUpdate(order.productId, { $inc: { stock: order.quantity } }, opts)
      }
      order.cancelledAt = new Date()
    }

    if (payload.paymentVerified === true || nextStatus === 'paid') {
      order.paymentStatus = 'verified'
      order.paidAt = order.paidAt || new Date()
    }
    if (payload.trackingNumber !== undefined) {
      order.trackingNumber = payload.trackingNumber
    }
    if (payload.shippingCarrier !== undefined) {
      order.shippingCarrier = payload.shippingCarrier
    }
    order.status = nextStatus

    await order.save(opts)
    return order
  }

  const session = await mongoose.startSession()
  try {
    let updatedOrder = null
    await session.withTransaction(async () => {
      updatedOrder = await applyUpdate(session)
    })
    return updatedOrder
  } catch (err) {
    // Fallback for standalone MongoDB instances where replica-set transactions are unavailable
    const msg = String(err && err.message ? err.message : '')
    if (err.code === 20 || msg.includes('Transaction numbers are only allowed on a replica set')) {
      return applyUpdate(null)
    }
    throw err
  } finally {
    await session.endSession()
  }
}

const handleUpdateOrderStatus = asyncHandler(async (req, res) => {
  const updated = await updateOrderStatusWithOptionalTx(req.params.id, req.validatedBody)
  const populated = await Order.findById(updated._id)
    .populate('productId', 'name image')
    .populate('userId', 'username name email')
  res.json(formatOrderForClient(populated))
})

app.patch('/api/orders/:id/status', validate(orderStatusBodySchema), handleUpdateOrderStatus)
app.patch('/api/admin/orders/:id/status', validate(orderStatusBodySchema), handleUpdateOrderStatus)

// Admin Users (from users collection)
app.get(
  '/api/admin/users',
  asyncHandler(async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 })
    res.json(users.map(u => u.toJSON()))
  })
)

const handleUserApprove = asyncHandler(async (req, res) => {
  const nextApproved =
    typeof req.validatedBody.isApproved === 'boolean'
      ? req.validatedBody.isApproved
      : req.validatedBody.isApprove

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isApproved: nextApproved },
    { new: true, runValidators: true }
  )
  if (!user) return res.status(404).json({ ok: false, message: 'User not found' })
  res.json({ ok: true, user: user.toJSON() })
})

app.patch('/api/admin/users/:id/approve', validate(userApprovalBodySchema), handleUserApprove)
app.patch('/api/admin/users/:id/isApprove', validate(userApprovalBodySchema), handleUserApprove)

// Serve built Vue app if dist exists
const distPath = path.join(__dirname, '..', 'dist')
app.use(express.static(distPath))

// Global Error Middleware
app.use((err, req, res, next) => {
  console.error('[Server Error]', err)
  if (err.name === 'CastError') {
    return res.status(400).json({ ok: false, message: 'รูปแบบ ID ไม่ถูกต้อง' })
  }
  if (err.name === 'ValidationError') {
    return res.status(400).json({ ok: false, message: err.message })
  }
  res.status(err.status || 500).json({
    ok: false,
    message: err.message || 'เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์'
  })
})

async function start() {
  await mongoose.connect(MONGODB_URI)
  console.log('Connected to MongoDB:', MONGODB_URI)
  await seedInitialData()

  app.listen(PORT, () => {
    console.log(`API server running on http://localhost:${PORT}`)
  })
}

start().catch(err => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
