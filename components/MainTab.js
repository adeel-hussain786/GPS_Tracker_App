import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image } from 'react-native';

import Home from './HomeScreen/Home';
import TrackScreen from './HomeScreen/TrackScreen';
import FavouriteScreen from './HomeScreen/FavouriteScreen';
import FeedbackScreen from './HomeScreen/FeedbackScreen';
import BusList from './HomeScreen/BusList';
import HomeLogo from './assets/home1.png';

import TrackLogo from './assets/track1.png';
import Favlogo from './assets/fav1.png';
import FeedbackLogo from './assets/feedback1.png';

const Tab = createBottomTabNavigator();

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#009688',
      tabBarInactiveTintColor: '#666',
      tabBarStyle: {
        backgroundColor: '#fff',
        height: 65,
        borderTopWidth: 1,
        borderColor: '#eee',
        paddingBottom: 6,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        marginBottom: 4,
      },
    }}>
    <Tab.Screen
      name="Home"
      component={Home}
      options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={HomeLogo}
            style={{
              width: 24,
              height: 24,
              tintColor: focused ? '#009688' : '#666',
            }}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Track"
      component={BusList}
      options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={TrackLogo}
            style={{
              width: 24,
              height: 24,
              tintColor: focused ? '#009688' : '#666',
            }}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Favourites"
      component={FavouriteScreen}
      options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={Favlogo}
            style={{
              width: 24,
              height: 24,
              tintColor: focused ? '#009688' : '#666',
            }}
          />
        ),
      }}
    />
    <Tab.Screen
      name="Feedback"
      component={FeedbackScreen}
      options={{
        tabBarIcon: ({ focused }) => (
          <Image
            source={FeedbackLogo}
            style={{
              width: 24,
              height: 24,
              tintColor: focused ? '#009688' : '#666',
            }}
          />
        ),
      }}
    />
  </Tab.Navigator>
);

export default MainTabs;
