import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

interface CustomHeaderProps {
  showBack?: boolean;
  showLogo?: boolean;
}

const CustomHeader = ({ showBack = true, showLogo = true }: CustomHeaderProps) => {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <View style={styles.leftContainer}>
        {showBack && (
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Icon name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
        )}
      </View>

      {showLogo && (
        <View style={styles.centerContainer}>
          <Image
            source={require('@/theme/assets/images/Logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      )}

      <View style={styles.rightContainer} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  leftContainer: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerContainer: {
    flex: 2,
    alignItems: 'center',
  },
  rightContainer: {
    flex: 1,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  logo: {
    height: 40,
    width: 120,
  },
});

export default CustomHeader;
