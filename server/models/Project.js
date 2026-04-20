import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['mobile-app', 'website', 'web-app'], required: true },
  techStack: [String],
  imageUrl: String,
  liveUrl: String,
  featured: { type: Boolean, default: false },
}, { timestamps: true })

export default mongoose.model('Project', projectSchema)
