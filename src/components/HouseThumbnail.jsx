import { Link } from 'react-router-dom'

const FALLBACK =
  'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=60&auto=format&fit=crop'

export default function HouseThumbnail({ house }) {
  return (
    <div className="col mb-4">
      <div className="card h-100 shadow-sm border-0">
        <Link to={`/house/${house._id}`} className="text-decoration-none text-black">
          <img
            src={(house.photos && house.photos.find(Boolean)) || FALLBACK}
            onError={(e) => (e.currentTarget.src = FALLBACK)}
            className="card-img-top"
            style={{ height: 200, objectFit: 'cover' }}
            alt={house.title}
          />
          <div className="card-body">
            <small className="text-muted">
              <i className="fa-sharp fa-solid fa-location-dot" /> {house.location} · {house.rooms}{' '}
              {house.rooms === 1 ? 'room' : 'rooms'}
            </small>
            <h5 className="card-title mt-1 mb-2">{house.title}</h5>
            <div className="d-flex justify-content-between align-items-center">
              <small>
                {house.rating === 1 && <i className="fa-sharp fa-solid fa-thumbs-up" style={{ color: 'darkgreen' }} />}
                {house.rating === -1 && <i className="fa-sharp fa-solid fa-thumbs-down" style={{ color: '#dc2909' }} />}{' '}
                {house.reviews || 0} {house.reviews === 1 ? 'review' : 'reviews'}
              </small>
              <strong>${house.price}/night</strong>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
