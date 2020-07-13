import {
  SET_LOADING,
  RESET_LOADING
} from '../actions/types'

export default function (
  state = false,
  { type }
) {
  switch (type) {
    case SET_LOADING:
      return true
    case RESET_LOADING:
      return false
    default:
      return state
  }
}
