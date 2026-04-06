import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { FeedStackParamList } from '@/types/navigation.types';
import HomeScreen from '@/screens/feed/HomeScreen';
import ContractorDetailScreen from '@/screens/feed/ContractorDetailScreen';
import JobPostDetailScreen from '@/screens/feed/JobPostDetailScreen';
import SearchScreen from '@/screens/feed/SearchScreen';
import CreateServiceScreen from '@/screens/profile/CreateServiceScreen';
import { colors } from '@/theme';

const Stack = createNativeStackNavigator<FeedStackParamList>();

export default function FeedNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.topbar },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Workio' }} />
      <Stack.Screen
        name="ContractorDetail"
        component={ContractorDetailScreen}
        options={{ title: 'Perfil' }}
      />
      <Stack.Screen
        name="JobPostDetail"
        component={JobPostDetailScreen}
        options={{ title: 'Vaga' }}
      />
      <Stack.Screen name="Search" component={SearchScreen} options={{ title: 'Pesquisar' }} />
      <Stack.Screen
        name="CreateService"
        component={CreateServiceScreen}
        options={{ title: 'Publicar Serviço' }}
      />
    </Stack.Navigator>
  );
}
