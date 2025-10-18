import React, { useState } from 'react'
import { CATEGORIES } from '../lib/opentdb.js'

export default function Home({ onReady, setApiError }) {
  const [form, setForm] = useState({ name: '', category: '', difficulty: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const update = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'First name is required.'
    if (!form.category) e.category = 'Please choose a category.'
    if (!form.difficulty) e.difficulty = 'Please choose a difficulty.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError?.(null)
    if (!validate()) return
    setLoading(true)
    try {
      onReady({ name: form.name.trim(), category: form.category, difficulty: form.difficulty })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p className="hint">
        Welcome! Pick a category and difficulty, enter your first name, and press <strong>Start Game</strong>.
      </p>

      <div className="grid grid-2">
        <div>
          <label htmlFor="name">First Name</label>
          <input id="name" type="text" value={form.name} onChange={update('name')} placeholder="e.g., Sam" />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div>
          <label htmlFor="category">Category</label>
          <select id="category" value={form.category} onChange={update('category')}>
            <option value="">-- Choose a Category --</option>
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {errors.category && <div className="error">{errors.category}</div>}
        </div>
      </div>

      <div className="grid" style={{ marginTop: 12 }}>
        <div>
          <label htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" value={form.difficulty} onChange={update('difficulty')}>
            <option value="">-- Choose Difficulty --</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          {errors.difficulty && <div className="error">{errors.difficulty}</div>}
        </div>
      </div>

      <div className="btn-row" style={{ marginTop: 16 }}>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Loading…' : 'Start Game'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => setForm({ name: '', category: '', difficulty: '' })} disabled={loading}>
          Reset
        </button>
      </div>
    </form>
  )
}
