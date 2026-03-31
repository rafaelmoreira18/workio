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
      <Stack.Screen name="JobList" component={JobListScreen} options={{ title: 'Jobs' }} />
      <Stack.Screen
        name="JobPostDetail"
        component={JobPostDetailScreen}
        options={{ title: 'Job Details' }}
      />
      <Stack.Screen
        name="CreateJob"
        component={CreateJobScreen}
        options={{ title: 'Post a Job' }}
      />
      <Stack.Screen name="EditJob" component={EditJobScreen} options={{ title: 'Edit Job' }} />
      <Stack.Screen
        name="BrowseJobs"
        component={BrowseJobsScreen}
        options={{ title: 'Browse Jobs' }}
      />
      <Stack.Screen name="MyBids" component={MyBidsScreen} options={{ title: 'My Bids' }} />
      <Stack.Screen
        name="BidDetail"
        component={BidDetailScreen}
        options={{ title: 'Bid Details' }}
      />
      <Stack.Screen name="BidsList" component={BidsListScreen} options={{ title: 'Bids' }} />
    </Stack.Navigator>
  );
}
