import { ADD_CARD_TO_DECK } from './types'
import { addCardToDeck } from '../utils/storage'
import { setLoading, resetLoading } from './loading'

function addCardToDeckAction (title, card) {
  return {
    type: ADD_CARD_TO_DECK,
    title,
    card
  }
}

export function handleAddCardToDeck (title, card) {
  return (dispatch) => {
    dispatch(setLoading())
    return addCardToDeck(title, card)
      .then(() => {
        dispatch(addCardToDeckAction(title, card))
        dispatch(resetLoading())
      })
  }
}
