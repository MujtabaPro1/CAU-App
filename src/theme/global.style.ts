import { Dimensions, StyleSheet } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import Fonts from './fonts';

export default StyleSheet.create({
  SafeAreaView1: { flex: 0 },
  SafeAreaView2: { flex: 1, position: 'relative' },
  w100: {
    width: '100%',
  },
  bgDark: {
    backgroundColor: '#1f1f1f',
  },
  textBold: {
    textAlign: 'center',
    color: 'black',
    fontSize: RFPercentage(2.0)
  },
  h100: {
    height: '100%',
  },
  dFlex: {
    display: 'flex',
    flexDirection: 'row',
  },
  alignStart: {
    alignItems: 'flex-start',
  },
  alignCenter: {
    alignItems: 'center',
  },
  alignEnd: {
    alignItems: 'flex-end',
  },
  justifyStart: {
    justifyContent: 'flex-start',
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  justifyEnd: {
    justifyContent: 'flex-end',
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  justifyAround: {
    justifyContent: 'space-around',
  },
  cardContainer: {
    width: Dimensions.get('window').width,
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 16,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.15)',
  },
  logo: {
    width: 200,
    height: 200,
    objectFit: 'contain',
  },
  textSecondary: {
    color: '#000000A6',
    lineHeight: RFPercentage(3.0),
    opacity: 0.5
  },
  fw400: {
    fontWeight: '400',
  },
  fw500: {
    fontWeight: '500',
  },
  fw600: {
    fontWeight: '600',
  },
  textCenter: {
    textAlign: 'center'
  }
});
