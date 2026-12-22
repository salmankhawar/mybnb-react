import Booking from '../components/Booking'
import Nav from '../components/Nav'
import Reviews from '../components/Reviews'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
const API_URL = process.env.REACT_APP_API_URL


export default function House() {
  let {id} = useParams()
  const [house, setHouse] = useState({})
  const [clickedImage, setImage] = useState('')
  async function getHouse() {
    let houseData = await axios.get (`${API_URL}/houses/${id}`)
    setHouse(houseData.data)
    setImage((houseData.data.photos || [])[0])
  }
  useEffect(() => {getHouse()}, [])


  return (
    <>
      <Nav />
      <div>
        <div className="container py-4">
          {/* Grid */} 
          <div className="row row-cols-1 row-cols-lg-2 g-3">
            {/* Row */}
            <div className="col">
              {/* Column 1 */}
              <img src={clickedImage} alt={house.title} className="img-fluid rounded house-main-photo" style={{ width: '100%', objectFit: 'cover' }} />
            </div>
            <div className="col">
              {/* Column 2 */}
              <div>
                {/* Grid 2 Gallery */}
                <div className="row row-cols-3 g-2">
                  {/* Gallery has 3 columns */}
                  {house.photos ? house.photos.map((element, i) => (
                    <div className="col" key={i} onClick={e =>(setImage(element))} style={{ cursor: 'pointer' }}>
                      <img src={element} alt="" className="img-fluid rounded" style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', outline: element === clickedImage ? '3px solid #198754' : 'none' }} />
                    </div>
                  )) : null }
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className="row row-cols-1 row-cols-lg-2 g-4">
            <div className="col">
              <h2 className="h4">{house.title}</h2>
              <span>
                <i className="fa-solid fa-location-dot" /> {house.location} - {house.rooms} Rooms
              </span>
              <div className="d-flex align-items-center gap-3 my-3">
                {house.host && house.host.avatar && <img src={house.host.avatar} alt="" className="rounded-circle flex-shrink-0" width={56} height={56} style={{ width: 56, height: 56, objectFit: 'cover' }} />}
                <span>Hosted by {house.host ? house.host.name : null}</span>
              </div>
              <p>
                {house.description}
              </p>
              <h5 className="mt-4">{house.reviews || 0} {house.reviews === 1 ? 'Review' : 'Reviews'}</h5>
              <Reviews API_URL={API_URL} onChange={getHouse} />
            </div>
            <Booking house={house} API_URL={API_URL} />
          </div>
        </div>
      </div>
    </>
  )
}
