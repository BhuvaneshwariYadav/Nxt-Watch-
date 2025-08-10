import {Link, withRouter} from 'react-router-dom'
import {AiFillHome, AiOutlineFire} from 'react-icons/ai'
import {SiYoutubegaming} from 'react-icons/si'
import {MdPlaylistAdd} from 'react-icons/md'

import NextWatchContext from '../../context/NextWatchContext'

import './index.css' // We'll create this CSS file next

const Menu = props => {
  const {location} = props
  const {pathname} = location

  return (
    <NextWatchContext.Consumer>
      {value => {
        const {isLightTheme} = value
        return (
          <div
            className={`sidebar-container ${isLightTheme ? 'light' : 'dark'}`}
          >
            <ul className="nav-list">
              <li
                className={`nav-item ${pathname === '/' ? 'active' : ''} ${
                  isLightTheme ? 'light' : 'dark'
                }`}
              >
                <Link to="/">
                  <AiFillHome className="icon" />
                  Home
                </Link>
              </li>
              <li
                className={`nav-item ${
                  pathname === '/trending' ? 'active' : ''
                } ${isLightTheme ? 'light' : 'dark'}`}
              >
                <Link to="/trending">
                  <AiOutlineFire className="icon" />
                  Trending
                </Link>
              </li>
              <li
                className={`nav-item ${
                  pathname === '/gaming' ? 'active' : ''
                } ${isLightTheme ? 'light' : 'dark'}`}
              >
                <Link to="/gaming">
                  <SiYoutubegaming className="icon" />
                  Gaming
                </Link>
              </li>
              <li
                className={`nav-item ${
                  pathname === '/saved-videos' ? 'active' : ''
                } ${isLightTheme ? 'light' : 'dark'}`}
              >
                <Link to="/saved-videos">
                  <MdPlaylistAdd className="icon" />
                  Saved Videos
                </Link>
              </li>
            </ul>
            <div
              className={`contact-container ${isLightTheme ? 'light' : 'dark'}`}
            >
              <p>CONTACT US</p>
              <div className="social-icons">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                  alt="facebook logo"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
                  alt="twitter logo"
                />
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
                  alt="linked in logo"
                />
              </div>
              <p>Enjoy! Now to see your channels and recommendations!</p>
            </div>
          </div>
        )
      }}
    </NextWatchContext.Consumer>
  )
}

export default withRouter(Menu)
