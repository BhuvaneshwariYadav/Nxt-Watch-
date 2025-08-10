import {Link} from 'react-router-dom'

import NextWatchContext from '../../context/NextWatchContext'
import Menu from '../Menu'
import Header from '../Header'
import './index.css'

const SavedVideo = () => (
  <NextWatchContext.Consumer>
    {value => {
      const {isLightTheme, savedList} = value
      const themeClass = isLightTheme ? 'light-theme' : 'dark-theme'

      return (
        <div
          data-testid="savedVideos"
          className={`saved-videos-page ${themeClass}`}
        >
          <Header />
          <div className="saved-videos-content">
            <Menu />
            <div className="saved-videos-container">
              {savedList.length === 0 ? (
                <div className="no-videos-container">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                    alt="no saved videos"
                    className="no-videos-img"
                  />
                  <h1>No saved videos found</h1>
                  <p>Save your videos by clicking a button</p>
                  <p>You can save your videos while watching them</p>
                </div>
              ) : (
                <>
                  <h1>Saved Videos</h1>
                  <ul className="saved-videos-list">
                    {savedList.map(item => {
                      const {
                        id,
                        title,
                        thumbnailUrl,
                        channel,
                        viewCount,
                        publishedAt,
                      } = item
                      const {name} = channel
                      return (
                        <li key={id} className="saved-video-item">
                          <Link to={`/videos/${id}`} className="video-link">
                            <img
                              src={thumbnailUrl}
                              alt="video thumbnail"
                              className="thumbnail"
                            />
                            <div className="video-info">
                              <p className="video-title">{title}</p>
                              <p className="video-channel">{name}</p>
                              <p className="video-views">{viewCount} views</p>
                              <p className="video-date">{publishedAt}</p>
                            </div>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      )
    }}
  </NextWatchContext.Consumer>
)

export default SavedVideo
