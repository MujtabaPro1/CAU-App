import { StyleSheet, Dimensions } from 'react-native';
import { Colors } from '@/theme/color';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F5F5',
  },
  gradientHeader: {
    paddingVertical: 60,
    paddingHorizontal: 20,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: Colors.white,
    fontSize: 16,
    marginBottom: 8,
    opacity: 0.9,
  },
  headerDescription: {
    color: Colors.white,
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    opacity: 0.95,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD505',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 10,
  },
  actionButtonText: {
    color: '#05382D',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    backgroundColor: Colors.white,
    marginTop: -20,
    marginHorizontal: 20,
    borderRadius: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#05382D',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  featuresSection: {
    padding: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#05382D',
    marginBottom: 20,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  featureContent: {
    marginLeft: 16,
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#05382D',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  upcomingSection: {
    padding: 20,
  },
  auctionPreview: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  auctionImage: {
    width: '100%',
    height: 200,
  },
  auctionInfo: {
    padding: 16,
  },
  auctionTime: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#05382D',
    marginBottom: 4,
  },
  auctionCars: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
  viewButton: {
    backgroundColor: '#05382D',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  viewButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});