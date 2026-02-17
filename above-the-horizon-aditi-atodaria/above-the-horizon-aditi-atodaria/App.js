import 'react-native-gesture-handler';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import StartScreen1 from './screens/StartScreen';
import HomeScreen from './screens/Home';
import DailyScreen from './screens/DailyUpdate';
import WeightScreen from './screens/weight';
import MarsScreen from './screens/Mars';
import AboutScreen from './screens/About';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Start Screen"
        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="StartScreen" component={StartScreen1} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Daily" component={DailyScreen} />
        <Stack.Screen name="Weight" component={WeightScreen} />
        <Stack.Screen name="Mars" component={MarsScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
