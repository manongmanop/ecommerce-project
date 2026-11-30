require('dotenv').config()
const path = require('path')
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const Product = require('./models/Product')
const User = require('./models/User')
const Order = require('./models/Order')
const { hashPassword, verifyPassword } = require('./utils/password')

const app = express()
const PORT = process.env.PORT || 3000
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/workshop01'

app.use(cors())
app.use(express.json())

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

  return {
    id: obj.id,
    userId: user ? user._id.toString() : String(obj.userId || ''),
    username: user ? user.username : '-',
    productId: product ? product._id.toString() : String(obj.productId || ''),
    items: [
      {
        productId: product ? product._id.toString() : String(obj.productId || ''),
        name: product ? product.name : `สินค้า #${String(obj.productId || '').slice(-6)}`,
        price: obj.price,
        quantity: obj.quantity
      }
    ],
    total: obj.totalPrice != null ? obj.totalPrice : obj.price * obj.quantity,
    status: obj.status || 'pending',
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

// Products
app.get('/api/products', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: 1 })
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) {
    res.status(400).json({ message: 'Invalid product ID' })
  }
})

app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      category: req.body.category || 'ทั่วไป',
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      image: req.body.image || '/img/arc-reactor.svg',
      description: req.body.description || ''
    })
    res.status(201).json(product)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

app.put('/api/products/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        category: req.body.category || 'ทั่วไป',
        price: Number(req.body.price),
        stock: Number(req.body.stock),
        image: req.body.image,
        description: req.body.description
      },
      { new: true, runValidators: true }
    )
    if (!product) return res.status(404).json({ message: 'Product not found' })
    res.json(product)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

app.delete('/api/products/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ message: 'Product not found' })
    res.json({ ok: true })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Auth
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body
    const user = await User.findOne({
      username: new RegExp(`^${String(username || '').trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')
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
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message })
  }
})

app.post('/api/auth/register', async (req, res) => {
  try {
    const cleanUsername = String(req.body.username || '').trim()
    const existing = await User.findOne({
      username: new RegExp(`^${cleanUsername.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i')
    })
    if (existing) {
      return res.status(409).json({ ok: false, message: 'ชื่อผู้ใช้นี้ถูกใช้งานแล้ว' })
    }

    const user = await User.create({
      username: cleanUsername,
      passwordHash: hashPassword(req.body.password),
      name: String(req.body.name || cleanUsername).trim(),
      email: String(req.body.email || '').trim(),
      role: 'customer',
      isApproved: true
    })
    res.status(201).json({ ok: true, user: user.toJSON() })
  } catch (err) {
    res.status(400).json({ ok: false, message: err.message })
  }
})

// Orders
app.get('/api/orders', async (req, res) => {
  try {
    const filter = req.query.userId ? { userId: req.query.userId } : {}
    const orders = await Order.find(filter)
      .populate('productId', 'name image')
      .populate('userId', 'username name')
      .sort({ createdAt: -1 })
    res.json(orders.map(formatOrderForClient))
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

app.post('/api/orders', async (req, res) => {
  try {
    const { userId, shippingName, shippingAddress, shippingPhone, items } = req.body
    if (!userId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ ok: false, message: 'ข้อมูลคำสั่งซื้อไม่ครบถ้วน' })
    }

    const verifiedItems = []
    for (const item of items) {
      const product = await Product.findById(item.productId)
      const qty = Math.max(1, Number(item.quantity) || 1)
      if (!product || product.stock < qty) {
        return res.status(400).json({
          ok: false,
          message: `สินค้า "${item.name || 'สินค้า'}" มีจำนวนไม่เพียงพอ`
        })
      }
      verifiedItems.push({ product, qty })
    }

    const createdOrders = []
    for (const { product, qty } of verifiedItems) {
      await Product.findByIdAndUpdate(product._id, { $inc: { stock: -qty } })
      const order = await Order.create({
        userId,
        productId: product._id,
        price: product.price,
        quantity: qty,
        totalPrice: product.price * qty,
        status: 'pending',
        shippingName,
        shippingAddress,
        shippingPhone
      })
      createdOrders.push(order.toJSON())
    }

    res.status(201).json({ ok: true, order: createdOrders[0], orders: createdOrders })
  } catch (err) {
    res.status(500).json({ ok: false, message: err.message })
  }
})

app.patch('/api/orders/:id/status', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    )
    if (!order) return res.status(404).json({ message: 'Order not found' })
    res.json(order)
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

// Serve built Vue app if dist exists
const distPath = path.join(__dirname, '..', 'dist')
app.use(express.static(distPath))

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
