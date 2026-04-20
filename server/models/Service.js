import mongoose from 'mongoose'

const serviceSchema = new mongoose.Schema({
  title: String,
  description: String,
  features: [String],
  startingPrice: Number,
  icon: String,
  popular: { type: Boolean, default: false },
}, { timestamps: true })

export default mongoose.model('Service', serviceSchema)
