import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/slices/authSlice';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '@/components/CustomHeader';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AccountScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const menuItems = [
    {
      id: 1,
      title: 'Profile',
      icon: 'person-outline',
      onPress: () => navigation.navigate('Profile'),
    },
    {
      id: 2,
      title: 'My Bids',
      icon: 'gavel',
      onPress: () => navigation.navigate('Bids'),
    },
    {
      id: 3,
      title: 'Privacy Policy',
      icon: 'shield',
      onPress: () => navigation.navigate('Privacy'),
    },
    {
      id: 4,
      title: 'Terms & Conditions',
      icon: 'description',
      onPress: () => navigation.navigate('Terms'),
    },
    {
      id: 5,
      title: 'About Us',
      icon: 'info-outline',
      onPress: () => navigation.navigate('About'),
    },
    {
      id: 6,
      title: 'Contact Us',
      icon: 'contact-support',
      onPress: () => navigation.navigate('Contact'),
    },
    {
      id: 7,
      title: 'Notification Preference',
      icon: 'notifications',
      onPress: () => navigation.navigate('NotificationPreference'),
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: () => {
            AsyncStorage.clear();
            dispatch(logout())
          },
          style: 'destructive',
        },
      ],
      { cancelable: false }
    );
  };

  const MenuItem = ({ item }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={item.onPress}
    >
      <View style={styles.menuItemLeft}>
        <Icon name={item.icon} size={24} color="#1C1C1E" />
        <Text style={styles.menuItemText}>{item.title}</Text>
      </View>
      <Icon name="chevron-right" size={24} color="#C7C7CC" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right']}>
      <CustomHeader 
              showLogo={true} // Hide logo for this screen
            />
      <View style={styles.content}>
        {menuItems.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}

        <TouchableOpacity
          style={[styles.menuItem, styles.logoutButton]}
          onPress={handleLogout}
        >
          <View style={styles.menuItemLeft}>
            <Icon name="logout" size={24} color="#FF3B30" />
            <Text style={[styles.menuItemText, styles.logoutText]}>Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  content: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    marginLeft: 12,
    color: '#1C1C1E',
  },
  logoutButton: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  logoutText: {
    color: '#FF3B30',
  },
});

export default AccountScreen;
