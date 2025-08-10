import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'

import NextWatchContext from '../../context/NextWatchContext'
import Menu from '../Menu'
import Header from '../Header'
import './index.css'

const views = {
  loading: 'LOADING',
  success: 'SUCCESS',
  fail: 'FAIL',
}

const status = {
  active: true,
  inactive: false,
}

class VideoItemDetails extends Component {
  state = {
    data: [],
    displayView: views.loading,
    save: status.inactive,
    like: status.inactive,
    dislike: status.inactive,
  }

  componentDidMount() {
    this.callApi()
  }

  callApi = async () => {
    this.setState({displayView: views.loading})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const key = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${key}`,
      },
    }
    const res = await fetch(`https://apis.ccbp.in/videos/${id}`, options)
    if (res.ok) {
      const obj = await res.json()
      const data = obj.video_details
      const updatedData = {
        id: data.id,
        title: data.title,
        videoUrl: data.video_url,
        thumbnailUrl: data.thumbnail_url,
        channel: {
          name: data.channel.name,
          profileImageUrl: data.channel.profile_image_url,
          subscriberCount: data.channel.subscriber_count,
        },
        viewCount: data.view_count,
        publishedAt: data.published_at,
        description: data.description,
      }
      this.setState({displayView: views.success, data: updatedData}, () => {
        this.updateState()
      })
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
      default:
        return null
    }
  }

  success = () => {
    const {data, save, like, dislike} = this.state
    const {title, videoUrl, channel, viewCount, publishedAt, description} = data
    const {name, profileImageUrl, subscriberCount} = channel

    const likeClass = like ? 'button-active' : 'button-inactive'
    const dislikeClass = dislike ? 'button-active' : 'button-inactive'
    const saveClass = save ? 'button-active' : 'button-inactive'

    return (
      <div data-testid="videoItemDetails">
        <ReactPlayer url={videoUrl} width="100%" />
        <p>{title}</p>
        <div>
          <div>
            <p>{viewCount} views</p>
            <p>{publishedAt}</p>
          </div>
          <div className="action-buttons">
            <button
              onClick={this.toggleLike}
              type="button"
              className={likeClass}
              data-testid="like"
            >
              Like
            </button>
            <button
              onClick={this.toggleDislike}
              type="button"
              className={dislikeClass}
              data-testid="dislike"
            >
              Dislike
            </button>
            <button
              type="button"
              className={saveClass}
              onClick={this.toggleSave}
            >
              {save ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
        <div className="channel-details">
          <img
            src={profileImageUrl}
            alt="channel logo"
            className="channel-logo"
          />
          <div>
            <p>{name}</p>
            <p>{subscriberCount} subscribers</p>
          </div>
        </div>
        <p>{description}</p>
      </div>
    )
  }

  updateState = () => {
    const {data} = this.state
    const {id} = data
    const like = this.likedList.includes(id)
    const dislike = this.disLikedList.includes(id)
    let save = this.savedList.find(i => i.id === id)
    if (save === undefined) save = false
    this.setState({like, dislike, save})
  }

  toggleLike = () => {
    const {data, like} = this.state
    const {id} = data
    if (like) {
      this.deleteFromLike(id)
      this.setState({like: false})
    } else {
      this.addToLike(id)
      this.deleteFromDislike(id)
      this.setState({like: true, dislike: false})
    }
  }

  toggleDislike = () => {
    const {data, dislike} = this.state
    const {id} = data
    if (dislike) {
      this.deleteFromDislike(id)
      this.setState({dislike: false})
    } else {
      this.addToDislike(id)
      this.deleteFromLike(id)
      this.setState({dislike: true, like: false})
    }
  }

  toggleSave = () => {
    const {save, data} = this.state
    if (save) {
      this.delete(data.id)
      this.setState({save: false})
    } else {
      this.add({...data, isSave: true})
      this.setState({save: true})
    }
  }

  loading = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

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

  retry = () => {
    this.callApi()
  }

  render() {
    return (
      <NextWatchContext.Consumer>
        {value => {
          const {
            isLightTheme,
            addToSave,
            deleteFromSave,
            likedList,
            disLikedList,
            addToLike,
            deleteFromLike,
            addToDislike,
            deleteFromDislike,
            savedList,
          } = value
          const themeClass = isLightTheme ? 'light-theme' : 'dark-theme'
          this.likedList = likedList
          this.disLikedList = disLikedList
          this.savedList = savedList

          this.addToLike = id => {
            addToLike(id)
          }
          this.deleteFromLike = id => {
            deleteFromLike(id)
          }
          this.addToDislike = id => {
            addToDislike(id)
          }
          this.deleteFromDislike = id => {
            deleteFromDislike(id)
          }

          this.add = data => {
            addToSave(data)
          }

          this.delete = id => {
            deleteFromSave(id)
          }

          return (
            <div
              data-testid="videoItemDetails"
              className={`video-details-container ${themeClass}`}
            >
              <Header />
              <div className="main-body">
                <div className="menu-component">
                  <Menu />
                </div>
                <div className="video-content">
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
export default VideoItemDetails
