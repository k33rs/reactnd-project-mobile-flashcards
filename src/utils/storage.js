import AsyncStorage from '@react-native-community/async-storage'

import mockedDecks from './mockedDecks'

const STORAGE_KEY = 'flashcards:decks'

async function getDecksHelper () {
  const decks = await AsyncStorage.getItem(STORAGE_KEY)

  if (!decks) {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(mockedDecks)
    )
    return getDecksHelper()
  }

  return JSON.parse(decks)
}

export function getDecks () {
  try {
    return getDecksHelper()
  } catch (e) {
    console.error('fatal: getDecks', e)
  }
}

export async function getDeck (title) {
  try {
    const decks = await getDecksHelper()
    return decks[title]
  } catch (e) {
    console.error('fatal: getDeck', title, e)
  }
}

export async function saveDeck (title) {
  try {
    return AsyncStorage.mergeItem(
      STORAGE_KEY,
      JSON.stringify({
        [title]: {
          title,
          questions: []
        }
      })
    )
  } catch (e) {
    console.error('fatal: saveDeck', title, e)
  }
}

export async function removeDeck (title) {
  try {
    const decks = await getDecks()

    delete decks[title]

    return AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(decks)
    )
  } catch (e) {
    console.error('fatal: removeDeck', title)
  }
}

export async function addCardToDeck (title, card) {
  try {
    const deck = await getDeck(title)

    if (!deck) {
      throw Error(`deck not found: ${title}`)
    }

    deck.questions.push(card)

    return AsyncStorage.mergeItem(
      STORAGE_KEY,
      JSON.stringify({ [title]: deck })
    )
  } catch (e) {
    console.error('fatal: addCardToDeck', title, card, e)
  }
}
