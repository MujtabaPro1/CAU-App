import { StyleSheet } from 'react-native';
import { Colors } from '@/theme/color';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },  
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 90, // Add padding for bottom navigation
  },
  gradientHeader: {
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  headerDescription: {
    color: Colors.white,
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: Colors.white,
    margin: 16,
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  infoIcon: {
    marginLeft: 8,
  },
  infoContent: {
    marginTop: 16,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.black,
  },
  navigationContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  breadcrumb: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 12,
  },
  breadcrumbActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  sortingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalCars: {
    fontSize: 16,
    fontWeight: '600',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  sortButtonText: {
    color: Colors.primary,
    marginRight: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  loaderContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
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