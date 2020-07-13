import React, { useState, useEffect } from 'react'
import {
  Dimensions,
  Text,
  TouchableOpacity
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import PropTypes from 'prop-types'

import styles from '../utils/styles'
import { DECK } from '../utils/navigation'
import { isPortrait } from '../utils/orientation'

const {
  itemContainer,
  contentTitle,
  contentSubtitle
} = styles

function DeckListItem ({
  title,
  nCards,
  firstItem,
  lastItem
}) {
  const navigation = useNavigation()
  const onPress = () => navigation.navigate(DECK, { title })

  const [screenWidth, setScreenWidth] = useState(Dimensions.get('screen').width)
  const width = screenWidth - screenWidth / (isPortrait() ? 25 : 12)

  const onWidthChange = () => setScreenWidth(Dimensions.get('screen').width)

  useEffect(() => {
    Dimensions.addEventListener('change', onWidthChange)
    return () => {
      Dimensions.removeEventListener('change', onWidthChange)
    }
  })

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        itemContainer,
        { width },
        firstItem ? { borderTopWidth: 0 } : null,
        lastItem ? { borderBottomWidth: 0 } : null
      ]}
    >
      <Text style={contentTitle}>
        {title}
      </Text>
      <Text style={contentSubtitle}>
        {`${nCards} card${nCards === 1 ? '' : 's'}`}
      </Text>
    </TouchableOpacity>
  )
}

DeckListItem.propTypes = {
  title: PropTypes.string.isRequired,
  nCards: PropTypes.number.isRequired,
  firstItem: PropTypes.bool.isRequired,
  lastItem: PropTypes.bool.isRequired
}

export default DeckListItem
