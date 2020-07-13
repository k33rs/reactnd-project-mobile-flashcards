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

import { handleAddCardToDeck } from '../actions/card'
import styles from '../utils/styles'
import { DECK } from '../utils/navigation'

const {
  container,
  textInput,
  btn,
  bottomMargin,
  doubleBottomMargin
} = styles

function NewCard ({
  dispatch,
  navigation,
  route: { params: { title, nCards } }
}) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')

  const onSubmit = () => {
    dispatch(handleAddCardToDeck(title, { question, answer }))
    navigation.navigate(DECK, { title, nCards })
    setQuestion('')
    setAnswer('')
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={container}
    >
      <View>
        <TextInput
          placeholder='Enter question'
          onChangeText={(value) => setQuestion(value)}
          value={question}
          style={[textInput, bottomMargin]}
        />
        <TextInput
          placeholder='Enter answer'
          onChangeText={(value) => setAnswer(value)}
          value={answer}
          style={[textInput, doubleBottomMargin]}
        />
        <View style={btn}>
          <Button
            title='Submit'
            disabled={question === '' || answer === ''}
            onPress={onSubmit}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  )
}

NewCard.propTypes = {
  dispatch: PropTypes.func.isRequired,
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired
}

export default connect()(NewCard)
