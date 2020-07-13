import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux'
import {
  SafeAreaView,
  View,
  Text,
  Dimensions,
  Button,
  Animated
} from 'react-native'
import PropTypes from 'prop-types'

import { QUIZ_COMPLETE } from '../utils/navigation'
import styles from '../utils/styles'

const {
  container,
  contentTitle,
  btn,
  smallContainer
} = styles

const duration = 125
const useNativeDriver = true

function Quiz ({
  title,
  questions,
  navigation
}) {
  const [index, setIndex] = useState(0)

  const nQuestions = questions.length
  if (index >= nQuestions) {
    return <View />
  }

  const [correctCount, setCorrectCount] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  const [titleOffset, setTitleOffset] = useState(new Animated.Value(0))
  const [disableButtons, setDisableButtons] = useState(false)

  const [screenWidth, setScreenWidth] = useState(Dimensions.get('screen').width)

  const onWidthChange = () => setScreenWidth(Dimensions.get('screen').width)

  useEffect(() => {
    Dimensions.addEventListener('change', onWidthChange)
    return () => {
      Dimensions.removeEventListener('change', onWidthChange)
    }
  })

  useEffect(() => {
    const questionAnimation = Animated.timing(titleOffset, {
      toValue: 0,
      duration,
      useNativeDriver
    })

    setDisableButtons(true)

    questionAnimation.start(() => {
      setDisableButtons(false)
    })

    return () => {
      questionAnimation.stop()
    }
  }, [titleOffset])

  const nextQuestionAnimation = (callback) => {
    if (index + 1 >= nQuestions) {
      return callback()
    }

    setDisableButtons(true)

    Animated.timing(titleOffset, {
      toValue: -screenWidth,
      duration,
      useNativeDriver
    }).start(callback)
  }

  const nextQuestion = (correct = false) => {
    if (index + 1 >= nQuestions) {
      navigation.navigate(QUIZ_COMPLETE, {
        correctCount: correct ? correctCount + 1 : correctCount,
        nQuestions,
        title
      })

      return resetQuiz()
    }

    setIndex(index + 1)
    correct && setCorrectCount(correctCount + 1)
    setShowAnswer(false)

    setTitleOffset(new Animated.Value(screenWidth))
    setDisableButtons(false)
  }

  const resetQuiz = () => {
    setIndex(0)
    setCorrectCount(0)
    setShowAnswer(false)

    setTitleOffset(new Animated.Value(0))
    setDisableButtons(false)
  }

  const toggleShowAnswer = () => {
    setShowAnswer(!showAnswer)
  }
  const onIncorrect = () => {
    nextQuestionAnimation(() => nextQuestion())
  }
  const onCorrect = () => {
    nextQuestionAnimation(() => nextQuestion(true))
  }

  const { question, answer } = questions[index]

  return (
    <SafeAreaView style={container}>
      <View style={smallContainer}>
        <Text>
          {`${index + 1}/${nQuestions}`}
        </Text>
      </View>
      <View style={container}>
        <Animated.Text style={[
          contentTitle,
          { transform: [{ translateX: titleOffset }] }
        ]}>
          {showAnswer ? answer : question}
        </Animated.Text>
      </View>
      <View style={container}>
        <View>
          <View style={btn}>
            <Button
              title={`Show ${showAnswer ? 'Question' : 'Answer'}`}
              color='gray'
              disabled={disableButtons}
              onPress={toggleShowAnswer}
            />
          </View>
          <View style={btn}>
            <Button
              title='Correct'
              color='green'
              disabled={disableButtons}
              onPress={onCorrect}
            />
          </View>
          <View style={btn}>
            <Button
              title='Incorrect'
              color='red'
              disabled={disableButtons}
              onPress={onIncorrect}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  )
}

Quiz.propTypes = {
  title: PropTypes.string.isRequired,
  questions: PropTypes.array.isRequired,
  navigation: PropTypes.object.isRequired
}

const mapStateToProps = (
  { decks },
  { route: { params: { title } } }
) => ({
  title,
  questions: decks[title].questions
})

export default connect(mapStateToProps)(Quiz)
