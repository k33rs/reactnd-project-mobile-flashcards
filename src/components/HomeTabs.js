import React from 'react'
import { Platform } from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs'
import Ionicons from '@expo/vector-icons/Ionicons'

import DeckList from './DeckList'
import AddDeck from './AddDeck'

import { DECK_LIST, ADD_DECK } from '../utils/navigation'

const Tab = Platform.OS === 'ios'
  ? createBottomTabNavigator()
  : createMaterialBottomTabNavigator()

export default function HomeTabs () {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        // eslint-disable-next-line
        tabBarIcon: ({ color, size }) => {
          const isIos = Platform.OS === 'ios'
          const iconSize = isIos ? size : 20
          let iconName

          switch (route.name) {
            case 'Decks':
              iconName = isIos ? 'ios-list' : 'md-list'
              break
            case 'Add Deck':
              iconName = isIos ? 'ios-add' : 'md-add'
              break
          }

          return (
            <Ionicons
              name={iconName}
              size={iconSize}
              color={color}
            />
          )
        }
      })}>
      <Tab.Screen
        name={DECK_LIST}
        component={DeckList}
      />
      <Tab.Screen
        name={ADD_DECK}
        component={AddDeck}
      />
    </Tab.Navigator>
  )
}
