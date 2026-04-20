import express from 'express'
import Contact from '../models/Contact.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

// POST /api/contact — submit inquiry
router.post('/', async (req, res) => {
  try {
    const contact = await Contact.create(req.body)
    res.status(201).json({ success: true, message: 'Message sent!', data: contact })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
})

// GET /api/contact — admin only
router.get('/', protect, async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 })
  res.json({ success: true, data: contacts })
})

export default router
