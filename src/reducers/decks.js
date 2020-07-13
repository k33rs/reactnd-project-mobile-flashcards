import {
  GET_DECKS,
  SAVE_DECK,
  REMOVE_DECK,
  ADD_CARD_TO_DECK
} from '../actions/types'

export default function (
  state = {},
  { type, decks, title, card }
) {
  switch (type) {
    case GET_DECKS:
      return {
        ...state,
        ...decks
      }
    case SAVE_DECK:
      return {
        ...state,
        [title]: {
          title,
          questions: []
        }
      }
    case REMOVE_DECK: {
      delete state[title]
      return {
        ...state
      }
    }
    case ADD_CARD_TO_DECK:
      return {
        ...state,
        [title]: {
          title,
          questions: [...state[title].questions, card]
        }
      }
    default:
      return state
  }
}
