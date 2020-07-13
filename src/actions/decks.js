import { GET_DECKS } from './types'
import { getDecks } from '../utils/storage'
import { setLoading, resetLoading } from './loading'

function getDecksAction (decks) {
  return {
    type: GET_DECKS,
    decks
  }
}

export function handleGetDecks () {
  return (dispatch) => {
    dispatch(setLoading())
    return getDecks()
      .then((decks) => {
        dispatch(getDecksAction(decks))
        dispatch(resetLoading())
      })
  }
}
