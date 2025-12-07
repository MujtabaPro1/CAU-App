import { StyleSheet } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {Colors} from "@/theme/color";

export default StyleSheet.create({
  SafeAreaView1: { flex: 0 },
  SafeAreaView2: { flex: 1 },
  loginLogo: {
    width: 180,
    height: 120,
  },
  text24: {
    fontSize: RFPercentage(3.5),
  },
  container: {
    padding: 24,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  subtitle: {
    marginTop: 12,
    fontSize: RFPercentage(2),
    lineHeight: 24,
  },
  checkmarkIcon: {
    width: 22,
    height: 22,
  },
  checkmarkText: {
    color: '#389E0D',
    fontSize: RFPercentage(1.8),
    marginLeft: 2,
    marginRight: 2,
    textAlign:'justify'
  },
  label: {
    marginTop: 8,
    fontSize: RFPercentage(1.8),
    marginBottom: 5,
    color: '#000000A6',
  },
  input: {
    width: '100%',
    marginTop: 8,
    borderRadius: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#00000026',
  },
  required: {
    color: '#F5222D',
  },
  formContainer: {
    width: '100%',
    height: '50%',
  },
  skipBtn: {
    marginTop: 10,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#000000A6',
  },
  colorText: {
    color: '#000000A6',
  },
  inputContainer: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    borderColor: '#000000',
    borderWidth: 1,
    marginTop: 8,
    paddingLeft: 20,
    paddingRight: 45,
    position: 'relative'
  },
  iconContainer: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{translateY: -10}],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  rightIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  btnGroup: {
    flexDirection: 'row',
    alignItems: "center",
    marginTop: 40,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  btn: {
    flex: 1,
    borderRightWidth: 0.25,
    borderLeftWidth: 0.25,
    borderColor: '#6B7280',
    height: 40,
    display: "flex",
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText: {
    textAlign: 'center',
    fontSize: 14
  },
  dontHaveText: {
    color: Colors.primary,
    fontWeight: '300',
  },
  signup: {
    color: Colors.primary,
    fontWeight: '700',
  },
  logo: {
    width: 180,
    height: 120,
    alignSelf: 'center',
    marginBottom: 24,
    resizeMode: 'contain',
  }
});
