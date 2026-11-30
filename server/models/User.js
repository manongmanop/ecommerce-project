const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String },
    passwordHash: { type: String },
    name: { type: String, trim: true },
    email: { type: String, required: true, trim: true },
    role: { type: String, default: 'customer' },
    isApproved: { type: Boolean, default: true }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id.toString()
        ret.name = ret.name || ret.username
        delete ret._id
        delete ret.__v
        delete ret.password
        delete ret.passwordHash
        return ret
      }
    }
  }
)

module.exports = mongoose.model('User', userSchema)
