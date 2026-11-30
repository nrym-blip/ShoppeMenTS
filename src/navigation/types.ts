import { NavigatorScreenParams } from "@react-navigation/native";

export type BottomTabParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
  Cart: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;

  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Verification: { email: string };
  ResetPassword: { email: string };

  MainTabs: NavigatorScreenParams<BottomTabParamList> | undefined;

  Categories: undefined;

  Products: {
    categoryId?: string;
    title?: string;
    maxPrice?: number;
    sort?: string;
  } | undefined;

  ProductDetails: { productId: string };
  Filters: undefined;

  Checkout: undefined;
  Address: undefined;
  AddAddress: undefined;
  Payment: { addressId: string };
  OrderSuccess: { orderId: string };
  Orders: undefined;
  OrderDetails: { orderId: string };
  Tracking: { orderId: string };

  EditProfile: undefined;
  Settings: undefined;
  Notifications: undefined;
  Reviews: { productId: string };
  Support: undefined;
  About: undefined;
};