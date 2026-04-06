import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { ProfileStackParamList } from '@/types/navigation.types';
import ProfileViewScreen from '@/screens/profile/ProfileViewScreen';
import EditProfileScreen from '@/screens/profile/EditProfileScreen';
import ContractorDetailScreen from '@/screens/feed/ContractorDetailScreen';
import CreateServiceScreen from '@/screens/profile/CreateServiceScreen';
import EditServiceScreen from '@/screens/profile/EditServiceScreen';
import ReviewsScreen from '@/screens/reviews/ReviewsScreen';
import SwitchRoleScreen from '@/screens/profile/SwitchRoleScreen';
import StripeOnboardingScreen from '@/screens/profile/StripeOnboardingScreen';
import StripeReturnScreen from '@/screens/profile/StripeReturnScreen';
import NotificationSettingsScreen from '@/screens/profile/NotificationSettingsScreen';
import { colors } from '@/theme';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

export default function ProfileNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.topbar },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="ProfileView"
        component={ProfileViewScreen}
        options={{ title: 'Perfil' }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ title: 'Editar Perfil' }}
      />
      <Stack.Screen
        name="ContractorDetail"
        component={ContractorDetailScreen}
        options={{ title: 'Perfil' }}
      />
      <Stack.Screen
        name="CreateService"
        component={CreateServiceScreen}
        options={{ title: 'Adicionar Serviço' }}
      />
      <Stack.Screen
        name="EditService"
        component={EditServiceScreen}
        options={{ title: 'Editar Serviço' }}
      />
      <Stack.Screen name="Reviews" component={ReviewsScreen} options={{ title: 'Avaliações' }} />
      <Stack.Screen
        name="SwitchRole"
        component={SwitchRoleScreen}
        options={{ title: 'Trocar Função' }}
      />
      <Stack.Screen
        name="StripeOnboarding"
        component={StripeOnboardingScreen}
        options={{ title: 'Configurar Pagamentos' }}
      />
      <Stack.Screen
        name="StripeReturn"
        component={StripeReturnScreen}
        options={{ title: 'Pagamentos' }}
      />
      <Stack.Screen
        name="NotificationSettings"
        component={NotificationSettingsScreen}
        options={{ title: 'Notificações' }}
      />
    </Stack.Navigator>
  );
}
