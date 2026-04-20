export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
export const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999'

export const SERVICES = [
  { id: 1, title: 'Mobile Apps', desc: 'Android, iOS & cross-platform apps built with React Native or Flutter.', icon: '📱' },
  { id: 2, title: 'Websites', desc: 'Fast, beautiful, SEO-ready websites for businesses of all sizes.', icon: '🌐' },
  { id: 3, title: 'Web Apps', desc: 'Full-stack web applications with powerful backend & clean UI.', icon: '💻' },
]

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]
