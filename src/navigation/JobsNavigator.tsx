import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { JobsStackParamList } from '@/types/navigation.types';
import JobListScreen from '@/screens/jobs/JobListScreen';
import JobPostDetailScreen from '@/screens/feed/JobPostDetailScreen';
import CreateJobScreen from '@/screens/jobs/CreateJobScreen';
import EditJobScreen from '@/screens/jobs/EditJobScreen';
import BrowseJobsScreen from '@/screens/jobs/BrowseJobsScreen';
import MyBidsScreen from '@/screens/jobs/MyBidsScreen';
import BidDetailScreen from '@/screens/jobs/BidDetailScreen';
import BidsListScreen from '@/screens/jobs/BidsListScreen';
import SendProposalScreen from '@/screens/jobs/SendProposalScreen';
import { colors } from '@/theme';

const Stack = createNativeStackNavigator<JobsStackParamList>();

export default function JobsNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.topbar },
        headerTintColor: colors.white,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="JobList" component={JobListScreen} options={{ title: 'Vagas' }} />
      <Stack.Screen
        name="JobPostDetail"
        component={JobPostDetailScreen}
        options={{ title: 'Detalhes da Vaga' }}
      />
      <Stack.Screen
        name="CreateJob"
        component={CreateJobScreen}
        options={{ title: 'Publicar Vaga' }}
      />
      <Stack.Screen name="EditJob" component={EditJobScreen} options={{ title: 'Editar Vaga' }} />
      <Stack.Screen
        name="BrowseJobs"
        component={BrowseJobsScreen}
        options={{ title: 'Explorar Vagas' }}
      />
      <Stack.Screen
        name="MyBids"
        component={MyBidsScreen}
        options={{ title: 'Minhas Propostas' }}
      />
      <Stack.Screen
        name="BidDetail"
        component={BidDetailScreen}
        options={{ title: 'Detalhes da Proposta' }}
      />
      <Stack.Screen name="BidsList" component={BidsListScreen} options={{ title: 'Propostas' }} />
      <Stack.Screen
        name="SendProposal"
        component={SendProposalScreen}
        options={{ title: 'Enviar Proposta' }}
      />
    </Stack.Navigator>
  );
}
