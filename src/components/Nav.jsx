import { Link } from 'react-router-dom'
import axios from 'axios'
axios.defaults.withCredentials = true
import { useState, useEffect } from 'react'
const API_URL = process.env.REACT_APP_API_URL

export default function Nav() {
  const [login, setLogin] = useState()
  const [user, setUser] = useState({})
  async function getUser() {
    let userData = await axios.get(`${API_URL}/profile`)
    if (userData.data._id) { 
      setUser(userData.data) 
      setLogin(true) 
    } else { 
      setLogin(false)}
  }
  async function logOut() {
    let logout = await axios.get(`${API_URL}/logout`)
    setLogin(false)
  }
  useEffect(() => {getUser()}, [])
 

  return (
    <div className="container">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 py-2">
        <div>
          <Link to="/"><img src="/images/logo-mybnb.png" alt="MyBnB" style={{ height: 56, width: 'auto', maxWidth: '100%' }} /></Link>
        </div>
        { login ?
          <div className="d-flex flex-wrap gap-2 justify-content-end">
            <Link to="/profile">
              <button  className="btn btn-outline-dark">
                {user.name}
              </button>
            </Link>
            <button type='button' onClick ={logOut} className="btn btn-outline-dark">
            Logout
            </button>
          </div> :
          <div className="d-flex flex-wrap gap-2 justify-content-end">
            <Link to="/login"><button  className="btn btn-outline-dark">Login</button></Link>
            <Link to="/signup"><button  className="btn btn-outline-dark">Sign Up</button></Link>
          </div>}
      </div>
    </div>
  )
}
