import React, { useState } from 'react'
import { connect } from 'react-redux'
import {
  Button,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  View
} from 'react-native'
import PropTypes from 'prop-types'

import { handleStoreDeck } from '../actions/deck'
import styles from '../utils/styles'
import { DECK_LIST, DECK } from '../utils/navigation'

const {
  container,
  textInput,
  btn,
  doubleBottomMargin
} = styles

function AddDeck ({ decks, dispatch, navigation }) {
  const [title, setTitle] = useState('')

  const onSubmit = () => {
    const trimmed = title.trim()

    if (decks[trimmed]) {
      alert(`A deck named '${trimmed}' already exists.\nPlease add a new deck.`)
    } else {
      dispatch(handleStoreDeck(trimmed))
      navigation.reset({
        index: 0,
        routes: [{ name: DECK_LIST }]
      })
      navigation.navigate(DECK, { title: trimmed })
    }

    setTitle('')
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={container}
    >
      <View>
        <TextInput
          placeholder='Enter the title of your new deck'
          onChangeText={(value) => setTitle(value)}
          value={title}
          style={[textInput, doubleBottomMargin]}
        />
        <View style={btn}>
          <Button
            title='Create Deck'
            disabled={title === ''}
            onPress={onSubmit}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

AddDeck.propTypes = {
  decks: PropTypes.object.isRequired,
  dispatch: PropTypes.func.isRequired,
  navigation: PropTypes.object.isRequired
}

const mapStateToProps = ({ decks }) => ({ decks })

export default connect(mapStateToProps)(AddDeck)
