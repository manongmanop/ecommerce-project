const mongoose = require('mongoose')

const packSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 }
  },
  { _id: false }
)

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'ทั่วไป', trim: true },
    petType: { type: String, default: '', trim: true },
    ageStage: { type: String, default: '', trim: true },
    formula: { type: String, default: '', trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    packs: { type: [packSchema], default: [] },
    nutrition: {
      protein: { type: String, default: '28%' },
      fat: { type: String, default: '14%' },
      fiber: { type: String, default: '4%' },
      moisture: { type: String, default: '10%' }
    },
    image: { type: String, default: '/img/arc-reactor.svg', trim: true },
    description: { type: String, default: '', trim: true },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id.toString()
        ret.category = ret.category || 'ทั่วไป'
        ret.isActive = ret.isActive !== false
        delete ret._id
        delete ret.__v
        return ret
      }
    }
  }
)

module.exports = mongoose.model('Product', productSchema)
