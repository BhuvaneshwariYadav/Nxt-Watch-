import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaMoon, FaSun} from 'react-icons/fa'
import Popup from 'reactjs-popup'

import NextWatchContext from '../../context/NextWatchContext'
import './index.css'

const Header = props => {
  const logout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <NextWatchContext.Consumer>
      {value => {
        const {isLightTheme, changeTheme} = value
        const themeClass = isLightTheme ? 'light' : 'dark'
        return (
          <header className={`header-container ${themeClass}`}>
            <Link to="/">
              <img
                className="logo"
                src={
                  isLightTheme
                    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                }
                alt="website logo"
              />
            </Link>
            <div className="actions-container">
              <button
                type="button"
                onClick={changeTheme}
                className={`icon-button ${themeClass}`}
                aria-label="Toggle Theme"
                data-testid="theme"
              >
                {isLightTheme ? <FaMoon /> : <FaSun />}
              </button>
              <img
                className="profile-image"
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                alt="profile"
              />
              <Popup
                modal
                trigger={
                  <button
                    type="button"
                    className={`logout-button ${themeClass}`}
                  >
                    Logout
                  </button>
                }
              >
                {close => (
                  <div className={`popup-content ${themeClass}`}>
                    <p className="popup-message">
                      Are you sure, you want to logout
                    </p>
                    <div className="popup-buttons">
                      <button
                        type="button"
                        className="trigger-button cancel-button"
                        onClick={() => close()}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="trigger-button confirm-button"
                        onClick={() => {
                          logout()
                          close()
                        }}
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                )}
              </Popup>
            </div>
          </header>
        )
      }}
    </NextWatchContext.Consumer>
  )
}

export default withRouter(Header)
