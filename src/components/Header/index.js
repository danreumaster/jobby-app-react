import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillHome} from 'react-icons/ai'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <div className="nav-container">
      <nav className="nav-bar-sm">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-nav-logo"
          />
        </Link>
        <ul className="nav-link-list">
          <li>
            <Link className="link-style" to="/">
              <AiFillHome className="nav-link-logo" />
            </Link>
          </li>
          <li>
            <Link className="link-style" to="/jobs">
              <BsFillBriefcaseFill className="nav-link-logo" />
            </Link>
          </li>
          <li>
            <button
              type="button"
              onClick={onClickLogout}
              className="nav-logout-btn"
            >
              <FiLogOut className="nav-link-logo" />
            </button>
          </li>
        </ul>
      </nav>
      <nav className="nav-bar-md">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-nav-logo"
          />
        </Link>
        <ul className="nav-link-list">
          <li>
            <Link className="link-style" to="/">
              Home
            </Link>
            <Link className="link-style" to="/jobs">
              Jobs
            </Link>
          </li>
        </ul>
        <button
          type="button"
          onClick={onClickLogout}
          className="nav-logout-btn"
        >
          Logout
        </button>
      </nav>
    </div>
  )
}

export default withRouter(Header)
