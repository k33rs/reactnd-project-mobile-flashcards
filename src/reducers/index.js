import { combineReducers } from 'redux'

import decks from './decks'
import loading from './loading'

export default combineReducers({
  decks,
  loading
})
