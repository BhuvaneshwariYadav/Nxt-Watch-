import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'

import NextWatchContext from '../../context/NextWatchContext'
import Menu from '../Menu'
import Header from '../Header'
import './index.css'

const views = {
  loading: 'LOADING',
  success: 'SUCCESS',
  fail: 'FAIL',
  empty: 'EMPTY',
}

class Gaming extends Component {
  state = {list: [], displayView: views.loading}

  componentDidMount() {
    this.callApi()
  }

  callApi = async () => {
    this.setState({displayView: views.loading})
    const key = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${key}`,
      },
    }
    const res = await fetch('https://apis.ccbp.in/videos/gaming', options)
    if (res.ok) {
      const data = await res.json()
      const list = data.videos
      if (list.length === 0) this.setState({displayView: views.empty})
      else {
        const updatedList = list.map(item => ({
          id: item.id,
          title: item.title,
          thumbnailUrl: item.thumbnail_url,
          viewCount: item.view_count,
        }))
        this.setState({displayView: views.success, list: updatedList})
      }
    } else {
      this.setState({displayView: views.fail})
    }
  }

  renderItems = isLightTheme => {
    const {displayView} = this.state
    switch (displayView) {
      case views.loading:
        return this.loading()
      case views.success:
        return this.success()
      case views.fail:
        return this.fail(isLightTheme)
      case views.empty:
        return this.empty()
      default:
        return null
    }
  }

  success = () => {
    const {list} = this.state
    return (
      <div className="gaming-content">
        <div className="gaming-header">
          <h1 className="gaming-title">Gaming</h1>
        </div>
        <ul className="gaming-video-list">
          {list.map(({id, title, thumbnailUrl, viewCount}) => (
            <li className="gaming-video-item" key={id}>
              <Link to={`/videos/${id}`} className="gaming-video-link">
                <img
                  src={thumbnailUrl}
                  alt="video thumbnail"
                  className="gaming-thumbnail"
                />
                <p className="gaming-video-title">{title}</p>
                <p className="gaming-video-views">
                  {viewCount} Watching Worldwide
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  empty = () => (
    <div className="message-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
        className="message-image"
      />
      <h1 className="message-heading">No Search results found</h1>
      <p className="message-text">
        Try different key words or remove search filter
      </p>
      <button type="button" className="retry-button" onClick={this.retry}>
        Retry
      </button>
    </div>
  )

  retry = () => {
    this.callApi()
  }

  fail = isLightTheme => (
    <div className="message-container">
      <img
        src={
          isLightTheme
            ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
        }
        alt="failure view"
        className="message-image"
      />
      <h1 className="message-heading">Oops! Something Went Wrong</h1>
      <p className="message-text">We are having some trouble...</p>
      <button type="button" className="retry-button" onClick={this.retry}>
        Retry
      </button>
    </div>
  )

  loading = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  render() {
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isLightTheme} = value
          const themeClass = isLightTheme ? 'light-theme' : 'dark-theme'
          return (
            <div className={`app-container ${themeClass}`}>
              <Header />
              <div className="main-body">
                <Menu />
                <div
                  data-testid="gaming"
                  className={`gaming-body ${themeClass}`}
                >
                  {this.renderItems(isLightTheme)}
                </div>
              </div>
            </div>
          )
        }}
      </NextWatchContext.Consumer>
    )
  }
}
export default Gaming
