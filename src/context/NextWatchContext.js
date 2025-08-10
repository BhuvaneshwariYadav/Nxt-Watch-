import React from 'react'

const NextWatchContext = React.createContext({
  isLightTheme: true,
  savedList: [],
  likedList: [],
  disLikedList: [],
  changeTheme: () => {},
  addToSave: () => {},
  deleteFromSave: () => {},
  addToLike: () => {},
  deleteFromLike: () => {},
  addToDislike: () => {},
  deleteFromDislike: () => {},
})

export default NextWatchContext
