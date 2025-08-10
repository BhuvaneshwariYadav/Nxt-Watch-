import {Component} from 'react'
import {Redirect, Route, Switch} from 'react-router-dom'
import NextWatchContext from './context/NextWatchContext'
import Login from './components/Login'
import Home from './components/Home'
import Trending from './components/Trending'
import Gaming from './components/Gaming'
import VideoItemDetails from './components/VideoItemDetails'
import SavedVideo from './components/SavedVideo'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

class App extends Component {
  state = {isLightTheme: true, savedList: [], likedList: [], disLikedList: []}

  changeTheme = () => {
    this.setState(prev => ({isLightTheme: !prev.isLightTheme}))
  }

  addToSave = x => {
    this.setState(prev => ({savedList: [...prev.savedList, x]}))
  }

  deleteFromSave = id => {
    const {savedList} = this.state
    const updateList = savedList.filter(i => i.id !== id)
    this.setState({savedList: [...updateList]})
  }

  addToLike = x => {
    const {likedList} = this.state
    const find = likedList.includes(x)
    console.log(`liked list after like ${[...likedList, x]}`)
    if (!find) this.setState(prev => ({likedList: [...prev.likedList, x]}))
  }

  deleteFromLike = id => {
    const {likedList} = this.state
    const updateList = likedList.filter(i => i !== id)
    this.setState({likedList: [...updateList]})
  }

  addToDislike = x => {
    const {disLikedList} = this.state
    const find = disLikedList.includes(x)
    if (!find)
      this.setState(prev => ({disLikedList: [...prev.disLikedList, x]}))
  }

  deleteFromDislike = id => {
    const {disLikedList} = this.state
    const updateList = disLikedList.filter(i => i !== id)
    this.setState({disLikedList: [...updateList]})
  }

  render() {
    const {isLightTheme, savedList, likedList, disLikedList} = this.state
    return (
      <NextWatchContext.Provider
        value={{
          isLightTheme,
          savedList,
          likedList,
          disLikedList,
          changeTheme: this.changeTheme,
          addToSave: this.addToSave,
          deleteFromSave: this.deleteFromSave,
          addToDislike: this.addToDislike,
          addToLike: this.addToLike,
          deleteFromLike: this.deleteFromLike,
          deleteFromDislike: this.deleteFromDislike,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={Trending} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={SavedVideo} />
          <ProtectedRoute
            exact
            path="/videos/:id"
            component={VideoItemDetails}
          />
          <Route exact path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </NextWatchContext.Provider>
    )
  }
}

export default App
