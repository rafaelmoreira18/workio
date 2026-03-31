import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from '@/types/navigation.types';
import RoleSelectScreen from '@/screens/onboarding/RoleSelectScreen';
import BasicInfoScreen from '@/screens/onboarding/BasicInfoScreen';
import ContractorSetupScreen from '@/screens/onboarding/ContractorSetupScreen';
import ClientSetupScreen from '@/screens/onboarding/ClientSetupScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />
      <Stack.Screen name="BasicInfo" component={BasicInfoScreen} />
      <Stack.Screen name="ContractorSetup" component={ContractorSetupScreen} />
      <Stack.Screen name="ClientSetup" component={ClientSetupScreen} />
    </Stack.Navigator>
  );
}
