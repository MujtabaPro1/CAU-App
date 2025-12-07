import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import { numberWithCommas } from '@/utils';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { RefreshControl } from 'react-native';
import { Colors } from '@/constants/Colors';
import CustomHeader from '@/components/CustomHeader';
import { logout } from '@/store/slices/authSlice';
const { width } = Dimensions.get('window');


const Profile = ({ navigation }: { navigation: any }) => {
  const dispatch = useDispatch();
  
  const user = useSelector((state: any) => state.auth.user);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getDealerBids();
  }, []);

  const getDealerBids = async () => {
    setLoading(true);
    try {
      //const res = await service.get('/api/1.0/dealer/find-all-bids/');
      //setBids(res?.data?.data);
    } catch (err) {
      console.log(err);
      Alert.alert('Error', 'Failed to fetch bids');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          onPress: () => {
            dispatch(logout());
          },
          style: 'destructive',
        },
      ],
      { cancelable: true }
    );
  };

  const ProfileHeader = () => (
    <View style={styles.headerContainer}>
      <TouchableOpacity 
        style={{ 
          position: 'absolute', 
          left: 16, 
          top: 16, 
          zIndex: 1 
        }}
        onPress={() => navigation.goBack()}
      >
        <Icon name="arrow-left" size={24} color="#fff" />
      </TouchableOpacity>
      <View style={styles.headerContent}>
        <View style={styles.avatarContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/100' }}
            style={styles.avatar}
          />
          <TouchableOpacity style={styles.editButton}>
            <Icon name="pencil" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={styles.userName}>{`${user?.firstName} ${user?.lastName}`}</Text>
        <Text style={styles.userRole}>Premium Dealer</Text>
      </View>
    </View>
  );

  const StatisticCard = ({ icon, title, value }) => (
    <View style={styles.statCard}>
      <Icon  name={icon} size={24} color="#05382d" />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
  );



  return (
    <>
    <CustomHeader  />
     <StatusBar
        backgroundColor="#05382d"
        barStyle="dark-content"
      />
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <ScrollView 
        style={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={getDealerBids} />
        }
      >
        <ProfileHeader />
        
        <View style={styles.statsContainer}>
          <StatisticCard icon="car-multiple" title="Cars Purchased" value="0" />
          <StatisticCard icon="gavel" title="Active Bids" value={bids?.length} />
          <StatisticCard icon="star" title="Rating" value="4.8" />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.infoItem}>
            <Icon name="map-marker" size={20} color="#6b7280" />
            <Text style={styles.infoText}>
              {user?.dealer?.length ? user?.dealer[0]?.area : 'N/A'}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Icon name="office-building" size={20} color="#6b7280" />
            <Text style={styles.infoText}>
              {user?.dealer?.length ? user?.dealer[0]?.company ?? 'Not Available' : 'N/A'}
            </Text>
          </View>
          <View style={styles.infoItem}>
            <Icon name="phone" size={20} color="#6b7280" />
            <Text style={styles.infoText}>{user?.phone}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Icon name="logout" size={20} color="#dc2626" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
 
  },
  scrollContent: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: 0,
  },    
  headerContainer: {
    paddingVertical: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    backgroundColor: '#05382d',
  },
  headerContent: {
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: 'white',
  },
  editButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#05382d',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  userName: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
    marginTop: 12,
  },
  userRole: {
    fontSize: 16,
    color: '#e0e7ff',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: -30,
    paddingHorizontal: 16,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: width / 3.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginTop: 8,
  },
  statTitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  infoSection: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
  },
  seeAllText: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '500',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 8,
  },
  infoText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#64748b',
  },
  bidsSection: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  noBidsText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 16,
    marginTop: 20,
  },
  bidItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bidContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bidLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bidIcon: {
    marginRight: 12,
  },
  bidCarName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
  },
  bidYear: {
    fontSize: 14,
    color: '#64748b',
  },
  bidPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2563eb',
    textAlign: 'right',
  },
  bidStatus: {
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  bidStatusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginVertical: 24,
    padding: 16,
    backgroundColor: '#fee2e2',
    borderRadius: 12,
  },
  logoutText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '500',
    color: '#dc2626',
  },
});

export default Profile;
