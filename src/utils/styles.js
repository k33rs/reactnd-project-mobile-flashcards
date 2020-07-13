import { StyleSheet } from 'react-native'

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white'
  },
  itemContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
    borderTopColor: 'gray',
    borderTopWidth: 0.5,
    paddingTop: 30,
    paddingBottom: 30
  },
  contentTitle: {
    fontSize: 30,
    textAlign: 'center'
  },
  contentSubtitle: {
    fontSize: 20,
    color: 'gray',
    textAlign: 'center'
  },
  textInput: {
    height: 40,
    width: 250,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 3,
    paddingLeft: 10,
    alignSelf: 'center'
  },
  btn: {
    width: 150,
    marginBottom: 12.5,
    alignSelf: 'center'
  },
  smallBottomMargin: {
    marginBottom: 10
  },
  bottomMargin: {
    marginBottom: 30
  },
  doubleBottomMargin: {
    marginBottom: 60
  },
  smallContainer: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white'
  }
})
