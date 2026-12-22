import Nav from '../components/Nav'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
axios.defaults.withCredentials = true

const API_URL = process.env.REACT_APP_API_URL
const LOCATIONS = ['Koh Phangan', 'Koh Samui', 'Bali']

export default function EditHouse() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [house, setHouse] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    axios.get(`${API_URL}/houses/${id}`).then((res) => setHouse(res.data))
  }, [id])

  async function save(e) {
    e.preventDefault()
    const f = e.target
    const photos = Array.from(f.querySelectorAll('input[name=photo]'))
      .map((input) => input.value.trim())
      .filter(Boolean)
    const res = await axios.patch(`${API_URL}/houses/${id}`, {
      title: f.title.value,
      description: f.description.value,
      rooms: Number(f.rooms.value),
      location: f.location.value,
      price: Number(f.price.value),
      photos,
    })
    if (res.data && res.data._id) {
      navigate(`/house/${id}`)
    } else {
      setMessage('Only the host of this listing can edit it. Please log in.')
    }
  }

  async function remove() {
    if (!window.confirm('Delete this listing? This cannot be undone.')) return
    const res = await axios.delete(`${API_URL}/houses/${id}`)
    if (res.data && res.data.deleted) {
      navigate('/profile')
    } else {
      setMessage('Only the host of this listing can delete it.')
    }
  }

  if (!house) {
    return (
      <>
        <Nav />
        <div className="container py-5 text-muted">Loading...</div>
      </>
    )
  }

  const photoSlots = [...(house.photos || []), ...Array(9).fill('')].slice(0, 9)

  return (
    <>
      <Nav />
      <div className="container py-4" style={{ maxWidth: 720 }}>
        <h1 className="h3 mb-4">Edit listing</h1>
        {message && <div className="alert alert-warning">{message}</div>}
        <form onSubmit={save} className="d-grid gap-3">
          <div>
            <label className="form-label">Short title</label>
            <input name="title" className="form-control" defaultValue={house.title} required />
          </div>
          <div>
            <label className="form-label">Description</label>
            <textarea name="description" rows={6} className="form-control" defaultValue={house.description} required />
          </div>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Rooms</label>
              <input name="rooms" type="number" min="1" className="form-control" defaultValue={house.rooms} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Location</label>
              <select name="location" className="form-select" defaultValue={house.location}>
                {[...new Set([house.location, ...LOCATIONS])].map((l) => (
                  <option key={l}>{l}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Price per night (USD)</label>
              <input name="price" type="number" min="1" className="form-control" defaultValue={house.price} required />
            </div>
          </div>
          <div>
            <label className="form-label">Photo links (up to 9)</label>
            {photoSlots.map((p, i) => (
              <input key={i} name="photo" type="url" className="form-control mb-2" placeholder="https://..." defaultValue={p} />
            ))}
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-success">Save changes</button>
            <button type="button" className="btn btn-outline-danger" onClick={remove}>
              Delete listing
            </button>
          </div>
        </form>
      </div>
    </>
  )
}
