import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { BookingsStackParamList } from '@/types/navigation.types';
import BookingListScreen from '@/screens/bookings/BookingListScreen';
import BookingDetailScreen from '@/screens/bookings/BookingDetailScreen';
import CheckoutScreen from '@/screens/bookings/CheckoutScreen';
import MilestonesScreen from '@/screens/bookings/MilestonesScreen';
import TimeEntriesScreen from '@/screens/bookings/TimeEntriesScreen';
import DisputeScreen from '@/screens/bookings/DisputeScreen';
import PaymentHistoryScreen from '@/screens/payments/PaymentHistoryScreen';
import EarningsScreen from '@/screens/payments/EarningsScreen';
import LeaveReviewScreen from '@/screens/reviews/LeaveReviewScreen';
import { colors } from '@/theme';

const Stack = createNativeStackNavigator<BookingsStackParamList>();

export default function BookingsNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.topbar },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen
        name="BookingList"
        component={BookingListScreen}
        options={{ title: 'Agendamentos' }}
      />
      <Stack.Screen
        name="BookingDetail"
        component={BookingDetailScreen}
        options={{ title: 'Agendamento' }}
      />
      <Stack.Screen
        name="Checkout"
        component={CheckoutScreen}
        options={{ title: 'Finalizar Pedido' }}
      />
      <Stack.Screen name="Milestones" component={MilestonesScreen} options={{ title: 'Etapas' }} />
      <Stack.Screen
        name="TimeEntries"
        component={TimeEntriesScreen}
        options={{ title: 'Registro de Horas' }}
      />
      <Stack.Screen name="Dispute" component={DisputeScreen} options={{ title: 'Disputa' }} />
      <Stack.Screen
        name="PaymentHistory"
        component={PaymentHistoryScreen}
        options={{ title: 'Histórico de Pagamentos' }}
      />
      <Stack.Screen name="Earnings" component={EarningsScreen} options={{ title: 'Ganhos' }} />
      <Stack.Screen
        name="LeaveReview"
        component={LeaveReviewScreen}
        options={{ title: 'Deixar Avaliação' }}
      />
    </Stack.Navigator>
  );
}
