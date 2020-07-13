import React, { useEffect } from 'react'

import { createStore } from 'redux'
import { Provider } from 'react-redux'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'

import reducer from '../reducers'
import middleware from '../middleware'
import HomeTabs from './HomeTabs'
import Deck from './Deck'
import AddCard from './AddCard'
import Quiz from './Quiz'
import QuizComplete from './QuizComplete'

import { setLocalNotification } from '../utils/notification'
import {
  HOME,
  DECK,
  ADD_CARD,
  QUIZ,
  QUIZ_COMPLETE
} from '../utils/navigation'

const store = createStore(reducer, middleware)
const Stack = createStackNavigator()

export default function App () {
  useEffect(() => {
    setLocalNotification()
  })

  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name={HOME}
            component={HomeTabs}
          />
          <Stack.Screen
            name={DECK}
            component={Deck}
            options={({ route }) => ({ title: route.params.title })}
          />
          <Stack.Screen
            name={ADD_CARD}
            component={AddCard}
          />
          <Stack.Screen
            name={QUIZ}
            component={Quiz}
          />
          <Stack.Screen
            name={QUIZ_COMPLETE}
            component={QuizComplete}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  )
}
