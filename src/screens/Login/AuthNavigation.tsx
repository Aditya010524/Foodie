import { View, Text } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import welcomeScreen from './WelcomeScreen';
import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';
const stack = createNativeStackNavigator();
const AuthNavigation = () => {
  return (
    <stack.Navigator initialRouteName="WelcomeScreen" screenOptions={{headerShown:false}}>
      <stack.Screen name="WelcomeScreen" component={welcomeScreen} />
      <stack.Screen name="LoginScreen" component={LoginScreen} />
      <stack.Screen name="SignUpScreen" component={SignUpScreen} />
    </stack.Navigator>
  );
};

export default AuthNavigation;
