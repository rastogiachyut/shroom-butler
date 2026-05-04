import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';

import HomeScreen from './screens/HomeScreen';
import TentScreen from './screens/TentScreen';
import CameraScreen from './screens/CameraScreen';
import SlotSetupScreen from './screens/SlotSetupScreen';
import SlotDetailScreen from './screens/SlotDetailScreen';
import TroubleshootScreen from './screens/TroubleshootScreen';

export type RootStackParamList = {
  Home: undefined;
  Tent: { tentId: string };
  Camera: undefined;
  SlotSetup: { tentId: string; slotId: string };
  SlotDetail: { tentId: string; slotId: string };
  Troubleshoot: { tentId: string; slotId?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: '#f8f9fa' },
            headerTintColor: '#2d3436',
            headerTitleStyle: { fontWeight: '600' },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: '🍄 Shroom Butler' }}
          />
          <Stack.Screen
            name="Tent"
            component={TentScreen}
            options={({ route }) => ({ title: route.params.tentId })}
          />
          <Stack.Screen
            name="Camera"
            component={CameraScreen}
            options={{ title: '📸 Capture Tent', headerShown: false }}
          />
          <Stack.Screen
            name="SlotSetup"
            component={SlotSetupScreen}
            options={{ title: 'Configure Slot' }}
          />
          <Stack.Screen
            name="SlotDetail"
            component={SlotDetailScreen}
            options={{ title: 'Slot Details' }}
          />
          <Stack.Screen
            name="Troubleshoot"
            component={TroubleshootScreen}
            options={{ title: '🔍 Troubleshoot' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
