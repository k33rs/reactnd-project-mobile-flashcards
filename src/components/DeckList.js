import React, { Component } from 'react'
import { connect } from 'react-redux'
import { View, SafeAreaView, FlatList } from 'react-native'
import PropTypes from 'prop-types'

import DeckListItem from './DeckListItem'
import styles from '../utils/styles'
import { handleGetDecks } from '../actions/decks'

const { container } = styles

class DeckList extends Component {
  componentDidMount () {
    this.props.dispatch(handleGetDecks())
  }

  render () {
    const { loading, decks } = this.props

    if (loading) {
      return <View />
    }

    const deckList = Object.values(decks)

    return (
      <SafeAreaView style={container}>
        <FlatList
          data={deckList}
          keyExtractor={({ title }) => title}
          renderItem={({ item, index }) => (
            <DeckListItem
              key={`deck-${index}`}
              title={item.title}
              nCards={item.questions.length}
              firstItem={index === 0}
              lastItem={index === deckList.length - 1} />
          )}
        />
      </SafeAreaView>
    )
  }
}

DeckList.propTypes = {
  decks: PropTypes.object.isRequired,
  dispatch: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired
}

const mapStateToProps = ({ loading, decks }) => ({ loading, decks })

export default connect(mapStateToProps)(DeckList)
