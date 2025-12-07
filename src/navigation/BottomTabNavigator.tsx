import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View, Text } from 'react-native';
import { Paths } from './paths';
import Cars from '@/screens/Cars/Cars.screen';
import Home from '@/screens/Home/Home.screen';
import Account from '@/screens/Account/Account.screen';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { Colors } from '@/theme/color';
import { DrawerActions, useNavigation } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

const CustomHeader = ({ title }: { title: string }) => {
  const navigation = useNavigation();
  
  return (
    <View style={{ 
      flexDirection: 'row', 
      alignItems: 'center', 
      paddingHorizontal: 16,
      height: 56,
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#eee'
    }}>
      <TouchableOpacity
        onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <MaterialCommunityIcons name="menu" size={24} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={{ 
        marginLeft: 16,
        fontSize: 18,
        fontWeight: '600',
        color: Colors.primary
      }}>
        {title}
      </Text>
    </View>
  );
};

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textGrey,
        headerShown: false,
      }}
    >

      <Tab.Screen
        name={Paths.Cars}
        component={Cars}
        options={{
          tabBarLabel: 'Cars',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="car" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name={Paths.Account}
        component={Account}
        options={{ 
          tabBarLabel: 'Account',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
