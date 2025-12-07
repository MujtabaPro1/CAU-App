import { StyleSheet } from 'react-native';
import { Colors } from '@/theme/color';

export default StyleSheet.create({
  // Updated Card Styles
  card: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    height: 165,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  imageContainer: {
    width: 130,
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: Colors.white,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badge: {
    fontSize: 10,
    fontWeight: '600',
  },
  timer: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: 'red',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  timerText: {
    color: Colors.white,
    marginLeft: 4,
    fontSize: 10,
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 8,
    justifyContent: 'space-between',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 4,
    lineHeight: 20,
  },
  details: {
    fontSize: 11,
    color: '#000',
    opacity: 0.75,
    marginBottom: 2,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
  },
  valueItem: {
    flex: 1,
  },
  label: {
    fontSize: 10,
    color: Colors.gray,
    marginBottom: 2,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currency: {
    fontSize: 10,
    color: Colors.gray,
    marginRight: 2,
  },
  price: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.black,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  viewDetails: {
    color: Colors.secondary,
    fontSize: 12,
    marginRight: 4,
  },
  // Additional helper styles
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flex1: {
    flex: 1,
  },
  mt12: {
    marginTop: 12,
  },
  mb12: {
    marginBottom: 12,
  },
  mr8: {
    marginRight: 8,
  },
  p16: {
    padding: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20,
  },
  modalOption: {
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  modalOptionText: {
    fontSize: 16,
    color: Colors.primary,
  },
  cancelButton: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    marginTop: 10,
  },
  cancelButtonText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
  },
  textBlock: {
    marginBottom: 10,
  },
}); 