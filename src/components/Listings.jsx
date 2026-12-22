import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import { useState, useEffect } from 'react'
axios.defaults.withCredentials = true

export default function Listings({userInfo, API_URL}) {
  const [user, setUser] = useState(userInfo)
  const [houses, setHouses] = useState([])
  async function getListings() {
    if (userInfo) {
      let housesData = await axios.get(`${API_URL}/houses?user=${user._id}`)
      setHouses(housesData.data)
    }
  }
  useEffect(() => {getListings()}, [user])
  useEffect(() => {
    setUser(userInfo)
  })

  return (
    <div className="col cols-9">
      <h5>My Listings</h5>
      <Link to="/housecreate">
        <button className="btn btn-success">
        List a House
        </button>
      </Link>
      <div>
        {Array.isArray(houses) && houses.length > 0 ? (
          houses.map((element, i) => (
            <div key={i} className="card mb-3" style={{ maxWidth: 540 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={element.photos[0]}
                    className="img-fluid rounded-start"
                    style={{ height: '100%', objectFit: 'cover' }}
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">{element.title}</h5>
                    <span className="card-text">
                      {element.rooms} Rooms - ${element.price}/night
                    </span>
                    <p className="card-text">{element.description}</p>
                    <p className="card-text">
                      <small className="text-muted">
                        Last updated {new Date(element.updated).toLocaleDateString('en-GB')}
                      </small>
                    </p>
                    <Link to={`/edithouse/${element._id}`} className="btn btn-outline-secondary me-2">
                      Edit
                    </Link>
                    <Link to={`/house/${element._id}`} className="btn btn-outline-success">
                      View
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="card">
            <span>You don't have any houses listed</span>
          </div>
        )}
      </div>
    </div>
  )
}
