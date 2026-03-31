import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

// ---- Root ----
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

// ---- Auth ----
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  ResetPassword: { token: string };
  EmailConfirm: undefined;
};

// ---- Onboarding ----
export type OnboardingStackParamList = {
  RoleSelect: undefined;
  BasicInfo: undefined;
  ContractorSetup: undefined;
  ClientSetup: undefined;
};

// ---- Main Tabs ----
export type MainTabParamList = {
  FeedTab: NavigatorScreenParams<FeedStackParamList>;
  JobsTab: NavigatorScreenParams<JobsStackParamList>;
  MessagesTab: NavigatorScreenParams<MessagesStackParamList>;
  BookingsTab: NavigatorScreenParams<BookingsStackParamList>;
  ProfileTab: NavigatorScreenParams<ProfileStackParamList>;
};

// ---- Feed Stack ----
export type FeedStackParamList = {
  Home: undefined;
  ContractorDetail: { contractorId: string };
  JobPostDetail: { jobPostId: string };
  Search: undefined;
};

// ---- Jobs Stack ----
export type JobsStackParamList = {
  JobList: undefined;
  JobPostDetail: { jobPostId: string };
  CreateJob: undefined;
  EditJob: { jobPostId: string };
  BrowseJobs: undefined;
  MyBids: undefined;
  BidDetail: { bidId: string };
  BidsList: { jobPostId: string };
};

// ---- Messages Stack ----
export type MessagesStackParamList = {
  Inbox: undefined;
  Chat: { conversationId: string; participantName: string };
};

// ---- Bookings Stack ----
export type BookingsStackParamList = {
  BookingList: undefined;
  BookingDetail: { bookingId: string };
  Checkout: { listingId?: string; bidId?: string };
  Milestones: { bookingId: string };
  TimeEntries: { bookingId: string };
  Dispute: { bookingId: string };
  PaymentHistory: undefined;
  Earnings: undefined;
  LeaveReview: { bookingId: string };
};

// ---- Profile Stack ----
export type ProfileStackParamList = {
  ProfileView: { userId?: string };
  EditProfile: undefined;
  ContractorDetail: { contractorId: string };
  CreateService: undefined;
  EditService: { listingId: string };
  Reviews: { userId: string };
  SwitchRole: undefined;
  StripeOnboarding: undefined;
  StripeReturn: undefined;
  NotificationSettings: undefined;
};

// ---- Screen prop types ----
export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<AuthStackParamList, T>,
  RootStackScreenProps<keyof RootStackParamList>
>;

export type FeedStackScreenProps<T extends keyof FeedStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<FeedStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

export type JobsStackScreenProps<T extends keyof JobsStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<JobsStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

export type MessagesStackScreenProps<T extends keyof MessagesStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<MessagesStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

export type BookingsStackScreenProps<T extends keyof BookingsStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<BookingsStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

export type ProfileStackScreenProps<T extends keyof ProfileStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<ProfileStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
