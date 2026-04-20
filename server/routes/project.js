import express from 'express'
import Project from '../models/Project.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (req, res) => {
  const { category } = req.query
  const filter = category ? { category } : {}
  const projects = await Project.find(filter).sort({ createdAt: -1 })
  res.json({ success: true, data: projects })
})

router.post('/', protect, async (req, res) => {
  const project = await Project.create(req.body)
  res.status(201).json({ success: true, data: project })
})

router.delete('/:id', protect, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id)
  res.json({ success: true, message: 'Project deleted' })
})

export default router
