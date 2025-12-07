import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native'
import { useSelector } from 'react-redux';
import { navigationRef } from './NavigationService';
import { Paths } from './paths';
import  Login  from '@/screens/Login/Login.screen';
import  Signup  from '@/screens/Register/Register.screen';
import  CarDetails  from '@/screens/CarDetails/CarDetails.screen';
import { BottomTabNavigator } from './BottomTabNavigator';
import  Tutorial  from '@/screens/Tutorial';
import Profile from '@/screens/Profile/index.screen';
import Privacy from '@/screens/Privacy/Privacy.screen';
import Terms from '@/screens/Terms/Terms.screen';
import About from '@/screens/About/About.screen';
import Contact from '@/screens/Contact/Contact.screen';
import Bids from '@/screens/Bids/Bids.screen';
import Notifications from '@/screens/Notifications/Notifications.screen';
import  NotificationPreferenceScreen  from '@/screens/NotificationPreference';
const Stack = createNativeStackNavigator();

const Navigation = () => {
   const isAuthenticated = useSelector((state: any) => state?.auth?.isAuthenticated);


  return (
    <NavigationContainer
      ref={navigationRef}
      key={'app'}
    >

          <Stack.Navigator 
            screenOptions={{ headerShown: false}}
          >

            {isAuthenticated ? <>
              <Stack.Screen name={Paths.Dashboard} component={BottomTabNavigator} />
            <Stack.Screen name={Paths.CarDetails} component={CarDetails} />
            <Stack.Screen name={Paths.Profile} component={Profile} />
            <Stack.Screen name={Paths.About} component={About} />
            <Stack.Screen name={Paths.Contact} component={Contact} />
            <Stack.Screen name={Paths.Bids} component={Bids} />
            <Stack.Screen name={Paths.Notifications} component={Notifications} />
            <Stack.Screen name={Paths.NotificationPreference} component={NotificationPreferenceScreen} />
            </> : (
              <>
                                   <Stack.Screen name={Paths.Tutorial} component={Tutorial} /> 
               <Stack.Screen name={Paths.Login} component={Login} />
               <Stack.Screen name={Paths.Signup} component={Signup} />

               </>
            )}  
        
          <Stack.Screen name={Paths.Terms} component={Terms} />
          <Stack.Screen name={Paths.Privacy} component={Privacy} /> 
          </Stack.Navigator>

    </NavigationContainer>
  );
};

export default Navigation;