import { StackNavigationProp } from "@react-navigation/stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { AppRoutes, AuthRoutes, BottomRoutes } from "src/constants/routes";

export type RootStackParamList = {
  [AppRoutes.BOTTOM_TABS]: undefined;
  [AppRoutes.PROFILE]: undefined;
};

export type AuthStackParamList = {
  [AuthRoutes.SIGN_IN]: undefined;
  [AuthRoutes.SIGN_UP]: undefined;
};

export type BottomTabParamList = {
  [BottomRoutes.HOME]: undefined;
  [BottomRoutes.MENU]: undefined;
  [BottomRoutes.ORDERS]: undefined;
  [BottomRoutes.PROFILE]: undefined;
};

export type Navigation = StackNavigationProp<RootStackParamList>;
export type AuthNavigation = StackNavigationProp<AuthStackParamList>;
export type BottomNavigation = BottomTabNavigationProp<BottomTabParamList>;
