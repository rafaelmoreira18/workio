import type { LinkingOptions } from '@react-navigation/native';
import type { RootStackParamList } from '@/types/navigation.types';

export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['workio://', 'https://workio.app'],
  config: {
    screens: {
      Auth: {
        screens: {
          Login: 'login',
          Register: 'register',
          ForgotPassword: 'forgot-password',
          ResetPassword: 'reset-password',
          EmailConfirm: 'confirm-email',
        },
      },
      Onboarding: {
        screens: {
          RoleSelect: 'onboarding/role',
          BasicInfo: 'onboarding/info',
          ContractorSetup: 'onboarding/contractor',
          ClientSetup: 'onboarding/client',
        },
      },
      Main: {
        screens: {
          FeedTab: {
            screens: {
              Home: 'feed',
              ContractorDetail: 'contractor/:contractorId',
              JobPostDetail: 'job/:jobPostId',
              Search: 'search',
            },
          },
          JobsTab: {
            screens: {
              JobList: 'jobs',
              BrowseJobs: 'jobs/browse',
            },
          },
          MessagesTab: {
            screens: {
              Inbox: 'messages',
              Chat: 'messages/:conversationId',
            },
          },
          BookingsTab: {
            screens: {
              BookingList: 'bookings',
              BookingDetail: 'bookings/:bookingId',
            },
          },
          ProfileTab: {
            screens: {
              ProfileView: 'profile',
              StripeReturn: 'stripe-return',
            },
          },
        },
      },
    },
  },
};
