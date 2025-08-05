import { View, Text } from 'react-native'
import React from 'react'
import AuthNavigation from './AuthNavigation'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context';
const RootNavigation = () => {
  return (
   <NavigationContainer>
     <AuthNavigation/>
  </NavigationContainer>
 
     
 
    
  )
}

export default RootNavigation