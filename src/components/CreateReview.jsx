import axios from 'axios'
import { useState } from 'react'
import { useParams } from 'react-router-dom'

export default function CreateReview({ API_URL, onCreated }) {
  const [newRating, setRating] = useState(0)
  const [message, setMessage] = useState('')
  let { id } = useParams()

  async function submit(e) {
    e.preventDefault()
    if (!newRating) return setMessage('Pick thumbs up or thumbs down first.')
    let post
    try {
      post = await axios.post(`${API_URL}/reviews`, {
        house: id,
        description: e.target.description.value,
        rating: newRating,
      })
    } catch (err) {
      if (err.response && err.response.status === 403) return setMessage('Hosts can\'t review their own listing.')
      return setMessage('Something went wrong. Please try again.')
    }
    if (post.data === 'not authorized') return setMessage('Log in to leave a review.')
    if (post.data === 'own listing') return setMessage('Hosts can\'t review their own listing.')
    e.target.reset()
    setRating(0)
    setMessage('Thanks for your review!')
    onCreated && onCreated()
  }

  const thumb = (value, icon, color) => (
    <button
      type="button"
      className={`btn btn-sm ${newRating === value ? 'btn-light border' : 'btn-link'}`}
      onClick={() => setRating(value)}
      aria-label={value === 1 ? 'Thumbs up' : 'Thumbs down'}
    >
      <i className={`fa-sharp fa-solid ${icon}`} style={{ color }} />
    </button>
  )

  return (
    <form onSubmit={submit} className="card p-3 my-3">
      <label className="form-label">Leave a review</label>
      <textarea className="form-control mb-2" name="description" rows={4} required />
      <div className="d-flex align-items-center gap-2">
        {thumb(1, 'fa-thumbs-up', 'darkgreen')}
        {thumb(-1, 'fa-thumbs-down', '#dc2909')}
        <button className="btn btn-success ms-auto">Submit</button>
      </div>
      {message && <small className="text-muted mt-2">{message}</small>}
    </form>
  )
}
