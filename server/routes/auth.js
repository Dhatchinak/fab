import express from 'express'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const router = express.Router()

// Single admin login (no DB needed for now)
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: 'Invalid credentials' })
  }
  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.json({ success: true, token })
})

export default router
