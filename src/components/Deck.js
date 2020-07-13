import React, { useState, useEffect } from 'react'
import {
  Button,
  Dimensions,
  SafeAreaView,
  Text,
  View
} from 'react-native'
import { connect } from 'react-redux'
import PropTypes from 'prop-types'

import { handleRemoveDeck } from '../actions/deck'
import styles from '../utils/styles'
import { ADD_CARD, DECK_LIST, QUIZ } from '../utils/navigation'

const {
  container,
  contentTitle,
  contentSubtitle,
  smallBottomMargin,
  btn
} = styles

function Deck ({
  loading,
  title,
  nCards,
  dispatch,
  navigation
}) {
  if (loading) {
    return <View />
  }

  const onAddCard = () => {
    navigation.navigate(ADD_CARD, { title })
  }
  const onStartQuiz = () => {
    navigation.navigate(QUIZ, { title })
  }
  const onDeleteDeck = () => {
    dispatch(handleRemoveDeck(title))
    navigation.navigate(DECK_LIST)
  }

  const [width, setScreenWidth] = useState(Dimensions.get('screen').width)

  const onWidthChange = () => setScreenWidth(Dimensions.get('screen').width)

  useEffect(() => {
    Dimensions.addEventListener('change', onWidthChange)
    return () => {
      Dimensions.removeEventListener('change', onWidthChange)
    }
  })

  return (
    <SafeAreaView style={container}>
      <View>
        <Text style={[contentTitle, { width }, smallBottomMargin]}>
          {title}
        </Text>
        <Text style={[contentSubtitle, { width }]}>
          {`${nCards} cards`}
        </Text>
      </View>
      <View>
        <View style={btn}>
          <Button
            title='Add Card'
            color='green'
            onPress={onAddCard}
          />
        </View>
        <View style={btn}>
          <Button
            title='Start Quiz'
            disabled={nCards === 0}
            onPress={onStartQuiz}
          />
        </View>
        <View style={btn}>
          <Button
            title='Delete Deck'
            color='red'
            onPress={onDeleteDeck}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

Deck.propTypes = {
  loading: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  nCards: PropTypes.number.isRequired,
  dispatch: PropTypes.func.isRequired,
  navigation: PropTypes.object.isRequired
}

const mapStateToProps = (
  { loading, decks },
  { route: { params: { title } } }
) => {
  const deck = decks[title]
  const nCards = deck ? deck.questions.length : 0

  return {
    loading,
    title,
    nCards
  }
}

export default connect(mapStateToProps)(Deck)
