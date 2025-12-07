import { StyleSheet, Dimensions, Platform } from 'react-native';
import { Colors } from '@/theme/color';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    backgroundColor: Colors.white,
  },
  mainImage: {
    width: width,
    height: width * 0.75,
    resizeMode: 'cover',
    zIndex: -1,
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 10,
    width: '100%',
    zIndex: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: '#ccc',
  },
  navigationArrow: {
    position: 'absolute',
    top: '50%',
    transform: [{ translateY: -20 }],
    width: 40,
    height: 40,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  leftArrow: {
    left: 10,
  },
  rightArrow: {
    right: 10,
  },
  thumbnailContainer: {
    padding: 16,
  },
  thumbnail: {
    width: 60,
    height: 60,
    marginRight: 8,
    borderRadius: 4,
  },
  selectedThumbnail: {
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  detailsContainer: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'grey',
    marginBottom: 16,
    fontWeight: 'bold',
  },
  valuesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  valueItem: {
    flex: 1,
  },
  valueLabel: {
    fontSize: 14,
    color: 'grey',
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currency: {
    fontSize: 12,
    color: 'grey',
    marginRight: 4,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.black,
  },
  summaryContainer: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '300',
    color: Colors.dark,
    marginBottom: 8,
  },
  summaryBox: {
    backgroundColor: Colors.grey,
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  middleRow: {
    marginVertical: 24,
  },
  summaryItem: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.dark,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.dark,
  },
  remarksContainer: {
    marginTop: 8,
    padding: 16,
    borderWidth: 2,
    borderColor: '#0032a6',
    borderRadius: 8,
    backgroundColor: '#e8eefc',
  },
  remarksText: {
    color: '#0032a6',
    fontSize: 14,
    lineHeight: 20,
  },
  backButton: {
    position: 'absolute',
    top: 30,
    left: 26,
    width: 40,
    height: 40,
    backgroundColor: 'white',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 101,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    display: 'flex',
  },
  inspectionContainer: {
    width: '100%',
    marginTop: 16,
  },
  inspectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
  },
  sectionContainer: {
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
  },
  sectionHeader: {
    backgroundColor: 'white',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  overviewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  overviewText: {
    marginHorizontal: 4,
  },
  fieldsContainer: {
    backgroundColor: 'white',
    marginTop: 1,
  },
  fieldRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  fieldName: {
    color: '#666',
  },
  fieldValue: {
    fontWeight: 'bold',
  },
  timerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.white,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderTopWidth: 1,
    borderTopColor: Colors.grey,
  },
  timerSection: {
    flexDirection: 'column',
  },
  timerLabel: {
    fontSize: 12,
    color: 'grey',
    marginBottom: 4,
  },
  timerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'red',
  },
  bidButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  bidButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  contentContainer: {
    paddingBottom: 80,
    position: 'relative',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalContent: {
    padding: 16,
  },
  bottomSheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: '50%',
    maxHeight: '80%',
  },
  bottomSheetContent: {
    padding: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
  },
  bottomSheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  bottomSheetTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.black,
  },
  offerContainer: {
    marginBottom: 24,
  },
  offerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 8,
  },
  offerDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  priceInputContainer: {
    marginTop: 16,
    marginBottom: 24,
  },
  priceInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    overflow: 'hidden',
  },
  currencyLabel: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRightWidth: 1,
    borderRightColor: '#E5E5E5',
  },
  currencyText: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },
  priceInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 12,
    fontSize: 16,
    color: Colors.black,
  },
  minBidText: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  vatText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  asterisk: {
    color: Colors.primary,
  },
  confirmBidButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  confirmBidButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
  interestBidContainer: {
    backgroundColor: Colors.white,
    borderRadius: 8,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bidFormContainer: {
    padding: 16,
  },
  bidHeaderContainer: {
    marginBottom: 16,
  },
  bidTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 8,
  },
  bidDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  bidInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    marginBottom: 16,
  },
  currencyContainer: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRightWidth: 1,
    borderRightColor: '#E5E5E5',
    backgroundColor: '#F5F5F5',
  },
  currencySymbol: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },
  bidInput: {
    flex: 1,
    height: 48,
    paddingHorizontal: 12,
    fontSize: 16,
    color: Colors.black,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  bankDetailsContainer: {
    backgroundColor: '#FFF6E5',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  bankDetailItem: {
    marginBottom: 12,
  },
  bankDetailLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  bankDetailValue: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.black,
  },
}); 