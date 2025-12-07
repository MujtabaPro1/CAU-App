import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  Platform,
} from 'react-native';
import NotificationIcon from '../NotificationIcon/NotificationIcon';
import { useNavigation } from '@react-navigation/native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

interface CustomHeaderProps {
  showLogo?: boolean;
  showNotification?: boolean;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({ 
  showLogo = true,
  showNotification = true,
}) => {
  const navigation = useNavigation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const user = useSelector((state: any) => state.auth.user);
   
  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    setIsLoggedIn(!!user);
  };

  const handleProfilePress = () => {
    if (isLoggedIn) {
      navigation.navigate('Profile');
    } else {
      navigation.navigate('Login');
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.leftSection}>
        {showNotification && <NotificationIcon />}
      </View>
      {showLogo && (
        <View style={styles.centerSection}>
          <Image
            source={require('@/theme/assets/images/Logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      )}
      <View style={styles.rightSection}>
        <TouchableOpacity onPress={handleProfilePress} style={styles.profileContainer}>
          <View style={styles.profileInfo}>
            <Text style={styles.userName} numberOfLines={1}>
              {isLoggedIn ? (user?.firstName || 'User') : 'Guest'}
            </Text>
            <View style={[styles.profileIconWrapper, !isLoggedIn && styles.guestIconWrapper]}>
              {isLoggedIn && user?.profileImage ? (
                <Image 
                  source={{ uri: user.profileImage }} 
                  style={styles.profileImage} 
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.initials}>
                  {isLoggedIn ? (user?.firstName ? user.firstName.charAt(0).toUpperCase() : 'U') : 'G'}
                </Text>
              )}
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 0 : 30,
    paddingBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  leftSection: {
    flex: 0.5,
    justifyContent: 'center',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  rightSection: {
    flex: 0.8,
    alignItems: 'flex-end',
  },
  logo: {
    height: 50,
    width: 100,
    resizeMode: 'contain',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    padding: 6,
    paddingLeft: 8,
    maxWidth: 140,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#333',
    maxWidth: 80,
  },
  profileIconWrapper: {
    width: 28,
    height: 28,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  guestIconWrapper: {
    backgroundColor: '#9e9e9e',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  initials: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default CustomHeader;
