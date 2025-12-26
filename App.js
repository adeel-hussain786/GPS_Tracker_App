import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginSreen';
import SignupScreen from './components/SignupScreen';
import BusList from './components/HomeScreen/BusList';
import TrackScreen from './components/HomeScreen/TrackScreen';

import MainTabs from './components/MainTab';
const Stack = createNativeStackNavigator();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="BusList" component={BusList} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name ="TrackScreen" component={TrackScreen}/>
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;
