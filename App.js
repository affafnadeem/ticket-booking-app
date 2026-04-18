import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import BookingScreen from './screens/BookingScreen';
const Stack=createNativeStackNavigator();

const MyDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0a0a0a',
    card: '#121212',
    text: '#ffffff',
    border: '#272729',
    notification: '#ff4081',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={MyDarkTheme}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Stack.Navigator 
        screenOptions={{
          headerStyle: { backgroundColor: '#121212' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Events' }} />
        <Stack.Screen name="Booking" component={BookingScreen} options={{ title: 'Ticket Selection' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
