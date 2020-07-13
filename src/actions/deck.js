import { SAVE_DECK, REMOVE_DECK } from './types'
import { saveDeck, removeDeck } from '../utils/storage'
import { setLoading, resetLoading } from './loading'

function saveDeckAction (title) {
  return {
    type: SAVE_DECK,
    title
  }
}

export function handleStoreDeck (title) {
  return (dispatch) => {
    dispatch(setLoading())
    return saveDeck(title)
      .then(() => {
        dispatch(saveDeckAction(title))
        dispatch(resetLoading())
      })
  }
}

function removeDeckAction (title) {
  return {
    type: REMOVE_DECK,
    title
  }
}

export function handleRemoveDeck (title) {
  return (dispatch) => {
    dispatch(setLoading())
    return removeDeck(title)
      .then(() => {
        dispatch(removeDeckAction(title))
        dispatch(resetLoading())
      })
  }
}
