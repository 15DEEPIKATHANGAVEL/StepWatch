import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import StartPage from './components/StartPage';
import HomePage from './components/HomePage';
import Profile from './components/Profile';
import Exercise from './components/Exercise';
import Community from './components/Community';
import LoginPage from './components/LoginPage';
import Signup from './components/Signup';
import { StatusBar } from 'expo-status-bar';

const Stack = createStackNavigator();

const App = () => {
   
  return (
    <NavigationContainer>
       {/* <StatusBar barStyle="dark-content" backgroundColor="#fff" />  */}
      <Stack.Navigator initialRouteName="StartPage">
      <Stack.Screen 
          name="StartPage" 
          component={StartPage} 
          options={{ headerShown: false }} 
       />
        
        <Stack.Screen 
          name="HomePage" 
          component={HomePage} 
          options={{ headerShown: false }} 
        />
         <Stack.Screen 
          name="LoginPage" 
          component={LoginPage} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Signup" 
          component={Signup} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen
          name="Exercise" 
          component={Exercise}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Community" 
          component={Community} 
          options={{ headerShown: false }}  
        />
        <Stack.Screen 
          name="Profile" 
          component={Profile} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
      {/* <StatusBar/> */}
    </NavigationContainer>
  );
};

export default App;
