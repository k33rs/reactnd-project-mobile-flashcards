import React, { useEffect } from 'react'
import {
  SafeAreaView,
  View,
  Text,
  Button
} from 'react-native'
import PropTypes from 'prop-types'

import {
  setLocalNotification,
  clearLocalNotification
} from '../utils/notification'
import { QUIZ, DECK } from '../utils/navigation'
import styles from '../utils/styles'

const {
  container,
  contentTitle,
  contentSubtitle,
  btn
} = styles

function QuizComplete ({
  navigation,
  route: {
    params: {
      correctCount,
      nQuestions,
      title
    }
  }
}) {
  useEffect(() => {
    clearLocalNotification()
      .then(() => setLocalNotification({ tomorrow: true }))
  })

  const restartQuiz = () => {
    navigation.navigate(QUIZ, { title })
  }
  const backToDeck = () => {
    navigation.navigate(DECK, { title })
  }

  return (
    <SafeAreaView style={container}>
      <Text style={contentTitle}>
          Quiz Complete
      </Text>
      <Text style={contentSubtitle}>
        {`Your Score: ${correctCount}/${nQuestions}`}
      </Text>
      <View>
        <View style={btn}>
          <Button
            title='Restart Quiz'
            onPress={restartQuiz}
          />
        </View>
        <View style={btn}>
          <Button
            title='Back to Deck'
            color='gray'
            onPress={backToDeck}
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

QuizComplete.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired
}

export default QuizComplete
