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

class Trending extends Component {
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
    const res = await fetch('https://apis.ccbp.in/videos/trending', options)
    if (res.ok) {
      const data = await res.json()
      const list = data.videos
      if (list.length === 0) this.setState({displayView: views.empty})
      else {
        const updatedList = list.map(item => ({
          id: item.id,
          title: item.title,
          thumbnailUrl: item.thumbnail_url,
          channel: {
            name: item.channel.name,
            profileImageUrl: item.channel.profile_image_url,
          },
          viewCount: item.view_count,
          publishedAt: item.published_at,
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

  loading = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  success = () => {
    const {list} = this.state
    return (
      <div className="trending-container">
        <h1 className="trending-heading">Trending</h1>
        <ul className="trending-videos-list">
          {list.map(item => {
            const {id, title, thumbnailUrl, channel, viewCount, publishedAt} =
              item
            const {name} = channel
            return (
              <li key={id}>
                <Link to={`/videos/${id}`} className="trending-video-item">
                  <img
                    src={thumbnailUrl}
                    alt="video thumbnail"
                    className="trending-video-thumbnail"
                  />
                  <div className="trending-video-details">
                    <p className="trending-video-title">{title}</p>
                    <p className="trending-video-channel">{name}</p>
                    <p className="trending-video-meta">
                      {viewCount} views • {publishedAt}
                    </p>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    )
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

  render() {
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isLightTheme} = value
          const themeClass = isLightTheme ? 'light-theme' : 'dark-theme'
          return (
            <div
              data-testid="trending"
              className={`app-container ${themeClass}`}
            >
              <Header />
              <div className="main-body">
                <Menu />
                <div className="trending-main-content">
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

export default Trending
