import {Component} from 'react'
import {Link} from 'react-router-dom'
import {IoIosClose} from 'react-icons/io'
import {FaSearch} from 'react-icons/fa'
import {BsDot} from 'react-icons/bs'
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

const Video = props => {
  const {details} = props
  const {id, title, thumbnailUrl, channel, viewCount, publishedAt} = details
  const {name, profileImageUrl} = channel
  return (
    <li className="video-item">
      <Link to={`/videos/${id}`}>
        <img src={thumbnailUrl} alt="video thumbnail" className="thumbnail" />
        <div className="channel-info">
          <img
            src={profileImageUrl}
            alt="channel logo"
            className="channel-logo"
          />
          <div className="video-details">
            <p className="video-title">{title}</p>
            <p className="channel-name">{name}</p>
            <div className="views-and-time">
              <p>{viewCount}</p>
              <BsDot />
              <p>{publishedAt}</p>
            </div>
          </div>
        </div>
      </Link>
    </li>
  )
}

class Home extends Component {
  state = {
    displayBanner: true,
    inputText: '',
    searchText: '',
    displayView: views.loading,
    list: [],
  }

  componentDidMount() {
    this.setState({displayView: views.loading})
    this.callApi()
  }

  callApi = async () => {
    this.setState({displayView: views.loading})
    const {searchText} = this.state
    const key = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${key}`,
      },
    }
    const res = await fetch(
      `https://apis.ccbp.in/videos/all?search=${searchText}`,
      options,
    )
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

  closeBanner = () => {
    this.setState({displayBanner: false})
  }

  changeInput = e => {
    this.setState({inputText: e.target.value})
  }

  search = () => {
    const {inputText} = this.state
    this.setState({searchText: inputText}, this.callApi)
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
      <ul className="video-list">
        {list.map(i => (
          <Video details={i} key={i.id} />
        ))}
      </ul>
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
      <p className="message-text">We are having some trouble</p>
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
    this.setState({searchText: ''}, this.callApi)
  }

  render() {
    const {displayBanner, inputText} = this.state
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {isLightTheme} = value
          return (
            <div
              data-testid="home"
              className={`home-container ${isLightTheme ? 'light' : 'dark'}`}
              style={{
                backgroundColor: isLightTheme ? '#f9f9f9' : '#181818',
                color: isLightTheme ? '#000000' : '#ffffff',
              }}
            >
              <Header />
              <div className="main-content">
                <Menu />
                <div className="content-area">
                  {displayBanner && (
                    <div
                      className="banner"
                      data-testid="banner"
                      style={{
                        backgroundImage:
                          "url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png')",
                        backgroundSize: 'cover',
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'center',
                      }}
                    >
                      <div className="banner-left">
                        <img
                          src={
                            isLightTheme
                              ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
                              : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
                          }
                          alt="nxt watch logo"
                          className="banner-logo"
                        />
                        <p className="banner-text">Buy Nxt Watch Premium</p>
                        <button type="button" className="banner-button">
                          GET IT NOW
                        </button>
                      </div>
                      <button
                        onClick={this.closeBanner}
                        data-testid="close"
                        className="close-button"
                        type="button"
                      >
                        <IoIosClose />
                      </button>
                    </div>
                  )}
                  <div className="search-bar-container">
                    <input
                      type="search"
                      onChange={this.changeInput}
                      value={inputText}
                      className="search-input"
                    />
                    <button
                      onClick={this.search}
                      className="search-button"
                      data-testid="searchButton"
                      type="button"
                    >
                      <FaSearch />
                    </button>
                  </div>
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

export default Home
