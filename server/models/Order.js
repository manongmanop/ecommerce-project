const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    packLabel: { type: String, default: '', trim: true },
    isSub: { type: Boolean, default: false },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true, min: 0 },
    status: { type: String, default: 'pending' },
    paymentStatus: { type: String, default: 'unpaid', enum: ['unpaid', 'verified'] },
    paidAt: { type: Date },
    trackingNumber: { type: String, default: '', trim: true },
    shippingCarrier: { type: String, default: '', trim: true },
    cancelledAt: { type: Date },
    shippingName: { type: String, trim: true },
    shippingAddress: { type: String, trim: true },
    shippingPhone: { type: String, trim: true }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id.toString()
        delete ret._id
        delete ret.__v
        return ret
      }
    }
  }
)

module.exports = mongoose.model('Order', orderSchema)
